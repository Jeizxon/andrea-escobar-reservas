import { ArrowRight, Sparkles, Star } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import type { BookingContext } from '@/data/salonData';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

interface SalonExperienceBentoProps {
  onBook: (context: BookingContext) => void;
}

const DIAGNOSIS_STEPS = [
  {
    step: 'I',
    title: 'Análisis previo',
    desc: 'Evaluamos fibra capilar, tipo de piel y salud de tus uñas.',
  },
  {
    step: 'II',
    title: 'Diseño a medida',
    desc: 'Definimos tonos, formas y técnicas acordes a tus facciones.',
  },
  {
    step: 'III',
    title: 'Cuidado en casa',
    desc: 'Te llevas una guía clara para prolongar cada resultado.',
  },
];

export default function SalonExperienceBento({ onBook }: SalonExperienceBentoProps) {
  const prefersReducedMotion = useReducedMotion();

  const cardReveal = (delay: number) => ({
    initial: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 },
    whileInView: prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: prefersReducedMotion ? 0.2 : 0.65,
      delay: prefersReducedMotion ? 0 : delay,
      ease: EASE_OUT,
    },
  });

  return (
    <section
      id="experiencia"
      className="border-y border-[#E8E5DF]/80 bg-[#FFFFFF] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          {...cardReveal(0)}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F3B09D]/55 bg-[#FDF2EE] px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F3B09D]" />
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#B56854] uppercase">
                La Experiencia del Salón
              </span>
            </div>
            <h2 className="font-serif text-[36px] leading-[1.12] font-normal italic tracking-[-0.01em] text-[#262626] sm:text-[46px] lg:text-[52px]">
              Un refugio boutique donde el{' '}
              <span className="text-[#7B9568]">ritual importa</span>
            </h2>
          </div>

          <p className="max-w-md text-[14.5px] leading-[1.7] text-[#5F5C57] sm:text-[15.5px]">
            Cada rincón de Andrea Escobar — Arte y Cuidado fue concebido para ofrecer calma,
            precisión clínica y atención sin prisas desde el primer minuto.
          </p>
        </motion.div>

        {/* 2-Column Editorial Layout: Boutique Interior Photo + Diagnóstico Personalizado */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 lg:grid-cols-12 lg:gap-6">
          {/* Block 1: Boutique Interior Editorial Photo + Floating Glassmorphism Badge */}
          <motion.div
            {...cardReveal(0.05)}
            className="group relative min-h-[380px] overflow-hidden rounded-[24px] border border-[#EAE4DC] bg-[#ECE6DC] sm:min-h-[420px] lg:col-span-6 lg:min-h-0"
          >
            <img
              src="/images/salon-interior.png"
              alt="Ambiente boutique luminoso en Andrea Escobar Salón con espejos arqueados y tonos cálidos"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#262626]/45 via-[#262626]/10 to-transparent" />

            {/* Top-left floating subtle glass tag */}
            <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/80 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7B9568]" />
              <span className="text-[11px] font-medium tracking-[0.14em] text-[#262626] uppercase">
                Ambiente Boutique Privado
              </span>
            </div>

            {/* Bottom Floating Glassmorphism Card */}
            <div className="absolute right-4 bottom-4 left-4 rounded-[20px] border border-white/55 bg-white/85 p-5 shadow-[0_12px_35px_-12px_rgba(38,38,38,0.18)] backdrop-blur-md sm:right-6 sm:bottom-6 sm:left-6 sm:p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="max-w-md">
                  <p className="font-serif text-[23px] leading-[1.15] font-medium text-[#262626] sm:text-[26px]">
                    Luz natural, aromaterapia y atención por cita
                  </p>
                  <p className="mt-1.5 text-[13px] leading-[1.6] text-[#524F4B]">
                    Espacios íntimos, bebida botánica de bienvenida y agenda controlada para que tu
                    visita sea un verdadero descanso.
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2.5 rounded-2xl border border-[#E8E5DF]/80 bg-[#FAF9F6]/90 px-3.5 py-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FDF2EE]">
                    <Star
                      className="h-4 w-4 fill-[#F3B09D] text-[#F3B09D]"
                      strokeWidth={1.6}
                    />
                  </div>
                  <div>
                    <p className="text-[14px] leading-none font-semibold text-[#262626]">4.9 / 5</p>
                    <p className="mt-1 text-[11px] leading-none text-[#5F5C57]">+420 reseñas</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Block 2: Diagnóstico Personalizado Antes de Cada Servicio */}
          <motion.div
            {...cardReveal(0.12)}
            className="flex flex-col justify-between gap-6 rounded-[24px] border border-[#DCE5D5] bg-[#F2F6EE]/85 p-6 sm:p-8 lg:col-span-6"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#7B9568]/30 bg-white/85 px-3 py-1">
                <Sparkles className="h-3.5 w-3.5 text-[#7B9568]" strokeWidth={1.8} />
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#688057] uppercase">
                  Diagnóstico Incluido
                </span>
              </div>
              <h3 className="mt-4 font-serif text-[28px] leading-[1.15] font-normal italic text-[#262626] sm:text-[34px]">
                Diagnóstico personalizado antes de cada servicio
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-[#5C5954]">
                Escuchamos tus expectativas y analizamos tu cabello, piel o uñas antes de aplicar
                cualquier producto para garantizar resultados fieles a tu estilo.
              </p>
            </div>

            <div className="space-y-3">
              {DIAGNOSIS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="flex items-start gap-3.5 rounded-[18px] border border-white/90 bg-white/90 p-4 shadow-[0_6px_20px_-16px_rgba(38,38,38,0.14)] backdrop-blur-sm"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F3B09D]/45 bg-[#FDF2EE] font-serif text-[17px] font-semibold text-[#B56854]">
                    {item.step}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-[#262626]">{item.title}</p>
                    <p className="mt-0.5 text-[12.5px] leading-[1.55] text-[#5F5C57]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#7B9568]/15 pt-5">
              <span className="text-[12.5px] font-medium text-[#5F5C57]">
                Incluido sin costo adicional en tu cita
              </span>
              <button
                type="button"
                onClick={() =>
                  onBook({
                    mode: 'single',
                    serviceName: 'Cita con Diagnóstico Personalizado',
                    duration: 'Según servicio',
                    priceRange: 'Diagnóstico incluido',
                  })
                }
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F3B09D] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_10px_22px_-12px_rgba(243,176,157,0.9)] transition-all hover:bg-[#E29782] active:scale-[0.98] sm:w-auto"
              >
                <span>Agendar evaluación</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.1} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
