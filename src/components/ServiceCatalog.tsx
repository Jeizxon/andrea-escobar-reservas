import { ArrowUpRight, Clock, Layers, Sparkles } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import {
  PACKAGE_HIGHLIGHTS,
  SERVICE_AREAS,
  type BookingContext,
  type ServiceAreaId,
  type ServiceItem,
} from '@/data/salonData';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

interface ServiceCatalogProps {
  onBook: (context: BookingContext) => void;
}

export default function ServiceCatalog({ onBook }: ServiceCatalogProps) {
  const [activeAreaId, setActiveAreaId] = useState<ServiceAreaId>('unas');
  const prefersReducedMotion = useReducedMotion();

  const activeArea =
    SERVICE_AREAS.find((area) => area.id === activeAreaId) ?? SERVICE_AREAS[0];

  const handleServiceBook = (service: ServiceItem) => {
    onBook({
      mode: 'single',
      areaId: service.areaId,
      serviceName: service.name,
      priceRange: service.priceRange,
      duration: service.duration,
    });
  };

  return (
    <section
      id="servicios"
      className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* Editorial Section Header */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
        whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, ease: EASE_OUT }}
        className="mx-auto max-w-2xl text-center"
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F3B1A0]/50 bg-[#FFF1EC] px-3.5 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F3B1A0]" />
          <span className="text-[11px] font-semibold tracking-[0.18em] text-[#B4695C] uppercase">
            Catálogo Integral
          </span>
        </div>

        <h2 className="font-serif text-[36px] leading-[1.12] font-medium tracking-[-0.01em] text-[#262626] sm:text-[48px] lg:text-[54px]">
          Belleza cuidada en{' '}
          <span className="italic font-normal text-[#C97F72]">cada especialidad</span>
        </h2>

        <p className="mt-4 text-[15px] leading-[1.7] text-[#66635E] sm:text-[16px]">
          Cubrimos todos los procedimientos de uñas, cabello, depilación y maquillaje bajo un mismo
          techo, con especialistas dedicadas en cada área y diagnóstico previo incluido.
        </p>
      </motion.div>

      {/* Interactive Animated Tabs Bar */}
      <div className="mt-10 flex justify-center sm:mt-12">
        <div
          role="tablist"
          aria-label="Áreas de servicios"
          className="no-scrollbar flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-[#EAE4DC] bg-white p-1.5 shadow-[0_8px_30px_-16px_rgba(38,38,38,0.08)] sm:gap-1"
        >
          {SERVICE_AREAS.map((area) => {
            const isActive = area.id === activeAreaId;
            return (
              <button
                key={area.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveAreaId(area.id)}
                className={`relative shrink-0 cursor-pointer rounded-full px-3.5 py-2.5 text-[12.5px] font-medium tracking-[0.01em] transition-colors duration-200 sm:px-7 sm:py-3 sm:text-[14px] ${
                  isActive ? 'text-white' : 'text-[#66635E] hover:text-[#262626]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeServiceTabIndicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#C97F72] shadow-[0_6px_18px_-8px_rgba(201,127,114,0.85)]"
                  />
                )}
                <span className="relative z-10">{area.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Area Intro Bar */}
      <div className="mt-10 flex flex-col justify-between gap-2 border-b border-[#EAE4DC] pb-5 sm:mt-12 sm:flex-row sm:items-end">
        <div>
          <p className="font-serif text-[26px] font-medium text-[#262626] sm:text-[30px]">
            {activeArea.label}
          </p>
          <p className="mt-1 text-[14px] text-[#66635E]">{activeArea.tagline}</p>
        </div>
        <span className="inline-flex w-fit items-center rounded-full border border-[#EAE4DC] bg-white px-3.5 py-1 text-[12px] font-medium text-[#66635E]">
          {activeArea.countLabel}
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
          className="mt-8 space-y-10 sm:mt-10 sm:space-y-12"
        >
          {activeArea.groups.map((group) => (
            <div key={group.title}>
              <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-serif text-[22px] font-medium text-[#262626] sm:text-[24px]">
                  {group.title}
                </h3>
                <p className="text-[13px] text-[#66635E]">{group.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
                {group.services.map((service) => (
                  <article
                    key={service.id}
                    className="group flex flex-col justify-between rounded-[20px] border border-[#EAE4DC] bg-white p-6 shadow-[0_10px_30px_-22px_rgba(38,38,38,0.1)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F3B1A0]/80 hover:shadow-[0_18px_40px_-24px_rgba(122,68,59,0.18)]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="font-serif text-[22px] leading-[1.2] font-medium text-[#262626] transition-colors group-hover:text-[#C97F72]">
                          {service.name}
                        </h4>
                        {service.badge && (
                          <span className="shrink-0 rounded-full bg-[#FFF1EC] px-2.5 py-1 text-[10px] font-semibold tracking-[0.1em] text-[#B4695C] uppercase">
                            {service.badge}
                          </span>
                        )}
                      </div>

                      <p className="mt-3 text-[13.5px] leading-[1.65] text-[#66635E]">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#EAE4DC]/80 pt-4">
                      <div className="flex items-center justify-between text-[13px]">
                        <span className="inline-flex items-center gap-1.5 text-[#66635E]">
                          <Clock className="h-3.5 w-3.5 text-[#F3B1A0]" strokeWidth={1.8} />
                          {service.duration}
                        </span>
                        <span className="font-semibold tracking-[-0.01em] text-[#262626]">
                          {service.priceRange}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleServiceBook(service)}
                        className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#F3B1A0]/70 bg-[#FFF1EC]/85 px-4 py-2.5 text-[13px] font-medium text-[#9E5649] transition-all duration-200 hover:border-[#C97F72] hover:bg-[#C97F72] hover:text-white active:scale-[0.98]"
                      >
                        <span>Reservar cita</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.9} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Featured Card: Paquetes y Asesoría Personalizada */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
        whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, ease: EASE_OUT }}
        className="relative mt-14 overflow-hidden rounded-[24px] border border-[#F0DCD6] bg-gradient-to-br from-[#FFF1EC] via-[#FFFFFF] to-[#FBF1EF] p-6 shadow-[0_18px_48px_-32px_rgba(122,68,59,0.2)] sm:mt-16 sm:p-9 lg:p-11"
      >
        <div
          className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#F3B1A0]/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#C97F72]/12 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F3B1A0]/50 bg-white/85 px-3.5 py-1.5 backdrop-blur-sm">
              <Layers className="h-3.5 w-3.5 text-[#C97F72]" strokeWidth={1.8} />
              <span className="text-[11px] font-semibold tracking-[0.16em] text-[#B4695C] uppercase">
                Paquetes y Asesoría Personalizada
              </span>
            </div>

            <h3 className="mt-4 font-serif text-[30px] leading-[1.15] font-medium text-[#262626] sm:text-[38px]">
              Combina varias áreas en{' '}
              <span className="italic font-normal text-[#C97F72]">una sola visita</span>
            </h3>

            <p className="mt-3 max-w-xl text-[14.5px] leading-[1.7] text-[#66635E] sm:text-[15px]">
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
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#C97F72] px-6 py-3 text-[13.5px] font-medium text-white shadow-[0_12px_26px_-12px_rgba(201,127,114,0.85)] transition-all duration-200 hover:bg-[#B4695C] active:scale-[0.98]"
              >
                <Sparkles className="h-4 w-4" strokeWidth={1.8} />
                <span>Diseñar mi paquete</span>
              </button>

              <span className="text-[12.5px] text-[#66635E]">
                Incluye diagnóstico integral sin costo adicional
              </span>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-5">
            {PACKAGE_HIGHLIGHTS.map((pkg) => (
              <div
                key={pkg.name}
                className="flex items-start gap-3.5 rounded-[16px] border border-[#EAE4DC]/90 bg-white/85 p-4 backdrop-blur-sm transition-colors hover:border-[#F3B1A0]/80"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#F3B1A0]" />
                <div>
                  <p className="font-serif text-[19px] leading-snug font-medium text-[#262626]">
                    {pkg.name}
                  </p>
                  <p className="mt-0.5 text-[13px] text-[#66635E]">{pkg.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
