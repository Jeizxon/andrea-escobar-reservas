import { useSalonStore } from '@/context/SalonStoreContext';

export default function TrustMarquee() {
  const { state } = useSalonStore();
  const baseItems = state.sections.marquee.length > 0 ? state.sections.marquee : ['Reserva en Línea 24/7'];
  const repeatedItems = [...baseItems, ...baseItems, ...baseItems];

  return (
    <section
      id="inicio-continuacion"
      aria-label={`Diferenciales de ${state.settings.fullName}`}
      className="relative overflow-hidden border-y border-[#688057] bg-[#7B9568] py-4 sm:py-5"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#7B9568] to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#7B9568] to-transparent sm:w-24" />

      <div className="animate-editorial-marquee items-center">
        {[0, 1].map((trackIndex) => (
          <div
            key={trackIndex}
            className="flex shrink-0 items-center"
            aria-hidden={trackIndex === 1}
          >
            {repeatedItems.map((item, idx) => (
              <div key={`${trackIndex}-${idx}`} className="flex items-center">
                <span className="px-5 text-[11px] font-medium tracking-[0.22em] text-white uppercase sm:px-7 sm:text-[12px]">
                  {item}
                </span>
                <span
                  className="inline-block h-1.5 w-1.5 rotate-45 rounded-[1px] bg-[#F3B09D]"
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
