import { Calendar, Check, CheckCircle2, Clock, MessageCircle, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useSalonStore } from '@/context/SalonStoreContext';
import {
  buildSalonWhatsAppUrl,
  DEFAULT_TIME_SLOTS,
  getUpcomingBookableDays,
  isSlotBlocked,
} from '@/lib/salonHelpers';
import type { BookingContext, ServiceAreaId } from '@/types/salon';

interface BookingModalProps {
  isOpen: boolean;
  context: BookingContext | null;
  onClose: () => void;
}

export default function BookingModal({ isOpen, context, onClose }: BookingModalProps) {
  const { state, addAppointment } = useSalonStore();
  const { settings, serviceAreas, blockedSlots } = state;

  const bookableDays = useMemo(
    () => getUpcomingBookableDays(settings.weeklySchedule, blockedSlots, 5),
    [settings.weeklySchedule, blockedSlots],
  );

  const [selectedAreas, setSelectedAreas] = useState<ServiceAreaId[]>(['unas']);
  const [selectedDay, setSelectedDay] = useState(bookableDays[0]?.id ?? '');
  const [selectedTime, setSelectedTime] = useState<string>(DEFAULT_TIME_SLOTS[1]);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setConfirmedCode(null);
    const firstDay = bookableDays[0]?.id ?? '';
    setSelectedDay(firstDay);

    const firstAvailableTime =
      DEFAULT_TIME_SLOTS.find(
        (t) => !isSlotBlocked(firstDay, t, blockedSlots, settings.weeklySchedule),
      ) ?? DEFAULT_TIME_SLOTS[0];
    setSelectedTime(firstAvailableTime);

    if (context?.mode === 'package') {
      setSelectedAreas(['unas', 'cabello']);
    } else if (context?.areaId) {
      setSelectedAreas([context.areaId]);
    } else {
      setSelectedAreas(['unas']);
    }
  }, [isOpen, context, bookableDays, blockedSlots, settings.weeklySchedule]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const toggleArea = (areaId: ServiceAreaId) => {
    if (context?.mode === 'package') {
      setSelectedAreas((prev) =>
        prev.includes(areaId)
          ? prev.length > 1
            ? prev.filter((id) => id !== areaId)
            : prev
          : [...prev, areaId],
      );
    } else {
      setSelectedAreas([areaId]);
    }
  };

  const chosenDayObj = bookableDays.find((d) => d.id === selectedDay) ?? bookableDays[0];
  const resolvedServiceLabel =
    context?.serviceName ||
    selectedAreas
      .map((id) => serviceAreas.find((a) => a.id === id)?.label)
      .filter(Boolean)
      .join(' + ');

  const handleDaySelect = (dayISO: string) => {
    setSelectedDay(dayISO);
    if (isSlotBlocked(dayISO, selectedTime, blockedSlots, settings.weeklySchedule)) {
      const nextOpen = DEFAULT_TIME_SLOTS.find(
        (t) => !isSlotBlocked(dayISO, t, blockedSlots, settings.weeklySchedule),
      );
      if (nextOpen) setSelectedTime(nextOpen);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim() || !chosenDayObj) return;

    const created = addAppointment(
      {
        clientName: clientName.trim(),
        clientPhone: clientPhone.trim(),
        areaId: selectedAreas[0] ?? 'unas',
        serviceName: resolvedServiceLabel || 'Cita en el salón',
        dateISO: chosenDayObj.dateISO,
        time: selectedTime,
        duration: context?.duration,
        priceRange: context?.priceRange,
        notes: notes.trim(),
        status: 'pendiente',
        source: 'web',
      },
      { silent: true },
    );

    setConfirmedCode(created.code);
  };

  const whatsappConfirmUrl = chosenDayObj
    ? buildSalonWhatsAppUrl(
        settings,
        `Hola ${settings.fullName}, soy ${clientName || 'una clienta'}. Quiero confirmar mi cita (${confirmedCode ?? ''}) de ${resolvedServiceLabel} para el ${chosenDayObj.label} ${chosenDayObj.date} ${chosenDayObj.month} a las ${selectedTime}.${notes.trim() ? ` Notas: ${notes.trim()}` : ''}`,
      )
    : buildSalonWhatsAppUrl(settings);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={`Reservar cita en ${settings.fullName}`}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#262626]/45 backdrop-blur-sm"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative z-10 max-h-[92dvh] w-full max-w-[560px] overflow-y-auto overscroll-contain rounded-t-[28px] border border-[#E8E5DF] bg-[#FAF9F6] shadow-[0_28px_70px_-24px_rgba(38,38,38,0.35)] sm:rounded-[28px]"
            style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
          >
            {/* Top Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E8E5DF] bg-[#FAF9F6]/95 px-6 py-4 backdrop-blur-md">
              <div>
                <p className="font-sans text-[10px] font-light tracking-[0.26em] text-[#7B9568] uppercase">
                  {settings.brandName} · {settings.brandTagline}
                </p>
                <h3 className="mt-0.5 font-serif text-[25px] leading-tight font-medium text-[#262626]">
                  {confirmedCode
                    ? 'Tu cita está reservada'
                    : context?.mode === 'package'
                      ? 'Diseña tu paquete integral'
                      : 'Agenda tu experiencia'}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar ventana de reserva"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white text-[#66635E] transition-colors hover:border-[#262626] hover:text-[#262626]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              {confirmedCode && chosenDayObj ? (
                <div className="py-4 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F2F6EE] text-[#7B9568]">
                    <CheckCircle2 className="h-7 w-7" strokeWidth={1.7} />
                  </div>

                  <p className="mt-4 font-serif text-[28px] font-medium text-[#262626]">
                    ¡Gracias, {clientName}!
                  </p>
                  <p className="mx-auto mt-2 max-w-sm text-[14px] leading-[1.65] text-[#5F5C57]">
                    Hemos registrado tu solicitud y te enviaremos los detalles y recordatorio por
                    WhatsApp al <span className="font-medium text-[#262626]">{clientPhone}</span>.
                  </p>

                  <div className="mt-6 rounded-[20px] border border-[#E8E5DF] bg-white p-5 text-left">
                    <div className="flex items-center justify-between border-b border-[#E8E5DF] pb-3">
                      <span className="text-[11px] font-semibold tracking-[0.14em] text-[#B56854] uppercase">
                        Resumen de Reserva
                      </span>
                      <span className="rounded-full bg-[#F2F6EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#688057]">
                        {confirmedCode}
                      </span>
                    </div>
                    <dl className="mt-3.5 space-y-2.5 text-[13.5px]">
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#5F5C57]">Servicio</dt>
                        <dd className="text-right font-medium text-[#262626]">
                          {resolvedServiceLabel}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#5F5C57]">Fecha y hora</dt>
                        <dd className="font-medium text-[#262626]">
                          {chosenDayObj.label} {chosenDayObj.date} {chosenDayObj.month} ·{' '}
                          {selectedTime}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#5F5C57]">Diagnóstico</dt>
                        <dd className="font-medium text-[#7B9568]">Incluido sin costo</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <a
                      href={whatsappConfirmUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#7B9568] py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#688057] active:scale-[0.98]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#F3B09D]" strokeWidth={2} />
                      <span>Confirmar por WhatsApp ({settings.whatsappDisplay})</span>
                    </a>
                    <button
                      type="button"
                      onClick={onClose}
                      className="w-full cursor-pointer rounded-full bg-[#F3B09D] py-3 text-[14px] font-semibold text-white shadow-[0_12px_26px_-12px_rgba(243,176,157,0.9)] transition-colors hover:bg-[#E29782] active:scale-[0.98]"
                    >
                      Volver al catálogo
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Selected Service / Look Summary Card */}
                  {context?.serviceName && (
                    <div className="flex items-center gap-3.5 rounded-[18px] border border-[#EAE4DC] bg-white p-3.5">
                      {context.lookImage ? (
                        <img
                          src={context.lookImage}
                          alt={context.serviceName}
                          className="h-14 w-14 shrink-0 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FDF2EE] text-[#B56854]">
                          <Sparkles className="h-5 w-5" strokeWidth={1.7} />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-serif text-[20px] leading-tight font-medium text-[#262626]">
                          {context.serviceName}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#5F5C57]">
                          {context.duration && (
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3 w-3 text-[#F3B09D]" />
                              {context.duration}
                            </span>
                          )}
                          {context.priceRange && (
                            <span className="font-medium text-[#262626]">{context.priceRange}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Area Selection */}
                  <div>
                    <label className="block text-[12px] font-semibold tracking-[0.1em] text-[#262626] uppercase">
                      {context?.mode === 'package'
                        ? 'I. Selecciona las áreas a combinar'
                        : 'I. Área de atención'}
                    </label>
                    <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {serviceAreas.map((area) => {
                        const active = selectedAreas.includes(area.id);
                        return (
                          <button
                            key={area.id}
                            type="button"
                            onClick={() => toggleArea(area.id)}
                            className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-[13px] font-semibold transition-all ${
                              active
                                ? 'border-[#7B9568] bg-[#7B9568] text-white'
                                : 'border-[#E8E5DF] bg-white text-[#5F5C57] hover:border-[#7B9568]/60 hover:text-[#262626]'
                            }`}
                          >
                            {active && <Check className="h-3.5 w-3.5" strokeWidth={2.2} />}
                            <span>{area.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Day & Time Selection */}
                  <div>
                    <label className="block text-[12px] font-semibold tracking-[0.1em] text-[#262626] uppercase">
                      II. Fecha y horario preferido
                    </label>
                    <div className="mt-2.5 grid grid-cols-5 gap-2">
                      {bookableDays.map((day) => {
                        const active = day.id === selectedDay;
                        return (
                          <button
                            key={day.id}
                            type="button"
                            onClick={() => handleDaySelect(day.dateISO)}
                            className={`flex cursor-pointer flex-col items-center rounded-xl border py-2.5 transition-all ${
                              active
                                ? 'border-[#7B9568] bg-[#F2F6EE] text-[#262626]'
                                : 'border-[#E8E5DF] bg-white text-[#5F5C57] hover:border-[#7B9568]/60'
                            }`}
                          >
                            <span className="text-[11px] uppercase">{day.label}</span>
                            <span className="mt-0.5 text-[16px] font-semibold">{day.date}</span>
                            <span className="text-[10.5px] opacity-75">{day.month}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {DEFAULT_TIME_SLOTS.map((time) => {
                        const blocked = chosenDayObj
                          ? isSlotBlocked(
                              chosenDayObj.dateISO,
                              time,
                              blockedSlots,
                              settings.weeklySchedule,
                            )
                          : false;
                        const active = time === selectedTime && !blocked;
                        return (
                          <button
                            key={time}
                            type="button"
                            disabled={blocked}
                            onClick={() => setSelectedTime(time)}
                            className={`rounded-xl border py-2 text-[12.5px] font-semibold transition-all ${
                              blocked
                                ? 'cursor-not-allowed border-[#E8E5DF] bg-[#F3F1EC] text-[#A8A39C] line-through'
                                : active
                                  ? 'cursor-pointer border-[#7B9568] bg-[#7B9568] text-white'
                                  : 'cursor-pointer border-[#E8E5DF] bg-white text-[#5F5C57] hover:border-[#7B9568]/60 hover:text-[#262626]'
                            }`}
                          >
                            {time}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Client Info */}
                  <div className="space-y-3">
                    <label className="block text-[12px] font-semibold tracking-[0.1em] text-[#262626] uppercase">
                      III. Tus datos de confirmación
                    </label>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Tu nombre completo"
                        className="w-full rounded-xl border border-[#E8E5DF] bg-white px-4 py-3 text-[13.5px] text-[#262626] placeholder:text-[#9A958E] focus:border-[#7B9568] focus:outline-none"
                      />
                      <input
                        type="tel"
                        required
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder="WhatsApp / Teléfono"
                        className="w-full rounded-xl border border-[#E8E5DF] bg-white px-4 py-3 text-[13.5px] text-[#262626] placeholder:text-[#9A958E] focus:border-[#7B9568] focus:outline-none"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Cuéntanos si tienes alguna preferencia, referencia o evento especial (opcional)"
                      className="w-full resize-none rounded-xl border border-[#E8E5DF] bg-white px-4 py-3 text-[13.5px] text-[#262626] placeholder:text-[#9A958E] focus:border-[#7B9568] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F3B09D] py-3.5 text-[14px] font-bold text-white shadow-[0_12px_26px_-12px_rgba(243,176,157,0.95)] transition-all duration-200 hover:bg-[#E29782] active:scale-[0.98]"
                  >
                    <Calendar className="h-4 w-4" strokeWidth={1.9} />
                    <span>Confirmar solicitud de cita</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
