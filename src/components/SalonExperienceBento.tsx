import { ArrowRight, FlaskConical, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import type { BookingContext } from '@/data/salonData';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

interface SalonExperienceBentoProps {
  onBook: (context: BookingContext) => void;
}

const DIAGNOSIS_STEPS = [
  {
    step: '01',
    title: 'Análisis previo',
    desc: 'Evaluamos fibra capilar, tipo de piel y salud de tus uñas.',
  },
  {
    step: '02',
    title: 'Diseño a medida',
    desc: 'Definimos tonos, formas y técnicas acordes a tus facciones.',
  },
  {
    step: '03',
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
      className="border-y border-[#EAE4DC]/80 bg-[#F5F1EB]/55 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          {...cardReveal(0)}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F3B1A0]/50 bg-[#FFF1EC] px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F3B1A0]" />
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#B4695C] uppercase">
                La Experiencia del Salón
              </span>
            </div>
            <h2 className="font-serif text-[36px] leading-[1.12] font-medium tracking-[-0.01em] text-[#262626] sm:text-[46px] lg:text-[52px]">
              Un refugio boutique donde el{' '}
              <span className="italic font-normal text-[#C97F72]">ritual importa</span>
            </h2>
          </div>

          <p className="max-w-md text-[14.5px] leading-[1.7] text-[#66635E] sm:text-[15.5px]">
            Cada rincón de Andrea Escobar Salón fue concebido para ofrecer calma, precisión clínica
            y atención sin prisas desde el primer minuto.
          </p>
        </motion.div>

        {/* Asymmetric 4-Block Modern Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 lg:grid-cols-12 lg:gap-6">
          {/* Block 1 (Large): Boutique Interior Editorial Photo + Floating Glassmorphism Badge */}
          <motion.div
            {...cardReveal(0.05)}
            className="group relative min-h-[380px] overflow-hidden rounded-[24px] border border-[#EAE4DC] bg-[#ECE6DC] sm:min-h-[440px] lg:col-span-7"
          >
            <img
              src="/images/salon-interior.png"
              alt="Ambiente boutique luminoso en Andrea Escobar Salón con espejos arqueados y tonos cálidos"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#262626]/45 via-[#262626]/10 to-transparent" />

            {/* Top-left floating subtle glass tag */}
            <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/75 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F3B1A0]" />
              <span className="text-[11px] font-medium tracking-[0.14em] text-[#262626] uppercase">
                Ambiente Boutique Privado
              </span>
            </div>

            {/* Bottom Floating Glassmorphism Card */}
            <div className="absolute right-4 bottom-4 left-4 rounded-[20px] border border-white/55 bg-white/80 p-5 shadow-[0_12px_35px_-12px_rgba(38,38,38,0.18)] backdrop-blur-md sm:right-6 sm:bottom-6 sm:left-6 sm:p-6">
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

                <div className="flex shrink-0 items-center gap-2.5 rounded-2xl border border-[#EAE4DC]/80 bg-[#FAF8F5]/90 px-3.5 py-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF1EC]">
                    <Star
                      className="h-4 w-4 fill-[#F3B1A0] text-[#F3B1A0]"
                      strokeWidth={1.6}
                    />
                  </div>
                  <div>
                    <p className="text-[14px] leading-none font-semibold text-[#262626]">4.9 / 5</p>
                    <p className="mt-1 text-[11px] leading-none text-[#66635E]">+420 reseñas</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Block 2 (Compact): Marcas Dermatológicas y Profesionales */}
          <motion.div
            {...cardReveal(0.12)}
            className="flex flex-col justify-between rounded-[24px] border border-[#EAE4DC] bg-white p-7 shadow-[0_12px_36px_-26px_rgba(38,38,38,0.12)] sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF1EC] text-[#C97F72]">
                  <FlaskConical className="h-5 w-5" strokeWidth={1.7} />
                </div>
                <span className="rounded-full border border-[#EAE4DC] bg-[#FAF8F5] px-3 py-1 text-[11px] font-medium text-[#66635E]">
                  Curaduría Profesional
                </span>
              </div>

              <h3 className="mt-6 font-serif text-[28px] leading-[1.16] font-medium text-[#262626] sm:text-[31px]">
                Marcas dermatológicas y profesionales
              </h3>

              <p className="mt-3 text-[14px] leading-[1.7] text-[#66635E]">
                Trabajamos exclusivamente con líneas internacionales de respaldo dermatológico:
                bases hipoalergénicas HEMA-free, coloración protectora de enlaces y ceras botánicas
                de baja temperatura.
              </p>
            </div>

            <div className="mt-8 border-t border-[#EAE4DC] pt-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="font-serif text-[32px] leading-none font-medium text-[#C97F72]">
                    100%
                  </p>
                  <p className="mt-1.5 text-[12px] leading-snug text-[#66635E]">
                    Fórmulas originales y certificadas
                  </p>
                </div>
                <div>
                  <p className="font-serif text-[32px] leading-none font-medium text-[#262626]">
                    0%
                  </p>
                  <p className="mt-1.5 text-[12px] leading-snug text-[#66635E]">
                    Formol o químicos agresivos
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Block 3 (Compact): Protocolos de Bioseguridad e Higiene */}
          <motion.div
            {...cardReveal(0.16)}
            className="flex flex-col justify-between rounded-[24px] border border-[#EAE4DC] bg-white p-7 shadow-[0_12px_36px_-26px_rgba(38,38,38,0.12)] sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF1EC] text-[#C97F72]">
                  <ShieldCheck className="h-5 w-5" strokeWidth={1.7} />
                </div>
                <span className="rounded-full bg-[#FFF1EC] px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-[#9E5649]">
                  Grado Clínico
                </span>
              </div>

              <h3 className="mt-6 font-serif text-[27px] leading-[1.16] font-medium text-[#262626] sm:text-[30px]">
                Protocolos de bioseguridad e higiene
              </h3>

              <p className="mt-3 text-[14px] leading-[1.7] text-[#66635E]">
                Tu tranquilidad es innegociable. Cada herramienta metálica pasa por esterilización
                en autoclave hospitalario y se abre en empaque sellado frente a ti.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {[
                'Autoclave hospitalario',
                'Kits sellados individuales',
                'Brochas sanitizadas',
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#EAE4DC] bg-[#FAF8F5] px-3 py-1.5 text-[12px] font-medium text-[#66635E]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Block 4 (Compact Wide): Diagnóstico Personalizado Antes de Cada Servicio */}
          <motion.div
            {...cardReveal(0.22)}
            className="flex flex-col justify-between rounded-[24px] border border-[#F3D5CC] bg-[#FFF1EC]/80 p-7 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="max-w-lg">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#F3B1A0]/50 bg-white/85 px-3 py-1">
                  <Sparkles className="h-3.5 w-3.5 text-[#C97F72]" strokeWidth={1.8} />
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-[#9E5649] uppercase">
                    Diagnóstico Incluido
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-[28px] leading-[1.15] font-medium text-[#262626] sm:text-[32px]">
                  Diagnóstico personalizado antes de cada servicio
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#5C5954]">
                  Escuchamos tus expectativas y analizamos tu cabello, piel o uñas antes de aplicar
                  cualquier producto para garantizar resultados fieles a tu estilo.
                </p>
              </div>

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
                className="inline-flex w-fit shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#F3B1A0]/70 bg-white px-4 py-2 text-[12.5px] font-medium text-[#9E5649] transition-all hover:border-[#C97F72] hover:bg-[#C97F72] hover:text-white active:scale-[0.98]"
              >
                <span>Agendar evaluación</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              </button>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {DIAGNOSIS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-[18px] border border-white/80 bg-white/80 p-4 backdrop-blur-sm"
                >
                  <span className="font-serif text-[20px] font-medium text-[#C97F72]">
                    {item.step}
                  </span>
                  <p className="mt-1 text-[13.5px] font-semibold text-[#262626]">{item.title}</p>
                  <p className="mt-1 text-[12.5px] leading-[1.55] text-[#66635E]">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
