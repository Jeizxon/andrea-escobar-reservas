import {
  ArrowRight,
  Calendar,
  CalendarClock,
  CalendarDays,
  Check,
  Clock,
  Image as ImageIcon,
  Lock,
  MessageCircle,
  Plus,
  RefreshCw,
  Settings,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useSalonStore } from '@/context/SalonStoreContext';
import {
  AREA_LABELS,
  buildAppointmentReminderUrl,
  DEFAULT_TIME_SLOTS,
  formatLongDateSpanish,
  formatShortDateChip,
  getTodayISO,
  isDateInCurrentWeek,
  isSlotBlocked,
  timeSlotToMinutes,
} from '@/lib/salonHelpers';
import type { AdminSectionId, Appointment, AppointmentStatus } from '@/types/salon';

interface AdminOverviewProps {
  onNavigateSection: (section: AdminSectionId) => void;
  onOpenNewAppointment: () => void;
  onRescheduleAppointment: (appointment: Appointment) => void;
  onOpenBlockSlot: () => void;
}

type TodayFilter = 'todas' | 'pendiente' | 'confirmada';

const STATUS_BADGE: Record<AppointmentStatus, { label: string; className: string }> = {
  pendiente: {
    label: 'Pendiente',
    className: 'bg-[#FDF2EE] text-[#B56854] border-[#F3B09D]/60',
  },
  confirmada: {
    label: 'Confirmada',
    className: 'bg-[#F2F6EE] text-[#7B9568] border-[#7B9568]/30',
  },
  completada: {
    label: 'Completada',
    className: 'bg-[#F3F1EC] text-[#5F5C57] border-[#EAE4DC]',
  },
  cancelada: {
    label: 'Cancelada',
    className: 'bg-neutral-100 text-neutral-500 border-neutral-200 line-through',
  },
};

export default function AdminOverview({
  onNavigateSection,
  onOpenNewAppointment,
  onRescheduleAppointment,
  onOpenBlockSlot,
}: AdminOverviewProps) {
  const { state, updateAppointmentStatus } = useSalonStore();
  const [todayFilter, setTodayFilter] = useState<TodayFilter>('todas');
  const todayISO = getTodayISO();

  const todayAppointments = useMemo(() => {
    return state.appointments
      .filter((a) => a.dateISO === todayISO && a.status !== 'cancelada')
      .sort((a, b) => timeSlotToMinutes(a.time) - timeSlotToMinutes(b.time));
  }, [state.appointments, todayISO]);

  const filteredToday = useMemo(() => {
    if (todayFilter === 'todas') return todayAppointments;
    return todayAppointments.filter((a) => a.status === todayFilter);
  }, [todayAppointments, todayFilter]);

  const todayConfirmedCount = todayAppointments.filter((a) => a.status === 'confirmada').length;
  const todayPendingCount = todayAppointments.filter((a) => a.status === 'pendiente').length;

  const allPendingRequests = useMemo(() => {
    return state.appointments
      .filter((a) => a.status === 'pendiente')
      .sort((a, b) => {
        if (a.dateISO !== b.dateISO) return a.dateISO.localeCompare(b.dateISO);
        return timeSlotToMinutes(a.time) - timeSlotToMinutes(b.time);
      });
  }, [state.appointments]);

  const nextAppointment = useMemo(() => {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const upcomingToday = todayAppointments.find(
      (a) =>
        (a.status === 'confirmada' || a.status === 'pendiente') &&
        timeSlotToMinutes(a.time) >= currentMinutes,
    );
    return upcomingToday ?? todayAppointments[0] ?? allPendingRequests[0] ?? null;
  }, [todayAppointments, allPendingRequests]);

  const weekCount = useMemo(
    () =>
      state.appointments.filter(
        (a) => a.status !== 'cancelada' && isDateInCurrentWeek(a.dateISO, todayISO),
      ).length,
    [state.appointments, todayISO],
  );

  const availableSlotsToday = useMemo(() => {
    const taken = new Set(todayAppointments.map((a) => a.time));
    return DEFAULT_TIME_SLOTS.filter(
      (slot) =>
        !taken.has(slot) &&
        !isSlotBlocked(todayISO, slot, state.blockedSlots, state.settings.weeklySchedule),
    ).length;
  }, [todayAppointments, todayISO, state.blockedSlots, state.settings.weeklySchedule]);

  return (
    <div className="space-y-5">
      {/* 4 Essential Appointment KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* KPI 1: Citas para hoy */}
        <div className="rounded-[20px] border border-[#EAE4DC] bg-white/80 p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-semibold tracking-[0.1em] text-[#66635E] uppercase">
              Citas para hoy
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F2F6EE] text-[#7B9568]">
              <CalendarDays className="h-4.5 w-4.5" strokeWidth={1.9} />
            </span>
          </div>
          <p className="mt-3 text-[30px] leading-none font-bold text-[#262626]">
            {todayAppointments.length}
          </p>
          <p className="mt-2 text-[12px] text-[#66635E]">
            <span className="font-semibold text-[#7B9568]">{todayConfirmedCount} confirmadas</span>
            {' · '}
            <span className="font-semibold text-[#B56854]">{todayPendingCount} pendientes</span>
          </p>
        </div>

        {/* KPI 2: Pendientes por confirmar */}
        <div className="rounded-[20px] border border-[#EAE4DC] bg-white/80 p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-semibold tracking-[0.1em] text-[#66635E] uppercase">
              Por confirmar
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDF2EE] text-[#B56854]">
              <CalendarClock className="h-4.5 w-4.5" strokeWidth={1.9} />
            </span>
          </div>
          <p className="mt-3 text-[30px] leading-none font-bold text-[#262626]">
            {allPendingRequests.length}
          </p>
          <p className="mt-2 text-[12px] text-[#66635E]">
            Solicitudes web esperando respuesta
          </p>
        </div>

        {/* KPI 3: Próxima cita */}
        <div className="rounded-[20px] border border-[#EAE4DC] bg-white/80 p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-semibold tracking-[0.1em] text-[#66635E] uppercase">
              Próxima cita
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F2F6EE] text-[#7B9568]">
              <Clock className="h-4.5 w-4.5" strokeWidth={1.9} />
            </span>
          </div>
          {nextAppointment ? (
            <>
              <p className="mt-3 text-[24px] leading-none font-bold text-[#262626]">
                {nextAppointment.time}
              </p>
              <p className="mt-2 truncate text-[12px] text-[#66635E]">
                <span className="font-semibold text-[#262626]">{nextAppointment.clientName}</span>
                {' · '}
                {nextAppointment.serviceName}
              </p>
            </>
          ) : (
            <>
              <p className="mt-3 text-[22px] leading-none font-semibold text-[#262626]">Sin citas</p>
              <p className="mt-2 text-[12px] text-[#66635E]">Agenda libre por ahora</p>
            </>
          )}
        </div>

        {/* KPI 4: Citas esta semana */}
        <div className="rounded-[20px] border border-[#EAE4DC] bg-white/80 p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-semibold tracking-[0.1em] text-[#66635E] uppercase">
              Citas esta semana
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDF2EE] text-[#B56854]">
              <Calendar className="h-4.5 w-4.5" strokeWidth={1.9} />
            </span>
          </div>
          <p className="mt-3 text-[30px] leading-none font-bold text-[#262626]">{weekCount}</p>
          <p className="mt-2 text-[12px] text-[#66635E]">
            <span className="font-semibold text-[#7B9568]">
              {availableSlotsToday}{' '}
              {availableSlotsToday === 1 ? 'cupo disponible' : 'cupos disponibles'}
            </span>{' '}
            hoy
          </p>
        </div>
      </div>

      {/* Main 2-Column Block: ~65% Agenda de Hoy / ~35% Saludo + Solicitudes */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* LEFT (~65% = 8/12): Agenda de Hoy */}
        <section className="rounded-[20px] border border-[#EAE4DC] bg-white/80 p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md sm:p-6 lg:col-span-8">
          <div className="flex flex-col justify-between gap-3 border-b border-[#EAE4DC] pb-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-[28px] leading-tight font-normal italic text-[#262626]">
                Agenda de Hoy
              </h2>
              <p className="mt-0.5 text-[12.5px] capitalize text-[#66635E]">
                {formatLongDateSpanish(todayISO)}
              </p>
            </div>

            {/* Quick Filter Pills */}
            <div className="inline-flex w-fit items-center gap-1 rounded-full border border-[#EAE4DC] bg-[#FAF9F6] p-1">
              {(
                [
                  { id: 'todas', label: 'Todas' },
                  { id: 'pendiente', label: 'Pendientes' },
                  { id: 'confirmada', label: 'Confirmadas' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTodayFilter(tab.id)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                    todayFilter === tab.id
                      ? 'bg-[#7B9568] text-white'
                      : 'text-[#66635E] hover:text-[#262626]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Chronological Appointment List */}
          <div className="mt-4 space-y-3">
            {filteredToday.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#EAE4DC] bg-[#FAF9F6]/70 px-6 py-10 text-center">
                <p className="font-serif text-[22px] italic text-[#262626]">
                  No hay citas en este filtro para hoy
                </p>
                <p className="mt-1 text-[13px] text-[#66635E]">
                  Puedes agendar una cita manual o revisar la semana completa en Agenda y Citas.
                </p>
              </div>
            ) : (
              filteredToday.map((apt) => {
                const badge = STATUS_BADGE[apt.status];
                const waUrl = buildAppointmentReminderUrl(apt, state.settings);
                return (
                  <article
                    key={apt.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-[#EAE4DC] bg-white/95 p-4 transition-all hover:border-[#7B9568]/45 sm:flex-row sm:items-center"
                  >
                    <div className="flex min-w-0 items-start gap-3.5">
                      <div className="flex shrink-0 flex-col items-center justify-center rounded-xl border border-[#DCE5D5] bg-[#F2F6EE] px-3 py-2 text-center">
                        <span className="text-[12.5px] font-bold text-[#7B9568]">{apt.time}</span>
                        <span className="mt-0.5 text-[10px] font-medium text-[#66635E]">
                          {apt.duration || '60 min'}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-sans text-[14.5px] font-semibold text-[#262626]">
                            {apt.clientName}
                          </h3>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold ${badge.className}`}
                          >
                            {badge.label}
                          </span>
                        </div>

                        <div className="mt-1 flex flex-wrap items-center gap-2 text-[12.5px] text-[#66635E]">
                          <span className="font-medium text-[#262626]">{apt.serviceName}</span>
                          <span className="rounded-full bg-[#FAF9F6] px-2 py-0.5 text-[11px] font-semibold text-[#7B9568] ring-1 ring-[#EAE4DC]">
                            {AREA_LABELS[apt.areaId]}
                          </span>
                        </div>

                        {apt.notes && (
                          <p className="mt-1 truncate text-[12px] text-[#66635E]">
                            Nota: {apt.notes}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* 3 Quick Action Buttons */}
                    <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                      {apt.status === 'pendiente' ? (
                        <button
                          type="button"
                          onClick={() => updateAppointmentStatus(apt.id, 'confirmada')}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#7B9568] px-3.5 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#688057]"
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                          <span>Confirmar</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => updateAppointmentStatus(apt.id, 'completada')}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#7B9568]/35 bg-[#F2F6EE] px-3 py-1.5 text-[12px] font-semibold text-[#7B9568] transition-colors hover:bg-[#7B9568] hover:text-white"
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                          <span>Completar</span>
                        </button>
                      )}

                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Enviar recordatorio por WhatsApp"
                        className="inline-flex items-center gap-1 rounded-full border border-[#EAE4DC] bg-white px-3 py-1.5 text-[12px] font-medium text-[#262626] transition-colors hover:border-[#7B9568] hover:text-[#7B9568]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#7B9568]" />
                        <span>WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => onRescheduleAppointment(apt)}
                        title="Reagendar cita"
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#EAE4DC] bg-white px-3 py-1.5 text-[12px] font-medium text-[#66635E] transition-colors hover:border-[#F3B09D] hover:text-[#262626]"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        <span>Reagendar</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => updateAppointmentStatus(apt.id, 'cancelada')}
                        title="Cancelar cita"
                        aria-label={`Cancelar cita de ${apt.clientName}`}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white text-[#66635E] transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </section>

        {/* RIGHT (~35% = 4/12): Welcome Card + Solicitudes por Confirmar */}
        <div className="flex flex-col gap-5 lg:col-span-4">
          {/* Compact Sage Green Welcome Card (#7B9568) */}
          <section className="relative overflow-hidden rounded-[20px] border border-[#688057] bg-[#7B9568] p-6 text-white shadow-[0_18px_40px_-24px_rgba(82,102,68,0.75)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-14 -right-14 h-40 w-40 rounded-full bg-[#F3B09D]/30 blur-2xl"
            />
            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[10.5px] font-semibold tracking-[0.14em] uppercase">
                <Sparkles className="h-3 w-3 text-[#F3B09D]" />
                <span>Resumen del día</span>
              </span>

              <h1 className="mt-3 font-serif text-[32px] leading-[1.1] font-normal italic">
                Buenos días, Andrea
              </h1>
              <p className="mt-2 text-[13px] leading-relaxed text-white/90">
                Tienes <strong className="font-semibold text-white">{todayAppointments.length} citas</strong>{' '}
                programadas hoy y{' '}
                <strong className="font-semibold text-[#FBD2C6]">
                  {allPendingRequests.length} solicitudes
                </strong>{' '}
                pendientes por confirmar.
              </p>

              <div className="mt-5 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={onOpenNewAppointment}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F3B09D] px-4 py-2.5 text-[13px] font-bold text-white shadow-[0_10px_22px_-12px_rgba(0,0,0,0.3)] transition-colors hover:bg-[#E89B85]"
                >
                  <Plus className="h-4 w-4" strokeWidth={2.4} />
                  <span>Agendar cita manual</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenBlockSlot}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/35 bg-white/12 px-4 py-2.5 text-[12.5px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/22"
                >
                  <Lock className="h-3.5 w-3.5 text-[#F3B09D]" />
                  <span>Bloquear horario</span>
                </button>
              </div>
            </div>
          </section>

          {/* Pending Requests Card */}
          <section className="flex-1 rounded-[20px] border border-[#EAE4DC] bg-white/80 p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md">
            <div className="flex items-center justify-between gap-2 border-b border-[#EAE4DC] pb-3.5">
              <div>
                <h2 className="font-serif text-[22px] leading-tight font-normal italic text-[#262626]">
                  Solicitudes por confirmar
                </h2>
                <p className="text-[11.5px] text-[#66635E]">Nuevas reservas entrantes</p>
              </div>
              <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#F3B09D] px-2 text-[11.5px] font-bold text-white">
                {allPendingRequests.length}
              </span>
            </div>

            <div className="mt-3.5 space-y-3">
              {allPendingRequests.length === 0 ? (
                <p className="rounded-xl bg-[#F2F6EE]/70 px-4 py-5 text-center text-[12.5px] font-medium text-[#7B9568]">
                  ¡Todo al día! No tienes solicitudes pendientes.
                </p>
              ) : (
                allPendingRequests.slice(0, 4).map((req) => {
                  const chip = formatShortDateChip(req.dateISO);
                  return (
                    <div
                      key={req.id}
                      className="rounded-2xl border border-[#EAE4DC] bg-white p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-[13.5px] font-semibold text-[#262626]">
                            {req.clientName}
                          </p>
                          <p className="truncate text-[12px] text-[#66635E]">{req.serviceName}</p>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#FDF2EE] px-2 py-0.5 text-[10.5px] font-semibold text-[#B56854]">
                          {chip.label} {chip.date} · {req.time}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateAppointmentStatus(req.id, 'confirmada')}
                          className="flex-1 cursor-pointer rounded-full bg-[#7B9568] py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#688057]"
                        >
                          Aceptar
                        </button>
                        <button
                          type="button"
                          onClick={() => onRescheduleAppointment(req)}
                          className="flex-1 cursor-pointer rounded-full border border-[#EAE4DC] bg-[#FAF9F6] py-1.5 text-[12px] font-medium text-[#66635E] transition-colors hover:border-[#F3B09D] hover:text-[#262626]"
                        >
                          Reagendar
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Compact Bottom Row: 3 Clickable Shortcuts */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          {
            section: 'catalogo' as AdminSectionId,
            title: 'Editar precios y servicios',
            desc: 'Actualiza tarifas, duraciones y visibilidad del Catálogo Integral.',
            icon: Sparkles,
            accent: 'bg-[#F2F6EE] text-[#7B9568]',
          },
          {
            section: 'galeria' as AdminSectionId,
            title: 'Subir fotos a galería',
            desc: 'Publica nuevos looks reales y enlázalos con tus servicios.',
            icon: ImageIcon,
            accent: 'bg-[#FDF2EE] text-[#B56854]',
          },
          {
            section: 'configuracion' as AdminSectionId,
            title: 'Cambiar horarios',
            desc: 'Ajusta apertura, cierre, WhatsApp y dirección del salón.',
            icon: Settings,
            accent: 'bg-[#F2F6EE] text-[#7B9568]',
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.section}
              type="button"
              onClick={() => onNavigateSection(item.section)}
              className="group flex cursor-pointer items-center justify-between gap-4 rounded-[20px] border border-[#EAE4DC] bg-white/80 p-4 text-left shadow-[0_12px_30px_-24px_rgba(38,38,38,0.16)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#7B9568]/50"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${item.accent}`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-[#262626] group-hover:text-[#7B9568]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-[12px] text-[#66635E]">{item.desc}</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#66635E] transition-transform group-hover:translate-x-1 group-hover:text-[#7B9568]" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
