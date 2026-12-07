import {
  Calendar,
  Check,
  Lock,
  MessageCircle,
  Plus,
  RefreshCw,
  Trash2,
  XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useSalonStore } from '@/context/SalonStoreContext';
import {
  addDaysISO,
  AREA_LABELS,
  buildAppointmentReminderUrl,
  formatLongDateSpanish,
  formatShortDateChip,
  getTodayISO,
  timeSlotToMinutes,
} from '@/lib/salonHelpers';
import type { Appointment, AppointmentStatus, ServiceAreaId } from '@/types/salon';

interface AdminAgendaProps {
  onOpenNewAppointment: (defaultDateISO?: string) => void;
  onRescheduleAppointment: (appointment: Appointment) => void;
  onOpenBlockSlot: (defaultDateISO?: string) => void;
}

const STATUS_STYLE: Record<AppointmentStatus, { label: string; cls: string }> = {
  pendiente: { label: 'Pendiente', cls: 'bg-[#FDF2EE] text-[#B56854] border-[#F3B09D]/60' },
  confirmada: { label: 'Confirmada', cls: 'bg-[#F2F6EE] text-[#7B9568] border-[#7B9568]/30' },
  completada: { label: 'Completada', cls: 'bg-[#F3F1EC] text-[#5F5C57] border-[#EAE4DC]' },
  cancelada: { label: 'Cancelada', cls: 'bg-neutral-100 text-neutral-500 border-neutral-200' },
};

export default function AdminAgenda({
  onOpenNewAppointment,
  onRescheduleAppointment,
  onOpenBlockSlot,
}: AdminAgendaProps) {
  const { state, updateAppointmentStatus, deleteAppointment, removeBlockedSlot } = useSalonStore();
  const todayISO = getTodayISO();
  const [selectedDateISO, setSelectedDateISO] = useState<string>(todayISO);
  const [viewMode, setViewMode] = useState<'dia' | 'semana'>('semana');
  const [statusFilter, setStatusFilter] = useState<'todas' | AppointmentStatus>('todas');
  const [areaFilter, setAreaFilter] = useState<'todas' | ServiceAreaId>('todas');

  const weekDays = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const iso = addDaysISO(todayISO, i);
      const chip = formatShortDateChip(iso);
      const count = state.appointments.filter(
        (a) => a.dateISO === iso && a.status !== 'cancelada',
      ).length;
      return { ...chip, count };
    });
  }, [todayISO, state.appointments]);

  const filteredAppointments = useMemo(() => {
    return state.appointments
      .filter((apt) => {
        if (viewMode === 'dia' && apt.dateISO !== selectedDateISO) return false;
        if (statusFilter !== 'todas' && apt.status !== statusFilter) return false;
        if (areaFilter !== 'todas' && apt.areaId !== areaFilter) return false;
        return true;
      })
      .sort((a, b) => {
        if (a.dateISO !== b.dateISO) return a.dateISO.localeCompare(b.dateISO);
        return timeSlotToMinutes(a.time) - timeSlotToMinutes(b.time);
      });
  }, [state.appointments, viewMode, selectedDateISO, statusFilter, areaFilter]);

  return (
    <div className="space-y-5">
      {/* Header + Actions */}
      <div className="flex flex-col justify-between gap-4 rounded-[20px] border border-[#EAE4DC] bg-white/80 p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md sm:flex-row sm:items-center sm:p-6">
        <div>
          <p className="text-[10.5px] font-semibold tracking-[0.18em] text-[#7B9568] uppercase">
            Gestión Completa de Reservas
          </p>
          <h1 className="mt-1 font-serif text-[32px] leading-tight font-normal italic text-[#262626]">
            Agenda y Citas
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenBlockSlot(selectedDateISO)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#7B9568]/35 bg-[#F2F6EE] px-4 py-2.5 text-[12.5px] font-semibold text-[#7B9568] transition-colors hover:bg-[#7B9568] hover:text-white"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>Bloquear horario</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenNewAppointment(selectedDateISO)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F3B09D] px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_10px_22px_-12px_rgba(243,176,157,0.95)] transition-colors hover:bg-[#E89B85]"
          >
            <Plus className="h-4 w-4" strokeWidth={2.3} />
            <span>Nueva cita</span>
          </button>
        </div>
      </div>

      {/* Weekly Strip + Date Picker & Filters */}
      <div className="rounded-[20px] border border-[#EAE4DC] bg-white/80 p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="inline-flex w-fit items-center gap-1 rounded-full border border-[#EAE4DC] bg-[#FAF9F6] p-1">
            <button
              type="button"
              onClick={() => setViewMode('semana')}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-[12px] font-semibold transition-colors ${
                viewMode === 'semana' ? 'bg-[#7B9568] text-white' : 'text-[#66635E]'
              }`}
            >
              Todas / Semana
            </button>
            <button
              type="button"
              onClick={() => setViewMode('dia')}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-[12px] font-semibold transition-colors ${
                viewMode === 'dia' ? 'bg-[#7B9568] text-white' : 'text-[#66635E]'
              }`}
            >
              Por fecha
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2 rounded-xl border border-[#EAE4DC] bg-white px-3 py-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#7B9568]" />
              <input
                type="date"
                value={selectedDateISO}
                onChange={(e) => {
                  setSelectedDateISO(e.target.value);
                  setViewMode('dia');
                }}
                className="text-[12.5px] font-medium text-[#262626] focus:outline-none"
              />
            </div>

            <select
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value as 'todas' | ServiceAreaId)}
              aria-label="Filtrar por área"
              className="rounded-xl border border-[#EAE4DC] bg-white px-3 py-2 text-[12.5px] font-medium text-[#262626] focus:border-[#7B9568] focus:outline-none"
            >
              <option value="todas">Todas las áreas</option>
              <option value="unas">Uñas</option>
              <option value="cabello">Cabello</option>
              <option value="depilacion">Depilación</option>
              <option value="maquillaje">Maquillaje</option>
            </select>
          </div>
        </div>

        {/* 7-day selector chips */}
        <div className="mt-4 grid grid-cols-7 gap-2 overflow-x-auto pb-1">
          {weekDays.map((day) => {
            const isSelected = viewMode === 'dia' && selectedDateISO === day.dateISO;
            return (
              <button
                key={day.dateISO}
                type="button"
                onClick={() => {
                  setSelectedDateISO(day.dateISO);
                  setViewMode('dia');
                }}
                className={`flex min-w-[68px] cursor-pointer flex-col items-center rounded-2xl border px-2 py-2.5 transition-all ${
                  isSelected
                    ? 'border-[#7B9568] bg-[#7B9568] text-white shadow-sm'
                    : 'border-[#EAE4DC] bg-white text-[#66635E] hover:border-[#7B9568]/50'
                }`}
              >
                <span className="text-[10.5px] font-semibold uppercase">{day.label}</span>
                <span className="mt-0.5 text-[17px] font-bold">{day.date}</span>
                <span
                  className={`mt-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : day.count > 0
                        ? 'bg-[#FDF2EE] text-[#B56854]'
                        : 'bg-[#FAF9F6] text-[#8A8680]'
                  }`}
                >
                  {day.count} {day.count === 1 ? 'cita' : 'citas'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Status Filter Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-[#EAE4DC] pt-4">
          {(
            [
              { id: 'todas', label: 'Todos los estados' },
              { id: 'pendiente', label: 'Pendiente' },
              { id: 'confirmada', label: 'Confirmada' },
              { id: 'completada', label: 'Completada' },
              { id: 'cancelada', label: 'Cancelada' },
            ] as const
          ).map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setStatusFilter(st.id)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                statusFilter === st.id
                  ? 'bg-[#7B9568] text-white'
                  : 'border border-[#EAE4DC] bg-white text-[#66635E] hover:text-[#262626]'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {/* Appointments List + Blocked Slots */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="space-y-3 xl:col-span-8">
          <p className="text-[12.5px] font-medium text-[#66635E]">
            {viewMode === 'dia'
              ? `Mostrando ${filteredAppointments.length} cita(s) para ${formatLongDateSpanish(selectedDateISO)}`
              : `Mostrando ${filteredAppointments.length} cita(s) registradas`}
          </p>

          {filteredAppointments.length === 0 ? (
            <div className="rounded-[20px] border border-dashed border-[#EAE4DC] bg-white/70 p-10 text-center">
              <p className="font-serif text-[24px] italic text-[#262626]">
                No se encontraron citas con estos filtros
              </p>
              <button
                type="button"
                onClick={() => onOpenNewAppointment(selectedDateISO)}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F3B09D] px-5 py-2.5 text-[13px] font-bold text-white hover:bg-[#E89B85]"
              >
                <Plus className="h-4 w-4" />
                <span>Agendar cita</span>
              </button>
            </div>
          ) : (
            filteredAppointments.map((apt) => {
              const chip = formatShortDateChip(apt.dateISO);
              const badge = STATUS_STYLE[apt.status];
              return (
                <article
                  key={apt.id}
                  className="rounded-[20px] border border-[#EAE4DC] bg-white/85 p-4 shadow-[0_12px_30px_-24px_rgba(38,38,38,0.16)] backdrop-blur-md sm:p-5"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-3.5">
                      <div className="flex shrink-0 flex-col items-center rounded-2xl border border-[#DCE5D5] bg-[#F2F6EE] px-3.5 py-2 text-center">
                        <span className="text-[10px] font-semibold text-[#66635E] uppercase">
                          {chip.label} {chip.date} {chip.month}
                        </span>
                        <span className="mt-0.5 text-[13.5px] font-bold text-[#7B9568]">
                          {apt.time}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-sans text-[15px] font-semibold text-[#262626]">
                            {apt.clientName}
                          </h3>
                          <span className="text-[11.5px] text-[#8A8680]">{apt.code}</span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold ${badge.cls}`}
                          >
                            {badge.label}
                          </span>
                          <span className="rounded-full bg-[#FAF9F6] px-2 py-0.5 text-[10.5px] font-medium text-[#66635E] ring-1 ring-[#EAE4DC]">
                            {apt.source === 'web' ? 'Web' : 'Manual'}
                          </span>
                        </div>

                        <p className="mt-1 text-[13px] font-medium text-[#262626]">
                          {apt.serviceName}{' '}
                          <span className="text-[#7B9568]">· {AREA_LABELS[apt.areaId]}</span>
                        </p>
                        <p className="mt-0.5 text-[12px] text-[#66635E]">
                          Tel: {apt.clientPhone}
                          {apt.priceRange ? ` · ${apt.priceRange}` : ''}
                        </p>
                        {apt.notes && (
                          <p className="mt-1.5 rounded-xl bg-[#FAF9F6] px-3 py-1.5 text-[12px] text-[#5F5C57]">
                            {apt.notes}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                      {apt.status === 'pendiente' && (
                        <button
                          type="button"
                          onClick={() => updateAppointmentStatus(apt.id, 'confirmada')}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#7B9568] px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-[#688057]"
                        >
                          <Check className="h-3.5 w-3.5" />
                          <span>Confirmar</span>
                        </button>
                      )}
                      {apt.status === 'confirmada' && (
                        <button
                          type="button"
                          onClick={() => updateAppointmentStatus(apt.id, 'completada')}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#7B9568]/35 bg-[#F2F6EE] px-3.5 py-1.5 text-[12px] font-semibold text-[#7B9568] hover:bg-[#7B9568] hover:text-white"
                        >
                          <Check className="h-3.5 w-3.5" />
                          <span>Completar</span>
                        </button>
                      )}

                      <a
                        href={buildAppointmentReminderUrl(apt, state.settings)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-[#EAE4DC] bg-white px-3 py-1.5 text-[12px] font-medium text-[#262626] hover:border-[#7B9568] hover:text-[#7B9568]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#7B9568]" />
                        <span>WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => onRescheduleAppointment(apt)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#EAE4DC] bg-white px-3 py-1.5 text-[12px] font-medium text-[#66635E] hover:border-[#F3B09D] hover:text-[#262626]"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        <span>Editar</span>
                      </button>

                      {apt.status !== 'cancelada' ? (
                        <button
                          type="button"
                          onClick={() => updateAppointmentStatus(apt.id, 'cancelada')}
                          title="Cancelar"
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white text-[#66635E] hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => deleteAppointment(apt.id)}
                          title="Eliminar definitivamente"
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* Blocked Slots Side Panel */}
        <aside className="xl:col-span-4">
          <div className="rounded-[20px] border border-[#EAE4DC] bg-white/80 p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md">
            <div className="flex items-center justify-between gap-2 border-b border-[#EAE4DC] pb-3.5">
              <div>
                <h2 className="font-serif text-[22px] leading-tight font-normal italic text-[#262626]">
                  Horarios Bloqueados
                </h2>
                <p className="text-[11.5px] text-[#66635E]">
                  Se ocultan automáticamente en la web
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenBlockSlot(selectedDateISO)}
                className="cursor-pointer rounded-full bg-[#7B9568] px-3 py-1.5 text-[11.5px] font-semibold text-white hover:bg-[#688057]"
              >
                + Bloquear
              </button>
            </div>

            <div className="mt-4 space-y-2.5">
              {state.blockedSlots.length === 0 ? (
                <p className="rounded-xl bg-[#FAF9F6] px-4 py-5 text-center text-[12.5px] text-[#66635E]">
                  No hay franjas ni días bloqueados actualmente.
                </p>
              ) : (
                state.blockedSlots.map((slot) => {
                  const chip = formatShortDateChip(slot.dateISO);
                  return (
                    <div
                      key={slot.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#EAE4DC] bg-white p-3"
                    >
                      <div className="min-w-0">
                        <p className="text-[12.5px] font-semibold text-[#262626]">
                          {chip.label} {chip.date} {chip.month} ·{' '}
                          <span className="text-[#B56854]">
                            {slot.time === 'ALL_DAY' ? 'Todo el día' : slot.time}
                          </span>
                        </p>
                        <p className="truncate text-[11.5px] text-[#66635E]">{slot.reason}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeBlockedSlot(slot.id)}
                        aria-label="Quitar bloqueo"
                        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] text-[#66635E] hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
