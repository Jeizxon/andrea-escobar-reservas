import { CheckCircle2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { createInitialSalonState, SALON_STATE_VERSION } from '@/data/initialSalonState';
import { AREA_LABELS, generateId } from '@/lib/salonHelpers';
import type {
  AdminToast,
  Appointment,
  AppointmentStatus,
  BentoSectionContent,
  BlockedSlot,
  BusinessSettings,
  FooterCtaContent,
  HeroSectionContent,
  PackageHighlight,
  PortfolioItem,
  SalonState,
  ServiceAreaId,
  ServiceItem,
  TestimonialItem,
} from '@/types/salon';

const STORAGE_KEY = 'andrea_escobar_salon_state_v1';
const AUTH_STORAGE_KEY = 'andrea_escobar_admin_session_v1';

export const ADMIN_DEMO_CREDENTIALS = {
  email: 'admin@andreaescobar.com',
  password: 'Andrea2026',
  adminName: 'Andrea Escobar',
  roleLabel: 'Directora Creativa',
} as const;

function readInitialState(): SalonState {
  if (typeof window === 'undefined') return createInitialSalonState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialSalonState();
    const parsed = JSON.parse(raw) as Partial<SalonState>;
    const defaults = createInitialSalonState();
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.serviceAreas)) {
      return defaults;
    }
    return {
      ...defaults,
      ...parsed,
      version: SALON_STATE_VERSION,
      sections: {
        ...defaults.sections,
        ...(parsed.sections ?? {}),
        hero: { ...defaults.sections.hero, ...(parsed.sections?.hero ?? {}) },
        bento: { ...defaults.sections.bento, ...(parsed.sections?.bento ?? {}) },
        footerCta: { ...defaults.sections.footerCta, ...(parsed.sections?.footerCta ?? {}) },
        marquee: Array.isArray(parsed.sections?.marquee)
          ? parsed.sections.marquee
          : defaults.sections.marquee,
      },
      settings: {
        ...defaults.settings,
        ...(parsed.settings ?? {}),
        weeklySchedule: Array.isArray(parsed.settings?.weeklySchedule)
          ? parsed.settings.weeklySchedule
          : defaults.settings.weeklySchedule,
      },
      appointments: Array.isArray(parsed.appointments)
        ? parsed.appointments
        : defaults.appointments,
      blockedSlots: Array.isArray(parsed.blockedSlots)
        ? parsed.blockedSlots
        : defaults.blockedSlots,
    };
  } catch {
    return createInitialSalonState();
  }
}

function readInitialAuth(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(AUTH_STORAGE_KEY) === 'authenticated';
  } catch {
    return false;
  }
}

function recountAreaLabel(areaId: ServiceAreaId, totalActive: number): string {
  const noun = areaId === 'unas' ? 'procedimientos' : 'especialidades';
  return `${totalActive} ${noun}`;
}

export interface SalonStoreContextValue {
  state: SalonState;
  isAuthenticated: boolean;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  notify: (message: string, tone?: 'sage' | 'peach') => void;

  // Appointments
  addAppointment: (
    data: Omit<Appointment, 'id' | 'code' | 'createdAt'>,
    options?: { silent?: boolean },
  ) => Appointment;
  updateAppointment: (
    id: string,
    patch: Partial<Omit<Appointment, 'id' | 'createdAt'>>,
    toastMsg?: string,
  ) => void;
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => void;
  deleteAppointment: (id: string) => void;

  // Blocked slots
  addBlockedSlot: (slot: Omit<BlockedSlot, 'id'>) => void;
  removeBlockedSlot: (id: string) => void;

  // Catalog CRUD
  addSpecialtyGroup: (areaId: ServiceAreaId, title: string, subtitle: string) => void;
  updateSpecialtyGroup: (
    areaId: ServiceAreaId,
    groupId: string,
    patch: { title?: string; subtitle?: string },
  ) => void;
  deleteSpecialtyGroup: (areaId: ServiceAreaId, groupId: string) => void;
  moveSpecialtyGroup: (areaId: ServiceAreaId, groupId: string, direction: 'up' | 'down') => void;

  addService: (
    areaId: ServiceAreaId,
    groupId: string,
    service: Omit<ServiceItem, 'id' | 'areaId'>,
  ) => void;
  updateService: (
    areaId: ServiceAreaId,
    groupId: string,
    serviceId: string,
    patch: Partial<Omit<ServiceItem, 'id' | 'areaId'>>,
    targetGroupId?: string,
  ) => void;
  deleteService: (areaId: ServiceAreaId, groupId: string, serviceId: string) => void;
  moveService: (
    areaId: ServiceAreaId,
    groupId: string,
    serviceId: string,
    direction: 'up' | 'down',
  ) => void;

  // Packages CRUD
  addPackage: (pkg: Omit<PackageHighlight, 'id'>) => void;
  updatePackage: (id: string, patch: Partial<Omit<PackageHighlight, 'id'>>) => void;
  deletePackage: (id: string) => void;

  // Portfolio CRUD
  addPortfolioItem: (item: Omit<PortfolioItem, 'id' | 'categoryLabel'>) => void;
  updatePortfolioItem: (
    id: string,
    patch: Partial<Omit<PortfolioItem, 'id' | 'categoryLabel'>>,
  ) => void;
  deletePortfolioItem: (id: string) => void;

  // Web sections
  updateHeroSection: (patch: Partial<HeroSectionContent>) => void;
  updateMarqueeItems: (items: string[]) => void;
  updateBentoSection: (patch: Partial<BentoSectionContent>) => void;
  updateFooterCtaSection: (patch: Partial<FooterCtaContent>) => void;

  // Testimonials CRUD
  addTestimonial: (item: Omit<TestimonialItem, 'id'>) => void;
  updateTestimonial: (id: string, patch: Partial<Omit<TestimonialItem, 'id'>>) => void;
  deleteTestimonial: (id: string) => void;

  // Business Settings
  updateSettings: (patch: Partial<BusinessSettings>) => void;

  // Reset
  resetDemoData: () => void;
}

const SalonStoreContext = createContext<SalonStoreContextValue | null>(null);

export function SalonStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SalonState>(() => readInitialState());
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => readInitialAuth());
  const [toasts, setToasts] = useState<AdminToast[]>([]);

  const notify = useCallback((message: string, tone: 'sage' | 'peach' = 'sage') => {
    const id = generateId('toast');
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const commitState = useCallback((updater: (prev: SalonState) => SalonState) => {
    setState((prev) => {
      const next = updater(prev);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors gracefully
      }
      return next;
    });
  }, []);

  // Cross-tab real-time sync between /admin and public landing page /
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && event.newValue) {
        setState(readInitialState());
      } else if (event.key === AUTH_STORAGE_KEY) {
        setIsAuthenticated(event.newValue === 'authenticated');
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const login = useCallback((email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (
      normalizedEmail === ADMIN_DEMO_CREDENTIALS.email &&
      password.trim() === ADMIN_DEMO_CREDENTIALS.password
    ) {
      setIsAuthenticated(true);
      try {
        window.localStorage.setItem(AUTH_STORAGE_KEY, 'authenticated');
      } catch {
        // ignore
      }
      return { ok: true };
    }
    return {
      ok: false,
      error: 'Correo o contraseña incorrectos. Verifica las credenciales de acceso.',
    };
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    try {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  // --- Appointments ---
  const addAppointment = useCallback(
    (data: Omit<Appointment, 'id' | 'code' | 'createdAt'>, options?: { silent?: boolean }) => {
      const num = Math.floor(2050 + Math.random() * 8900);
      const created: Appointment = {
        ...data,
        id: generateId('apt'),
        code: `#AE-${num}`,
        createdAt: new Date().toISOString(),
      };
      commitState((prev) => ({
        ...prev,
        appointments: [created, ...prev.appointments],
      }));
      if (!options?.silent) {
        notify(`Cita agendada para ${created.clientName} (${created.time})`);
      }
      return created;
    },
    [commitState, notify],
  );

  const updateAppointment = useCallback(
    (
      id: string,
      patch: Partial<Omit<Appointment, 'id' | 'createdAt'>>,
      toastMsg = 'Cita actualizada correctamente',
    ) => {
      commitState((prev) => ({
        ...prev,
        appointments: prev.appointments.map((apt) => (apt.id === id ? { ...apt, ...patch } : apt)),
      }));
      notify(toastMsg);
    },
    [commitState, notify],
  );

  const updateAppointmentStatus = useCallback(
    (id: string, status: AppointmentStatus) => {
      const labelMap: Record<AppointmentStatus, string> = {
        confirmada: 'Cita confirmada',
        pendiente: 'Cita marcada como pendiente',
        completada: 'Cita marcada como completada',
        cancelada: 'Cita cancelada',
      };
      updateAppointment(id, { status }, labelMap[status]);
    },
    [updateAppointment],
  );

  const deleteAppointment = useCallback(
    (id: string) => {
      commitState((prev) => ({
        ...prev,
        appointments: prev.appointments.filter((apt) => apt.id !== id),
      }));
      notify('Cita eliminada del registro');
    },
    [commitState, notify],
  );

  // --- Blocked slots ---
  const addBlockedSlot = useCallback(
    (slot: Omit<BlockedSlot, 'id'>) => {
      commitState((prev) => ({
        ...prev,
        blockedSlots: [{ ...slot, id: generateId('blk') }, ...prev.blockedSlots],
      }));
      notify(
        slot.time === 'ALL_DAY'
          ? `Día completo bloqueado (${slot.dateISO})`
          : `Horario ${slot.time} bloqueado (${slot.dateISO})`,
      );
    },
    [commitState, notify],
  );

  const removeBlockedSlot = useCallback(
    (id: string) => {
      commitState((prev) => ({
        ...prev,
        blockedSlots: prev.blockedSlots.filter((b) => b.id !== id),
      }));
      notify('Bloqueo de horario eliminado');
    },
    [commitState, notify],
  );

  // --- Catalog CRUD ---
  const withUpdatedCount = (areas: SalonState['serviceAreas'], areaId: ServiceAreaId) =>
    areas.map((area) => {
      if (area.id !== areaId) return area;
      const activeTotal = area.groups.reduce(
        (sum, g) => sum + g.services.filter((s) => s.active).length,
        0,
      );
      return { ...area, countLabel: recountAreaLabel(area.id, activeTotal) };
    });

  const addSpecialtyGroup = useCallback(
    (areaId: ServiceAreaId, title: string, subtitle: string) => {
      commitState((prev) => ({
        ...prev,
        serviceAreas: prev.serviceAreas.map((area) =>
          area.id === areaId
            ? {
                ...area,
                groups: [
                  ...area.groups,
                  {
                    id: generateId(`${areaId}-grp`),
                    title: title.trim(),
                    subtitle: subtitle.trim(),
                    services: [],
                  },
                ],
              }
            : area,
        ),
      }));
      notify(`Sub-categoría "${title.trim()}" creada`);
    },
    [commitState, notify],
  );

  const updateSpecialtyGroup = useCallback(
    (areaId: ServiceAreaId, groupId: string, patch: { title?: string; subtitle?: string }) => {
      commitState((prev) => ({
        ...prev,
        serviceAreas: prev.serviceAreas.map((area) =>
          area.id === areaId
            ? {
                ...area,
                groups: area.groups.map((g) => (g.id === groupId ? { ...g, ...patch } : g)),
              }
            : area,
        ),
      }));
      notify('Sub-categoría actualizada');
    },
    [commitState, notify],
  );

  const deleteSpecialtyGroup = useCallback(
    (areaId: ServiceAreaId, groupId: string) => {
      commitState((prev) => {
        const nextAreas = prev.serviceAreas.map((area) =>
          area.id === areaId
            ? { ...area, groups: area.groups.filter((g) => g.id !== groupId) }
            : area,
        );
        return { ...prev, serviceAreas: withUpdatedCount(nextAreas, areaId) };
      });
      notify('Sub-categoría eliminada');
    },
    [commitState, notify],
  );

  const moveSpecialtyGroup = useCallback(
    (areaId: ServiceAreaId, groupId: string, direction: 'up' | 'down') => {
      commitState((prev) => ({
        ...prev,
        serviceAreas: prev.serviceAreas.map((area) => {
          if (area.id !== areaId) return area;
          const idx = area.groups.findIndex((g) => g.id === groupId);
          if (idx === -1) return area;
          const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
          if (targetIdx < 0 || targetIdx >= area.groups.length) return area;
          const next = [...area.groups];
          [next[idx], next[targetIdx]] = [next[targetIdx], next[idx]];
          return { ...area, groups: next };
        }),
      }));
      notify('Orden de sub-categorías actualizado');
    },
    [commitState, notify],
  );

  const addService = useCallback(
    (areaId: ServiceAreaId, groupId: string, service: Omit<ServiceItem, 'id' | 'areaId'>) => {
      commitState((prev) => {
        const nextAreas = prev.serviceAreas.map((area) => {
          if (area.id !== areaId) return area;
          return {
            ...area,
            groups: area.groups.map((g) =>
              g.id === groupId
                ? {
                    ...g,
                    services: [
                      ...g.services,
                      { ...service, id: generateId(areaId), areaId },
                    ],
                  }
                : g,
            ),
          };
        });
        return { ...prev, serviceAreas: withUpdatedCount(nextAreas, areaId) };
      });
      notify(`Servicio "${service.name}" añadido al catálogo`);
    },
    [commitState, notify],
  );

  const updateService = useCallback(
    (
      areaId: ServiceAreaId,
      groupId: string,
      serviceId: string,
      patch: Partial<Omit<ServiceItem, 'id' | 'areaId'>>,
      targetGroupId?: string,
    ) => {
      commitState((prev) => {
        const nextAreas = prev.serviceAreas.map((area) => {
          if (area.id !== areaId) return area;
          if (targetGroupId && targetGroupId !== groupId) {
            let moved: ServiceItem | null = null;
            const removedGroups = area.groups.map((g) => {
              if (g.id !== groupId) return g;
              const found = g.services.find((s) => s.id === serviceId);
              if (found) moved = { ...found, ...patch };
              return { ...g, services: g.services.filter((s) => s.id !== serviceId) };
            });
            return {
              ...area,
              groups: removedGroups.map((g) =>
                g.id === targetGroupId && moved
                  ? { ...g, services: [...g.services, moved] }
                  : g,
              ),
            };
          }
          return {
            ...area,
            groups: area.groups.map((g) =>
              g.id === groupId
                ? {
                    ...g,
                    services: g.services.map((s) =>
                      s.id === serviceId ? { ...s, ...patch } : s,
                    ),
                  }
                : g,
            ),
          };
        });
        return { ...prev, serviceAreas: withUpdatedCount(nextAreas, areaId) };
      });
      notify('Cambios del servicio guardados en vivo');
    },
    [commitState, notify],
  );

  const deleteService = useCallback(
    (areaId: ServiceAreaId, groupId: string, serviceId: string) => {
      commitState((prev) => {
        const nextAreas = prev.serviceAreas.map((area) =>
          area.id === areaId
            ? {
                ...area,
                groups: area.groups.map((g) =>
                  g.id === groupId
                    ? { ...g, services: g.services.filter((s) => s.id !== serviceId) }
                    : g,
                ),
              }
            : area,
        );
        return { ...prev, serviceAreas: withUpdatedCount(nextAreas, areaId) };
      });
      notify('Servicio eliminado del catálogo');
    },
    [commitState, notify],
  );

  const moveService = useCallback(
    (
      areaId: ServiceAreaId,
      groupId: string,
      serviceId: string,
      direction: 'up' | 'down',
    ) => {
      commitState((prev) => ({
        ...prev,
        serviceAreas: prev.serviceAreas.map((area) => {
          if (area.id !== areaId) return area;
          return {
            ...area,
            groups: area.groups.map((g) => {
              if (g.id !== groupId) return g;
              const idx = g.services.findIndex((s) => s.id === serviceId);
              if (idx === -1) return g;
              const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
              if (targetIdx < 0 || targetIdx >= g.services.length) return g;
              const next = [...g.services];
              [next[idx], next[targetIdx]] = [next[targetIdx], next[idx]];
              return { ...g, services: next };
            }),
          };
        }),
      }));
      notify('Orden de servicios actualizado');
    },
    [commitState, notify],
  );

  // --- Packages ---
  const addPackage = useCallback(
    (pkg: Omit<PackageHighlight, 'id'>) => {
      commitState((prev) => ({
        ...prev,
        packages: [...prev.packages, { ...pkg, id: generateId('pkg') }],
      }));
      notify(`Paquete "${pkg.name}" creado`);
    },
    [commitState, notify],
  );

  const updatePackage = useCallback(
    (id: string, patch: Partial<Omit<PackageHighlight, 'id'>>) => {
      commitState((prev) => ({
        ...prev,
        packages: prev.packages.map((p) => (p.id === id ? { ...p, ...patch } : p)),
      }));
      notify('Paquete actualizado en la web');
    },
    [commitState, notify],
  );

  const deletePackage = useCallback(
    (id: string) => {
      commitState((prev) => ({
        ...prev,
        packages: prev.packages.filter((p) => p.id !== id),
      }));
      notify('Paquete eliminado');
    },
    [commitState, notify],
  );

  // --- Portfolio ---
  const addPortfolioItem = useCallback(
    (item: Omit<PortfolioItem, 'id' | 'categoryLabel'>) => {
      commitState((prev) => ({
        ...prev,
        portfolio: [
          {
            ...item,
            id: generateId('look'),
            categoryLabel: AREA_LABELS[item.areaId],
          },
          ...prev.portfolio,
        ],
      }));
      notify(`Foto "${item.title}" publicada en la galería`);
    },
    [commitState, notify],
  );

  const updatePortfolioItem = useCallback(
    (id: string, patch: Partial<Omit<PortfolioItem, 'id' | 'categoryLabel'>>) => {
      commitState((prev) => ({
        ...prev,
        portfolio: prev.portfolio.map((item) => {
          if (item.id !== id) return item;
          const nextArea = patch.areaId ?? item.areaId;
          return {
            ...item,
            ...patch,
            categoryLabel: AREA_LABELS[nextArea],
          };
        }),
      }));
      notify('Galería actualizada');
    },
    [commitState, notify],
  );

  const deletePortfolioItem = useCallback(
    (id: string) => {
      commitState((prev) => ({
        ...prev,
        portfolio: prev.portfolio.filter((item) => item.id !== id),
      }));
      notify('Foto eliminada de la galería');
    },
    [commitState, notify],
  );

  // --- Web Sections ---
  const updateHeroSection = useCallback(
    (patch: Partial<HeroSectionContent>) => {
      commitState((prev) => ({
        ...prev,
        sections: { ...prev.sections, hero: { ...prev.sections.hero, ...patch } },
      }));
      notify('Sección Hero guardada y actualizada');
    },
    [commitState, notify],
  );

  const updateMarqueeItems = useCallback(
    (items: string[]) => {
      const cleaned = items.map((s) => s.trim()).filter(Boolean);
      commitState((prev) => ({
        ...prev,
        sections: { ...prev.sections, marquee: cleaned.length > 0 ? cleaned : prev.sections.marquee },
      }));
      notify('Frases del Marquee actualizadas');
    },
    [commitState, notify],
  );

  const updateBentoSection = useCallback(
    (patch: Partial<BentoSectionContent>) => {
      commitState((prev) => ({
        ...prev,
        sections: { ...prev.sections, bento: { ...prev.sections.bento, ...patch } },
      }));
      notify('Sección Experiencia del Salón guardada');
    },
    [commitState, notify],
  );

  const updateFooterCtaSection = useCallback(
    (patch: Partial<FooterCtaContent>) => {
      commitState((prev) => ({
        ...prev,
        sections: { ...prev.sections, footerCta: { ...prev.sections.footerCta, ...patch } },
      }));
      notify('Banner CTA final actualizado');
    },
    [commitState, notify],
  );

  // --- Testimonials ---
  const addTestimonial = useCallback(
    (item: Omit<TestimonialItem, 'id'>) => {
      commitState((prev) => ({
        ...prev,
        testimonials: [{ ...item, id: generateId('test') }, ...prev.testimonials],
      }));
      notify(`Testimonio de ${item.clientName} creado`);
    },
    [commitState, notify],
  );

  const updateTestimonial = useCallback(
    (id: string, patch: Partial<Omit<TestimonialItem, 'id'>>) => {
      commitState((prev) => ({
        ...prev,
        testimonials: prev.testimonials.map((t) => (t.id === id ? { ...t, ...patch } : t)),
      }));
      notify('Testimonio actualizado');
    },
    [commitState, notify],
  );

  const deleteTestimonial = useCallback(
    (id: string) => {
      commitState((prev) => ({
        ...prev,
        testimonials: prev.testimonials.filter((t) => t.id !== id),
      }));
      notify('Testimonio eliminado');
    },
    [commitState, notify],
  );

  // --- Settings ---
  const updateSettings = useCallback(
    (patch: Partial<BusinessSettings>) => {
      commitState((prev) => ({
        ...prev,
        settings: { ...prev.settings, ...patch },
      }));
      notify('Configuración y horarios guardados en toda la web');
    },
    [commitState, notify],
  );

  const resetDemoData = useCallback(() => {
    const fresh = createInitialSalonState();
    setState(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // ignore
    }
    notify('Datos restaurados a la configuración inicial');
  }, [notify]);

  const value = useMemo<SalonStoreContextValue>(
    () => ({
      state,
      isAuthenticated,
      login,
      logout,
      notify,
      addAppointment,
      updateAppointment,
      updateAppointmentStatus,
      deleteAppointment,
      addBlockedSlot,
      removeBlockedSlot,
      addSpecialtyGroup,
      updateSpecialtyGroup,
      deleteSpecialtyGroup,
      moveSpecialtyGroup,
      addService,
      updateService,
      deleteService,
      moveService,
      addPackage,
      updatePackage,
      deletePackage,
      addPortfolioItem,
      updatePortfolioItem,
      deletePortfolioItem,
      updateHeroSection,
      updateMarqueeItems,
      updateBentoSection,
      updateFooterCtaSection,
      addTestimonial,
      updateTestimonial,
      deleteTestimonial,
      updateSettings,
      resetDemoData,
    }),
    [
      state,
      isAuthenticated,
      login,
      logout,
      notify,
      addAppointment,
      updateAppointment,
      updateAppointmentStatus,
      deleteAppointment,
      addBlockedSlot,
      removeBlockedSlot,
      addSpecialtyGroup,
      updateSpecialtyGroup,
      deleteSpecialtyGroup,
      moveSpecialtyGroup,
      addService,
      updateService,
      deleteService,
      moveService,
      addPackage,
      updatePackage,
      deletePackage,
      addPortfolioItem,
      updatePortfolioItem,
      deletePortfolioItem,
      updateHeroSection,
      updateMarqueeItems,
      updateBentoSection,
      updateFooterCtaSection,
      addTestimonial,
      updateTestimonial,
      deleteTestimonial,
      updateSettings,
      resetDemoData,
    ],
  );

  return (
    <SalonStoreContext.Provider value={value}>
      {children}

      {/* Floating Sage Green Toast Notifications (#7B9568) */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed right-4 bottom-4 z-[90] flex max-w-sm flex-col gap-2 sm:right-6 sm:bottom-6"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className={`pointer-events-auto flex items-center gap-3 rounded-2xl border px-4 py-3 text-[13px] font-medium text-white shadow-[0_16px_38px_-14px_rgba(38,38,38,0.45)] backdrop-blur-md ${
                toast.tone === 'peach'
                  ? 'border-[#E89B85] bg-[#F3B09D]'
                  : 'border-[#688057] bg-[#7B9568]'
              }`}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-white" strokeWidth={2.1} />
              <span className="leading-snug">{toast.message}</span>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Cerrar notificación"
                className="ml-auto cursor-pointer rounded-full p-1 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </SalonStoreContext.Provider>
  );
}

export function useSalonStore(): SalonStoreContextValue {
  const ctx = useContext(SalonStoreContext);
  if (!ctx) {
    throw new Error('useSalonStore must be used inside <SalonStoreProvider>');
  }
  return ctx;
}
