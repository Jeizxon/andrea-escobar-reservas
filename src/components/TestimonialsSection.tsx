import { Quote, Star } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { TESTIMONIALS } from '@/data/salonData';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export default function TestimonialsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="testimonios"
      className="border-t border-[#EAE4DC]/80 bg-[#FFFFFF]/65 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, ease: EASE_OUT }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F3B1A0]/50 bg-[#FFF1EC] px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F3B1A0]" />
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#B4695C] uppercase">
                Testimonios
              </span>
            </div>

            <h2 className="font-serif text-[36px] leading-[1.12] font-medium tracking-[-0.01em] text-[#262626] sm:text-[46px] lg:text-[50px]">
              Historias de quienes{' '}
              <span className="italic font-normal text-[#C97F72]">vuelven siempre</span>
            </h2>
          </div>

          <div className="inline-flex w-fit items-center gap-3 rounded-2xl border border-[#EAE4DC] bg-white px-4 py-3 shadow-[0_8px_24px_-18px_rgba(38,38,38,0.12)]">
            <div className="flex items-center gap-0.5 text-[#F3B1A0]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-[#F3B1A0]" strokeWidth={1.5} />
              ))}
            </div>
            <div className="h-4 w-px bg-[#EAE4DC]" />
            <p className="text-[13px] text-[#66635E]">
              <span className="font-semibold text-[#262626]">4.9</span> calificación promedio
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 md:grid-cols-3 lg:gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.6,
                delay: prefersReducedMotion ? 0 : idx * 0.08,
                ease: EASE_OUT,
              }}
              className="flex flex-col justify-between rounded-[22px] border border-[#EAE4DC] bg-white p-7 shadow-[0_12px_36px_-26px_rgba(38,38,38,0.1)] transition-all duration-300 hover:border-[#F3B1A0]/75"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Quote className="h-6 w-6 text-[#F3B1A0]/80" strokeWidth={1.5} />
                  <span className="rounded-full bg-[#FFF1EC] px-2.5 py-1 text-[10.5px] font-medium text-[#B4695C]">
                    {item.areaLabel}
                  </span>
                </div>

                <p className="mt-5 font-serif text-[21px] leading-[1.45] font-normal text-[#262626]">
                  “{item.quote}”
                </p>
              </div>

              <div className="mt-7 border-t border-[#EAE4DC]/80 pt-4">
                <p className="text-[14px] font-semibold text-[#262626]">{item.clientName}</p>
                <div className="mt-0.5 flex items-center justify-between text-[12px] text-[#66635E]">
                  <span>{item.serviceLabel}</span>
                  <span className="text-[#B4695C]">{item.visitNote}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
