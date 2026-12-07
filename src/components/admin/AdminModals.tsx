import { Calendar, Clock, Lock, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useSalonStore } from '@/context/SalonStoreContext';
import { AREA_LABELS, DEFAULT_TIME_SLOTS, getTodayISO } from '@/lib/salonHelpers';
import type { Appointment, AppointmentStatus, ServiceAreaId } from '@/types/salon';

interface ManualAppointmentModalProps {
  isOpen: boolean;
  editingAppointment?: Appointment | null;
  defaultDateISO?: string;
  onClose: () => void;
}

export function ManualAppointmentModal({
  isOpen,
  editingAppointment,
  defaultDateISO,
  onClose,
}: ManualAppointmentModalProps) {
  const { state, addAppointment, updateAppointment } = useSalonStore();
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [areaId, setAreaId] = useState<ServiceAreaId>('unas');
  const [serviceName, setServiceName] = useState('');
  const [dateISO, setDateISO] = useState(getTodayISO());
  const [time, setTime] = useState<string>(DEFAULT_TIME_SLOTS[1]);
  const [status, setStatus] = useState<AppointmentStatus>('confirmada');
  const [notes, setNotes] = useState('');

  const servicesForArea = useMemo(() => {
    const area = state.serviceAreas.find((a) => a.id === areaId);
    if (!area) return [];
    return area.groups.flatMap((g) => g.services);
  }, [state.serviceAreas, areaId]);

  useEffect(() => {
    if (!isOpen) return;
    if (editingAppointment) {
      setClientName(editingAppointment.clientName);
      setClientPhone(editingAppointment.clientPhone);
      setAreaId(editingAppointment.areaId);
      setServiceName(editingAppointment.serviceName);
      setDateISO(editingAppointment.dateISO);
      setTime(editingAppointment.time);
      setStatus(editingAppointment.status);
      setNotes(editingAppointment.notes ?? '');
    } else {
      setClientName('');
      setClientPhone('');
      setAreaId('unas');
      const firstU = state.serviceAreas[0]?.groups[0]?.services[0]?.name ?? 'Esmaltado Semipermanente';
      setServiceName(firstU);
      setDateISO(defaultDateISO || getTodayISO());
      setTime(DEFAULT_TIME_SLOTS[1]);
      setStatus('confirmada');
      setNotes('');
    }
  }, [isOpen, editingAppointment, defaultDateISO, state.serviceAreas]);

  const handleAreaChange = (nextArea: ServiceAreaId) => {
    setAreaId(nextArea);
    const area = state.serviceAreas.find((a) => a.id === nextArea);
    const firstService = area?.groups[0]?.services[0]?.name ?? '';
    if (firstService) setServiceName(firstService);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim()) return;
    const matchedService = servicesForArea.find((s) => s.name === serviceName);

    if (editingAppointment) {
      updateAppointment(
        editingAppointment.id,
        {
          clientName: clientName.trim(),
          clientPhone: clientPhone.trim(),
          areaId,
          serviceName: serviceName.trim() || AREA_LABELS[areaId],
          dateISO,
          time,
          status,
          notes: notes.trim(),
          duration: matchedService?.duration ?? editingAppointment.duration,
          priceRange: matchedService?.priceRange ?? editingAppointment.priceRange,
        },
        `Cita de ${clientName.trim()} reagendada / actualizada`,
      );
    } else {
      addAppointment({
        clientName: clientName.trim(),
        clientPhone: clientPhone.trim(),
        areaId,
        serviceName: serviceName.trim() || AREA_LABELS[areaId],
        dateISO,
        time,
        duration: matchedService?.duration ?? '60 min',
        priceRange: matchedService?.priceRange,
        notes: notes.trim(),
        status,
        source: 'manual',
      });
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={editingAppointment ? 'Editar o reagendar cita' : 'Agendar cita manual'}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#262626]/45 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 max-h-[92dvh] w-full max-w-[540px] overflow-y-auto rounded-t-[24px] border border-[#EAE4DC] bg-[#FAF9F6] shadow-2xl sm:rounded-[24px]"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#EAE4DC] bg-[#FAF9F6]/95 px-6 py-4 backdrop-blur-md">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#7B9568] uppercase">
                  Agenda del Salón
                </p>
                <h2 className="mt-0.5 font-serif text-[26px] leading-tight font-normal italic text-[#262626]">
                  {editingAppointment ? 'Reagendar / Editar Cita' : 'Nueva Cita Manual'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar modal"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white text-[#66635E] hover:text-[#262626]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold tracking-[0.08em] text-[#66635E] uppercase">
                    Clienta *
                  </label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Ej. Carolina Díaz"
                    className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] text-[#262626] focus:border-[#7B9568] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold tracking-[0.08em] text-[#66635E] uppercase">
                    WhatsApp / Teléfono *
                  </label>
                  <input
                    type="tel"
                    required
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="310 000 0000"
                    className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] text-[#262626] focus:border-[#7B9568] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold tracking-[0.08em] text-[#66635E] uppercase">
                    Área
                  </label>
                  <select
                    value={areaId}
                    onChange={(e) => handleAreaChange(e.target.value as ServiceAreaId)}
                    className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] text-[#262626] focus:border-[#7B9568] focus:outline-none"
                  >
                    {state.serviceAreas.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold tracking-[0.08em] text-[#66635E] uppercase">
                    Servicio del catálogo
                  </label>
                  <select
                    value={serviceName}
                    onChange={(e) => setServiceName(e.target.value)}
                    className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] text-[#262626] focus:border-[#7B9568] focus:outline-none"
                  >
                    {servicesForArea.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name} ({s.priceRange})
                      </option>
                    ))}
                    {!servicesForArea.some((s) => s.name === serviceName) && serviceName && (
                      <option value={serviceName}>{serviceName}</option>
                    )}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold tracking-[0.08em] text-[#66635E] uppercase">
                    Fecha
                  </label>
                  <input
                    type="date"
                    required
                    value={dateISO}
                    onChange={(e) => setDateISO(e.target.value)}
                    className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2.5 text-[13px] text-[#262626] focus:border-[#7B9568] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold tracking-[0.08em] text-[#66635E] uppercase">
                    Hora
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2.5 text-[13px] text-[#262626] focus:border-[#7B9568] focus:outline-none"
                  >
                    {DEFAULT_TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold tracking-[0.08em] text-[#66635E] uppercase">
                    Estado
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as AppointmentStatus)}
                    className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2.5 text-[13px] text-[#262626] focus:border-[#7B9568] focus:outline-none"
                  >
                    <option value="confirmada">Confirmada</option>
                    <option value="pendiente">Pendiente</option>
                    <option value="completada">Completada</option>
                    <option value="cancelada">Cancelada</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold tracking-[0.08em] text-[#66635E] uppercase">
                  Notas internas / preferencias
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Referencias de tono, sensibilidad o evento..."
                  className="w-full resize-none rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] text-[#262626] focus:border-[#7B9568] focus:outline-none"
                />
              </div>

              <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer rounded-full border border-[#EAE4DC] bg-white px-5 py-2.5 text-[13px] font-medium text-[#66635E] hover:text-[#262626]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F3B09D] px-6 py-2.5 text-[13.5px] font-bold text-white shadow-[0_10px_22px_-12px_rgba(243,176,157,0.95)] transition-colors hover:bg-[#E89B85]"
                >
                  <Calendar className="h-4 w-4" />
                  <span>{editingAppointment ? 'Guardar cambios' : 'Agendar cita'}</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface BlockSlotModalProps {
  isOpen: boolean;
  defaultDateISO?: string;
  onClose: () => void;
}

export function BlockSlotModal({ isOpen, defaultDateISO, onClose }: BlockSlotModalProps) {
  const { addBlockedSlot } = useSalonStore();
  const [dateISO, setDateISO] = useState(getTodayISO());
  const [time, setTime] = useState<string>('ALL_DAY');
  const [reason, setReason] = useState('Capacitación / Día no laborable');

  useEffect(() => {
    if (!isOpen) return;
    setDateISO(defaultDateISO || getTodayISO());
    setTime('ALL_DAY');
    setReason('Horario reservado internamente');
  }, [isOpen, defaultDateISO]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    addBlockedSlot({
      dateISO,
      time,
      reason: reason.trim() || 'Bloqueo de agenda',
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Bloquear horario o día"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#262626]/45 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-[440px] rounded-t-[24px] border border-[#EAE4DC] bg-[#FAF9F6] shadow-2xl sm:rounded-[24px]"
          >
            <div className="flex items-center justify-between border-b border-[#EAE4DC] px-6 py-4">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#7B9568] uppercase">
                  Control de Disponibilidad
                </p>
                <h2 className="mt-0.5 font-serif text-[25px] leading-tight font-normal italic text-[#262626]">
                  Bloquear Horario
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white text-[#66635E] hover:text-[#262626]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-6">
              <p className="text-[12.5px] leading-relaxed text-[#66635E]">
                Las franjas bloqueadas se deshabilitarán automáticamente en el reservador público de
                tu página web.
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold tracking-[0.08em] text-[#66635E] uppercase">
                    Fecha
                  </label>
                  <input
                    type="date"
                    required
                    value={dateISO}
                    onChange={(e) => setDateISO(e.target.value)}
                    className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2.5 text-[13px] text-[#262626] focus:border-[#7B9568] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold tracking-[0.08em] text-[#66635E] uppercase">
                    Franja horaria
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2.5 text-[13px] text-[#262626] focus:border-[#7B9568] focus:outline-none"
                  >
                    <option value="ALL_DAY">Día completo (Cerrado)</option>
                    {DEFAULT_TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold tracking-[0.08em] text-[#66635E] uppercase">
                  Motivo
                </label>
                <div className="relative">
                  <Clock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#66635E]" />
                  <input
                    type="text"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Ej. Almuerzo, evento privado, festivo..."
                    className="w-full rounded-xl border border-[#EAE4DC] bg-white py-2.5 pr-3.5 pl-10 text-[13.5px] text-[#262626] focus:border-[#7B9568] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer rounded-full border border-[#EAE4DC] bg-white px-5 py-2.5 text-[13px] font-medium text-[#66635E] hover:text-[#262626]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#7B9568] px-6 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#688057]"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>Guardar bloqueo</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
