import { ArrowUpRight, Clock, Layers, Sparkles } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useMemo, useRef, useState } from 'react';
import { useSalonStore } from '@/context/SalonStoreContext';
import type { BookingContext, ServiceAreaId, ServiceItem } from '@/types/salon';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'] as const;
const toRoman = (index: number) => ROMAN_NUMERALS[index] ?? String(index + 1);

interface ServiceCatalogProps {
  onBook: (context: BookingContext) => void;
}

export default function ServiceCatalog({ onBook }: ServiceCatalogProps) {
  const { state } = useSalonStore();
  const [activeAreaId, setActiveAreaId] = useState<ServiceAreaId>('unas');
  const prefersReducedMotion = useReducedMotion();
  const servicesTopRef = useRef<HTMLDivElement>(null);

  const activeArea =
    state.serviceAreas.find((area) => area.id === activeAreaId) ?? state.serviceAreas[0];

  const visibleGroups = useMemo(() => {
    if (!activeArea) return [];
    return activeArea.groups
      .map((group) => ({
        ...group,
        services: group.services.filter((s) => s.active),
      }))
      .filter((group) => group.services.length > 0);
  }, [activeArea]);

  const activeCountLabel = useMemo(() => {
    if (!activeArea) return '';
    const count = visibleGroups.reduce((sum, g) => sum + g.services.length, 0);
    const noun = activeArea.id === 'unas' ? 'procedimientos' : 'especialidades';
    return `${count} ${noun}`;
  }, [activeArea, visibleGroups]);

  const visiblePackages = useMemo(
    () => state.packages.filter((pkg) => pkg.active),
    [state.packages],
  );

  const handleSelectArea = (areaId: ServiceAreaId) => {
    setActiveAreaId(areaId);

    const anchor = servicesTopRef.current;
    if (!anchor) return;

    const rect = anchor.getBoundingClientRect();
    if (rect.top < 88) {
      requestAnimationFrame(() => {
        anchor.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      });
    }
  };

  const handleServiceBook = (service: ServiceItem) => {
    onBook({
      mode: 'single',
      areaId: service.areaId,
      serviceName: service.name,
      priceRange: service.priceRange,
      duration: service.duration,
    });
  };

  if (!activeArea) return null;

  return (
    <section
      id="servicios"
      className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* Editorial Section Header (Brand Sage Green Card) */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
        whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, ease: EASE_OUT }}
        className="relative overflow-hidden rounded-[28px] border border-[#688057] bg-[#7B9568] px-6 py-10 text-center text-white shadow-[0_24px_60px_-32px_rgba(82,102,68,0.65)] sm:px-12 sm:py-14"
      >
        <div
          className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-[#F3B09D]/30 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F3B09D]" />
            <span className="text-[11px] font-semibold tracking-[0.18em] text-white/95 uppercase">
              Catálogo Integral
            </span>
          </div>

          <h2 className="font-serif text-[36px] leading-[1.12] font-normal italic tracking-[-0.01em] text-white sm:text-[48px] lg:text-[54px]">
            Belleza cuidada en{' '}
            <span className="text-[#F3B09D]">cada especialidad</span>
          </h2>

          <p className="mt-4 text-[15px] leading-[1.7] text-white/90 sm:text-[16px]">
            Cubrimos todos los procedimientos de uñas, cabello, depilación y maquillaje bajo un
            mismo techo, con especialistas dedicadas en cada área y diagnóstico previo incluido.
          </p>
        </div>
      </motion.div>

      {/* Contenedor acotado para que la barra sticky flote solo mientras se recorren los servicios */}
      <div className="relative mt-10 sm:mt-12">
        {/* Interactive Animated Sticky Tabs Bar */}
        <div className="pointer-events-none sticky top-3 z-40 flex justify-center sm:top-4">
          <div
            role="tablist"
            aria-label="Áreas de servicios"
            className="no-scrollbar pointer-events-auto flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-[#E8E5DF]/90 bg-white/90 p-1.5 shadow-md shadow-[#262626]/[0.08] backdrop-blur-md sm:gap-1"
          >
            {state.serviceAreas.map((area) => {
              const isActive = area.id === activeAreaId;
              return (
                <button
                  key={area.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => handleSelectArea(area.id)}
                  className={`relative shrink-0 cursor-pointer rounded-full px-3 py-2 text-[12px] font-semibold tracking-[0.01em] transition-colors duration-200 sm:px-7 sm:py-3 sm:text-[14px] ${
                    isActive ? 'text-white' : 'text-[#5F5C57] hover:text-[#262626]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeServiceTabIndicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#7B9568] shadow-[0_6px_18px_-8px_rgba(123,149,104,0.85)]"
                    />
                  )}
                  <span className="relative z-10">{area.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Area Intro Bar */}
        <div
          ref={servicesTopRef}
          className="mt-10 flex scroll-mt-20 items-center justify-between gap-4 border-b border-[#E8E5DF] pb-4 sm:mt-12 sm:scroll-mt-24 sm:pb-5"
        >
          <p className="font-serif text-[30px] leading-none font-normal italic text-[#262626] sm:text-[36px]">
            {activeArea.label}
          </p>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#7B9568]/25 bg-[#F2F6EE] px-4 py-1.5 text-[12px] font-semibold tracking-[0.04em] text-[#7B9568] shadow-[0_6px_18px_-12px_rgba(123,149,104,0.55)] sm:px-4.5 sm:py-2 sm:text-[13px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F3B09D]" aria-hidden="true" />
            <span>{activeCountLabel}</span>
          </span>
        </div>

        {/* Specialty Groups & Service Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeArea.id}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: prefersReducedMotion ? 0.15 : 0.28, ease: 'easeOut' }}
            className="mt-8 space-y-8 sm:mt-10 sm:space-y-10"
          >
            {visibleGroups.map((group, groupIndex) => (
              <div
                key={group.id}
                className="rounded-[24px] border border-[#7B9568]/30 bg-white/65 p-5 shadow-[0_12px_32px_-26px_rgba(123,149,104,0.22)] sm:p-7"
              >
                <div className="mb-5 flex flex-col gap-1.5 border-b border-[#7B9568]/15 pb-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-[#7B9568] px-2.5 font-serif text-[13px] font-semibold text-white">
                      {toRoman(groupIndex)}.
                    </span>
                    <h3 className="font-serif text-[23px] font-medium text-[#262626] sm:text-[26px]">
                      {group.title}
                    </h3>
                  </div>
                  <p className="text-[13px] text-[#5F5C57] sm:pl-4">{group.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {group.services.map((service, serviceIndex) => (
                    <article
                      key={service.id}
                      className="group flex flex-col justify-between rounded-[20px] border border-[#F3B09D]/55 bg-white p-6 shadow-[0_10px_30px_-22px_rgba(38,38,38,0.1)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7B9568]/65 hover:shadow-[0_18px_40px_-24px_rgba(123,149,104,0.2)]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <h4 className="font-serif text-[22px] leading-[1.2] font-medium text-[#262626] transition-colors group-hover:text-[#7B9568]">
                            <span className="mr-1.5 font-serif text-[15px] font-semibold text-[#7B9568]">
                              {toRoman(serviceIndex)}.
                            </span>
                            {service.name}
                          </h4>
                          {service.badge && (
                            <span className="shrink-0 rounded-full bg-[#FDF2EE] px-2.5 py-1 text-[10px] font-semibold tracking-[0.1em] text-[#B56854] uppercase">
                              {service.badge}
                            </span>
                          )}
                        </div>

                        <p className="mt-3 text-[13.5px] leading-[1.65] text-[#5F5C57]">
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-[#E8E5DF]/80 pt-4">
                        <div className="flex items-center justify-between text-[13px]">
                          <span className="inline-flex items-center gap-1.5 text-[#5F5C57]">
                            <Clock className="h-3.5 w-3.5 text-[#F3B09D]" strokeWidth={1.8} />
                            {service.duration}
                          </span>
                          <span className="font-semibold tracking-[-0.01em] text-[#262626]">
                            {service.priceRange}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleServiceBook(service)}
                          className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F3B09D] px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_10px_22px_-12px_rgba(243,176,157,0.9)] transition-all duration-200 hover:bg-[#E29782] active:scale-[0.98]"
                        >
                          <span>Reservar cita</span>
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.1} />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Featured Card: Paquetes y Asesoría Personalizada */}
      {visiblePackages.length > 0 && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, ease: EASE_OUT }}
          className="relative mt-14 overflow-hidden rounded-[24px] border border-[#DCE5D5] bg-gradient-to-br from-[#F2F6EE] via-[#FFFFFF] to-[#FDF2EE] p-6 shadow-[0_18px_48px_-32px_rgba(38,38,38,0.16)] sm:mt-16 sm:p-9 lg:p-11"
        >
          <div
            className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#F3B09D]/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#7B9568]/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#7B9568]/30 bg-white/85 px-3.5 py-1.5 backdrop-blur-sm">
                <Layers className="h-3.5 w-3.5 text-[#7B9568]" strokeWidth={1.8} />
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#7B9568] uppercase">
                  Paquetes y Asesoría Personalizada
                </span>
              </div>

              <h3 className="mt-4 font-serif text-[30px] leading-[1.15] font-normal italic text-[#262626] sm:text-[38px]">
                Combina varias áreas en{' '}
                <span className="text-[#7B9568]">una sola visita</span>
              </h3>

              <p className="mt-3 max-w-xl text-[14.5px] leading-[1.7] text-[#5F5C57] sm:text-[15px]">
                ¿Tienes un evento, un viaje o simplemente quieres dedicarte una mañana completa?
                Coordinamos a nuestras especialistas en paralelo para optimizar tu tiempo y diseñar un
                paquete con tarifa preferencial.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onBook({
                      mode: 'package',
                      serviceName: 'Paquete & Asesoría Personalizada',
                      duration: 'A medida',
                      priceRange: 'Cotización preferencial',
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F3B09D] px-6 py-3 text-[13.5px] font-semibold text-white shadow-[0_12px_26px_-12px_rgba(243,176,157,0.95)] transition-all duration-200 hover:bg-[#E29782] active:scale-[0.98]"
                >
                  <Sparkles className="h-4 w-4" strokeWidth={2} />
                  <span>Diseñar mi paquete</span>
                </button>

                <span className="text-[12.5px] text-[#5F5C57]">
                  Incluye diagnóstico integral sin costo adicional
                </span>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              {visiblePackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="flex items-start gap-3.5 rounded-[16px] border border-[#E8E5DF]/90 bg-white/90 p-4 backdrop-blur-sm transition-colors hover:border-[#F3B09D]/80"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#F3B09D]" />
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-serif text-[19px] leading-snug font-medium text-[#262626]">
                        {pkg.name}
                      </p>
                      {pkg.priceRange && (
                        <span className="shrink-0 text-[12px] font-semibold text-[#7B9568]">
                          {pkg.priceRange}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[13px] text-[#66635E]">{pkg.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </section>
  );
}
