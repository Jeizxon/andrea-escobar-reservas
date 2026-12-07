import { Quote, Star } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useMemo } from 'react';
import { useSalonStore } from '@/context/SalonStoreContext';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export default function TestimonialsSection() {
  const prefersReducedMotion = useReducedMotion();
  const { state } = useSalonStore();

  const publishedTestimonials = useMemo(
    () => state.testimonials.filter((t) => t.published),
    [state.testimonials],
  );

  const avgRating = useMemo(() => {
    if (publishedTestimonials.length === 0) return '4.9';
    const sum = publishedTestimonials.reduce((acc, t) => acc + (t.rating || 5), 0);
    const raw = sum / publishedTestimonials.length;
    return raw >= 4.95 ? '4.9' : raw.toFixed(1);
  }, [publishedTestimonials]);

  if (publishedTestimonials.length === 0) return null;

  return (
    <section
      id="testimonios"
      className="border-t border-[#E8E5DF]/80 bg-[#FFFFFF] py-16 sm:py-24 lg:py-28"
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
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F3B09D]/55 bg-[#FDF2EE] px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F3B09D]" />
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#B56854] uppercase">
                Testimonios
              </span>
            </div>

            <h2 className="font-serif text-[36px] leading-[1.12] font-normal italic tracking-[-0.01em] text-[#262626] sm:text-[46px] lg:text-[50px]">
              Historias de quienes{' '}
              <span className="text-[#7B9568]">vuelven siempre</span>
            </h2>
          </div>

          <div className="inline-flex w-fit items-center gap-3 rounded-2xl border border-[#E8E5DF] bg-[#FAF9F6] px-4 py-3 shadow-[0_8px_24px_-18px_rgba(38,38,38,0.12)]">
            <div className="flex items-center gap-0.5 text-[#F3B09D]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-[#F3B09D]" strokeWidth={1.5} />
              ))}
            </div>
            <div className="h-4 w-px bg-[#EAE4DC]" />
            <p className="text-[13px] text-[#66635E]">
              <span className="font-semibold text-[#262626]">{avgRating}</span> calificación promedio
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 md:grid-cols-3 lg:gap-6">
          {publishedTestimonials.map((item, idx) => (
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
              className="flex flex-col justify-between rounded-[22px] border border-[#E8E5DF] bg-[#FAF9F6] p-7 shadow-[0_12px_36px_-26px_rgba(38,38,38,0.1)] transition-all duration-300 hover:border-[#F3B09D]/80"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Quote className="h-6 w-6 text-[#F3B09D]/85" strokeWidth={1.5} />
                  <span className="rounded-full bg-[#FDF2EE] px-2.5 py-1 text-[10.5px] font-semibold text-[#B56854]">
                    {item.areaLabel}
                  </span>
                </div>

                <p className="mt-5 font-serif text-[21px] leading-[1.45] font-normal text-[#262626]">
                  “{item.quote}”
                </p>
              </div>

              <div className="mt-7 border-t border-[#E8E5DF]/80 pt-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[14px] font-semibold text-[#262626]">{item.clientName}</p>
                  <div className="flex items-center gap-0.5 text-[#F3B09D]">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={`h-3 w-3 ${n <= item.rating ? 'fill-[#F3B09D]' : 'text-[#EAE4DC]'}`}
                      />
                    ))}
                  </div>
                </div>
                <div className="mt-0.5 flex items-center justify-between text-[12px] text-[#5F5C57]">
                  <span>{item.serviceLabel}</span>
                  <span className="font-medium text-[#7B9568]">{item.visitNote}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
