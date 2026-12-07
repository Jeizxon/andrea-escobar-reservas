import {
  CalendarDays,
  ExternalLink,
  Globe,
  Image as ImageIcon,
  LayoutDashboard,
  LayoutTemplate,
  LogOut,
  Menu,
  MessageSquareQuote,
  Plus,
  Search,
  Settings,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState, type ComponentType, type ReactNode } from 'react';
import { ADMIN_DEMO_CREDENTIALS, useSalonStore } from '@/context/SalonStoreContext';
import type { AdminSectionId } from '@/types/salon';

interface NavItem {
  id: AdminSectionId;
  label: string;
  shortLabel: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'inicio', label: 'Inicio', shortLabel: 'Inicio', icon: LayoutDashboard },
  { id: 'agenda', label: 'Agenda y Citas', shortLabel: 'Agenda', icon: CalendarDays },
  { id: 'catalogo', label: 'Catálogo y Precios', shortLabel: 'Catálogo', icon: Sparkles },
  { id: 'galeria', label: 'Galería de Trabajos', shortLabel: 'Galería', icon: ImageIcon },
  { id: 'secciones', label: 'Secciones Web', shortLabel: 'Web', icon: LayoutTemplate },
  { id: 'testimonios', label: 'Testimonios', shortLabel: 'Reseñas', icon: MessageSquareQuote },
  { id: 'configuracion', label: 'Configuración y Horarios', shortLabel: 'Ajustes', icon: Settings },
];

interface AdminLayoutProps {
  activeSection: AdminSectionId;
  onSelectSection: (section: AdminSectionId) => void;
  onOpenNewAppointment: () => void;
  onLogout: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  children: ReactNode;
}

export default function AdminLayout({
  activeSection,
  onSelectSection,
  onOpenNewAppointment,
  onLogout,
  searchQuery,
  onSearchChange,
  children,
}: AdminLayoutProps) {
  const { state } = useSalonStore();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const pendingCount = useMemo(
    () => state.appointments.filter((a) => a.status === 'pendiente').length,
    [state.appointments],
  );

  const quickSearchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return null;

    const matchedAppointments = state.appointments
      .filter(
        (a) =>
          a.clientName.toLowerCase().includes(q) ||
          a.serviceName.toLowerCase().includes(q) ||
          a.code.toLowerCase().includes(q),
      )
      .slice(0, 3);

    const matchedServices = state.serviceAreas
      .flatMap((area) =>
        area.groups.flatMap((g) =>
          g.services.map((s) => ({ ...s, areaLabel: area.label })),
        ),
      )
      .filter((s) => s.name.toLowerCase().includes(q))
      .slice(0, 3);

    if (matchedAppointments.length === 0 && matchedServices.length === 0) return null;
    return { matchedAppointments, matchedServices };
  }, [searchQuery, state.appointments, state.serviceAreas]);

  const handleSelectNav = (id: AdminSectionId) => {
    onSelectSection(id);
    setMobileDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        {/* Brand Monogram + Wordmark */}
        <div className="flex items-center gap-3 px-2 pt-1 pb-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#7B9568] shadow-[0_10px_24px_-12px_rgba(123,149,104,0.85)]">
            <span className="font-serif text-[20px] font-medium tracking-[0.04em] text-white">
              AE
            </span>
          </div>
          <div className="min-w-0">
            <p className="truncate font-sans text-[12.5px] font-light tracking-[0.24em] text-[#262626] uppercase">
              {state.settings.brandName}
            </p>
            <p className="mt-0.5 truncate font-sans text-[9.5px] font-light tracking-[0.28em] text-[#7B9568] uppercase">
              {state.settings.brandTagline}
            </p>
          </div>
        </div>

        {/* Navigation Links (7 exact sections) */}
        <nav aria-label="Menú principal del administrador" className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === activeSection;
            const showBadge = item.id === 'agenda' && pendingCount > 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNav(item.id)}
                className={`group flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-2xl px-3.5 py-2.5 text-left text-[13px] transition-all duration-200 ${
                  isActive
                    ? 'bg-[#7B9568] font-semibold text-white shadow-[0_10px_22px_-14px_rgba(123,149,104,0.95)]'
                    : 'font-medium text-[#66635E] hover:bg-[#F2F6EE]/80 hover:text-[#262626]'
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? 'text-white' : 'text-[#7B9568] group-hover:text-[#7B9568]'
                    }`}
                    strokeWidth={1.9}
                  />
                  <span className="truncate">{item.label}</span>
                </span>

                {showBadge && (
                  <span
                    className={`inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                      isActive ? 'bg-[#F3B09D] text-white' : 'bg-[#F3B09D] text-white'
                    }`}
                  >
                    {pendingCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Green Card: Web de Reservas Activa */}
      <div className="mt-6 space-y-2.5">
        <div className="relative overflow-hidden rounded-[18px] bg-[#7B9568] p-4 text-white shadow-[0_14px_30px_-16px_rgba(82,102,68,0.75)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -right-10 h-24 w-24 rounded-full bg-[#F3B09D]/30 blur-2xl"
          />
          <div className="relative">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F3B09D]" />
              <span>En línea</span>
            </div>
            <p className="mt-2.5 font-serif text-[19px] leading-snug font-normal italic">
              Web de Reservas Activa
            </p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-white/85">
              Tus cambios se sincronizan al instante en la página pública.
            </p>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3.5 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[12px] font-semibold text-[#262626] transition-colors hover:bg-[#FAF9F6]"
            >
              <Globe className="h-3.5 w-3.5 text-[#7B9568]" />
              <span>Ver sitio en vivo</span>
              <ExternalLink className="h-3 w-3 text-[#66635E]" />
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#EAE4DC] bg-white/70 px-3 py-2 text-[12px] font-medium text-[#66635E] transition-colors hover:border-[#F3B09D] hover:text-[#262626]"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Cerrar sesión</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-clip bg-[#FAF9F6] text-[#262626]">
      {/* Subtle Brand Radial Corner Gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 6% 8%, rgba(123, 149, 104, 0.12) 0%, rgba(123, 149, 104, 0) 38%), radial-gradient(circle at 94% 92%, rgba(243, 176, 157, 0.15) 0%, rgba(243, 176, 157, 0) 42%)',
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-[1540px] gap-5 p-3 pb-24 sm:p-5 lg:pb-6">
        {/* Desktop Floating Rounded Sidebar */}
        <aside className="sticky top-5 hidden h-[calc(100dvh-2.5rem)] w-[272px] shrink-0 overflow-y-auto rounded-[24px] border border-[#EAE4DC] bg-white/80 shadow-[0_18px_48px_-32px_rgba(38,38,38,0.18)] backdrop-blur-md lg:block">
          {renderSidebarContent()}
        </aside>

        {/* Main Content Column */}
        <div className="flex min-w-0 flex-1 flex-col gap-5">
          {/* Sticky Glass Topbar */}
          <header className="sticky top-3 z-40 rounded-[20px] border border-[#EAE4DC] bg-white/85 px-4 py-3 shadow-[0_14px_34px_-24px_rgba(38,38,38,0.16)] backdrop-blur-md sm:top-5 sm:px-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(true)}
                  aria-label="Abrir menú lateral"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#EAE4DC] bg-white text-[#262626] lg:hidden"
                >
                  <Menu className="h-4 w-4" />
                </button>

                {/* Global Quick Search */}
                <div className="relative w-full max-w-md">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#66635E]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Buscar clientas, citas o servicios..."
                    className="w-full rounded-full border border-[#EAE4DC] bg-[#FAF9F6]/90 py-2 pr-4 pl-10 text-[13px] text-[#262626] placeholder:text-[#8A8680] transition-colors focus:border-[#7B9568] focus:bg-white focus:outline-none"
                  />

                  {/* Search Quick Jump Dropdown */}
                  {quickSearchResults && (
                    <div className="absolute top-full right-0 left-0 z-50 mt-2 rounded-2xl border border-[#EAE4DC] bg-white p-3 shadow-xl">
                      {quickSearchResults.matchedAppointments.length > 0 && (
                        <div>
                          <p className="px-2 pb-1 text-[10px] font-semibold tracking-[0.14em] text-[#7B9568] uppercase">
                            Citas
                          </p>
                          {quickSearchResults.matchedAppointments.map((apt) => (
                            <button
                              key={apt.id}
                              type="button"
                              onClick={() => {
                                handleSelectNav('agenda');
                                onSearchChange('');
                              }}
                              className="flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-left text-[12.5px] hover:bg-[#F2F6EE]"
                            >
                              <span className="font-medium text-[#262626]">
                                {apt.clientName} · {apt.serviceName}
                              </span>
                              <span className="text-[11px] text-[#66635E]">{apt.time}</span>
                            </button>
                          ))}
                        </div>
                      )}
                      {quickSearchResults.matchedServices.length > 0 && (
                        <div className="mt-2 border-t border-[#EAE4DC] pt-2">
                          <p className="px-2 pb-1 text-[10px] font-semibold tracking-[0.14em] text-[#7B9568] uppercase">
                            Servicios del Catálogo
                          </p>
                          {quickSearchResults.matchedServices.map((srv) => (
                            <button
                              key={srv.id}
                              type="button"
                              onClick={() => {
                                handleSelectNav('catalogo');
                                onSearchChange('');
                              }}
                              className="flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-left text-[12.5px] hover:bg-[#F2F6EE]"
                            >
                              <span className="font-medium text-[#262626]">{srv.name}</span>
                              <span className="text-[11px] font-semibold text-[#7B9568]">
                                {srv.priceRange}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Actions: + Agendar Cita + Profile */}
              <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={onOpenNewAppointment}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F3B09D] px-4 py-2.5 text-[12.5px] font-bold text-white shadow-[0_10px_22px_-12px_rgba(243,176,157,0.95)] transition-all hover:bg-[#E89B85] active:scale-[0.98] sm:px-5 sm:text-[13px]"
                >
                  <Plus className="h-4 w-4" strokeWidth={2.4} />
                  <span className="hidden sm:inline">Agendar Cita</span>
                  <span className="sm:hidden">Cita</span>
                </button>

                <div className="hidden items-center gap-2.5 rounded-full border border-[#EAE4DC] bg-[#FAF9F6] py-1 pr-3.5 pl-1.5 md:flex">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#7B9568] font-serif text-[14px] font-semibold text-white">
                    AE
                  </div>
                  <div className="leading-tight">
                    <p className="text-[12px] font-semibold text-[#262626]">
                      {ADMIN_DEMO_CREDENTIALS.adminName}
                    </p>
                    <p className="text-[10px] text-[#66635E]">{ADMIN_DEMO_CREDENTIALS.roleLabel}</p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Active Section Workspace */}
          <main className="min-w-0 flex-1">{children}</main>
        </div>
      </div>

      {/* Mobile Slide-Over Drawer (top stacking context above bottom bar) */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-[75] lg:hidden" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileDrawerOpen(false)}
              className="fixed inset-0 bg-[#262626]/40 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              className="relative z-10 flex h-full w-[288px] max-w-[85vw] flex-col overflow-y-auto border-r border-[#EAE4DC] bg-[#FAF9F6] pb-6 shadow-2xl"
            >
              <div className="flex justify-end px-4 pt-3">
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  aria-label="Cerrar menú"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white text-[#66635E]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1">{renderSidebarContent()}</div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Navegación rápida móvil"
        className="fixed right-0 bottom-0 left-0 z-50 border-t border-[#EAE4DC] bg-white/95 px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom,0px))] backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
          {NAV_ITEMS.slice(0, 4).map((item) => {
            const Icon = item.icon;
            const isActive = item.id === activeSection;
            const showBadge = item.id === 'agenda' && pendingCount > 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNav(item.id)}
                className={`relative flex cursor-pointer flex-col items-center justify-center rounded-xl py-1.5 text-[10.5px] font-medium transition-colors ${
                  isActive ? 'text-[#7B9568]' : 'text-[#66635E]'
                }`}
              >
                <div className="relative">
                  <Icon className="h-4.5 w-4.5" strokeWidth={isActive ? 2.2 : 1.8} />
                  {showBadge && (
                    <span className="absolute -top-1.5 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#F3B09D] px-1 text-[9px] font-bold text-white">
                      {pendingCount}
                    </span>
                  )}
                </div>
                <span className="mt-0.5">{item.shortLabel}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            className={`flex cursor-pointer flex-col items-center justify-center rounded-xl py-1.5 text-[10.5px] font-medium ${
              ['secciones', 'testimonios', 'configuracion'].includes(activeSection)
                ? 'text-[#7B9568]'
                : 'text-[#66635E]'
            }`}
          >
            <Menu className="h-4.5 w-4.5" strokeWidth={1.9} />
            <span className="mt-0.5">Más</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
