import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import {
  PORTFOLIO_ITEMS,
  type BookingContext,
  type PortfolioItem,
  type ServiceAreaId,
} from '@/data/salonData';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

type FilterCategory = 'todos' | ServiceAreaId;

const FILTER_OPTIONS: { id: FilterCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'unas', label: 'Uñas' },
  { id: 'cabello', label: 'Cabello' },
  { id: 'depilacion', label: 'Depilación' },
  { id: 'maquillaje', label: 'Maquillaje' },
];

interface PortfolioGalleryProps {
  onSelectLook: (context: BookingContext) => void;
}

export default function PortfolioGallery({ onSelectLook }: PortfolioGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('todos');
  const prefersReducedMotion = useReducedMotion();

  const filteredItems =
    activeFilter === 'todos'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.areaId === activeFilter);

  // Interleave portrait and square items when viewing "Todos" to create an authentic editorial masonry rhythm
  const orderedItems: PortfolioItem[] =
    activeFilter === 'todos'
      ? [
          PORTFOLIO_ITEMS[0], // portrait nails
          PORTFOLIO_ITEMS[5], // square hair updo
          PORTFOLIO_ITEMS[1], // portrait balayage
          PORTFOLIO_ITEMS[4], // square micro french
          PORTFOLIO_ITEMS[2], // portrait brows
          PORTFOLIO_ITEMS[7], // square editorial lashes
          PORTFOLIO_ITEMS[3], // portrait bridal makeup
          PORTFOLIO_ITEMS[6], // square waxing spa
        ]
      : filteredItems;

  const handleBookLook = (item: PortfolioItem) => {
    onSelectLook({
      mode: 'single',
      areaId: item.areaId,
      serviceName: `${item.serviceName} (${item.title})`,
      duration: item.duration,
      priceRange: item.priceRange,
      lookImage: item.image,
    });
  };

  return (
    <section
      id="portafolio"
      className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* Header + Filter Controls */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
        whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, ease: EASE_OUT }}
        className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end"
      >
        <div className="max-w-xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F3B1A0]/50 bg-[#FFF1EC] px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F3B1A0]" />
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#B4695C] uppercase">
              Portafolio Real
            </span>
          </div>

          <h2 className="font-serif text-[36px] leading-[1.12] font-medium tracking-[-0.01em] text-[#262626] sm:text-[46px] lg:text-[52px]">
            Inspiración creada en{' '}
            <span className="italic font-normal text-[#C97F72]">nuestro salón</span>
          </h2>

          <p className="mt-3 text-[14.5px] leading-[1.7] text-[#66635E] sm:text-[15.5px]">
            Explora resultados reales por especialidad. Selecciona cualquier look para agendar el
            procedimiento exacto con nuestro equipo.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filtrar portafolio por categoría"
          className="flex max-w-full flex-wrap items-center gap-1.5 sm:gap-2 lg:shrink-0"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = option.id === activeFilter;
            return (
              <button
                key={option.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveFilter(option.id)}
                className={`relative shrink-0 cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-200 sm:px-5 ${
                  isActive
                    ? 'text-white'
                    : 'border border-[#EAE4DC] bg-white text-[#66635E] hover:border-[#F3B1A0] hover:text-[#262626]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolioFilterPill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#C97F72] shadow-[0_6px_16px_-8px_rgba(201,127,114,0.85)]"
                  />
                )}
                <span className="relative z-10">{option.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Masonry Grid */}
      <motion.div
        layout
        className="mt-10 columns-1 gap-5 space-y-5 sm:mt-12 sm:columns-2 lg:columns-4"
      >
        <AnimatePresence mode="popLayout">
          {orderedItems.map((item) => (
            <motion.article
              key={item.id}
              layout
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: prefersReducedMotion ? 0.15 : 0.3, ease: 'easeOut' }}
              className="group relative break-inside-avoid overflow-hidden rounded-[22px] border border-[#EAE4DC] bg-[#EFEAE2]"
            >
              <div
                className={`w-full overflow-hidden ${
                  item.aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-square'
                }`}
              >
                <img
                  src={item.image}
                  alt={`${item.title} — ${item.serviceName}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Subtle resting category badge */}
              <div className="pointer-events-none absolute top-3.5 left-3.5 rounded-full border border-white/50 bg-white/75 px-3 py-1 backdrop-blur-md transition-opacity duration-300 lg:group-hover:opacity-0">
                <span className="text-[11px] font-medium tracking-[0.06em] text-[#262626]">
                  {item.categoryLabel}
                </span>
              </div>

              {/* Hover Overlay (always visible softly on mobile touch devices, hover-revealed on desktop) */}
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#1F1E1C]/80 via-[#1F1E1C]/25 to-transparent p-5 opacity-100 transition-all duration-300 lg:bg-[#262626]/45 lg:opacity-0 lg:backdrop-blur-[2px] lg:group-hover:opacity-100">
                <div className="translate-y-0 transition-transform duration-300 lg:translate-y-2 lg:group-hover:translate-y-0">
                  <span className="inline-block rounded-full bg-[#C97F72]/95 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-white uppercase">
                    {item.categoryLabel}
                  </span>

                  <h3 className="mt-2 font-serif text-[23px] leading-[1.15] font-medium text-white">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-[12.5px] text-white/85">{item.serviceName}</p>

                  <button
                    type="button"
                    onClick={() => handleBookLook(item)}
                    className="mt-3.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#F3B1A0]/75 bg-[#C97F72]/85 px-3.5 py-2 text-[12.5px] font-medium text-white backdrop-blur-md transition-all duration-200 hover:border-[#F3B1A0] hover:bg-[#F3B1A0] hover:text-[#2A151B] active:scale-[0.98]"
                  >
                    <span>Quiero este look</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.9} />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
