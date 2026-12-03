import { Calendar, Clock, MapPin, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import type { BookingContext } from '@/data/salonData';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

interface FooterCTAProps {
  onBook: (context: BookingContext) => void;
}

export default function FooterCTA({ onBook }: FooterCTAProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Final Conversion Banner */}
      <section className="mx-auto max-w-[1320px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, ease: EASE_OUT }}
          className="relative overflow-hidden rounded-[28px] border border-[#E8B8AC] bg-gradient-to-br from-[#C97F72] via-[#C27669] to-[#B4695C] px-6 py-12 text-center text-white shadow-[0_24px_60px_-32px_rgba(122,68,59,0.58)] sm:px-12 sm:py-16"
        >
          <div
            className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/12 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-[#F3B1A0]/35 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/12 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.18em] text-white/95 uppercase backdrop-blur-sm">
              Reserva en línea 24/7
            </span>

            <h2 className="mt-5 font-serif text-[36px] leading-[1.12] font-medium sm:text-[48px]">
              Tu próximo ritual de belleza{' '}
              <span className="italic font-normal text-[#FBD2C6]">empieza hoy</span>
            </h2>

            <p className="mt-4 text-[14.5px] leading-[1.7] text-white/90 sm:text-[16px]">
              Elige tu especialidad, fecha y hora preferida en menos de un minuto. Confirmación
              inmediata y asesoría personalizada antes de tu llegada.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() =>
                  onBook({
                    mode: 'single',
                    serviceName: 'Cita en Andrea Escobar Salón',
                  })
                }
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-[14px] font-semibold text-[#7A443B] shadow-[0_12px_28px_-12px_rgba(74,34,28,0.3)] transition-all duration-200 hover:bg-[#FFF1EC] active:scale-[0.98] sm:w-auto"
              >
                <Calendar className="h-4 w-4 text-[#C97F72]" strokeWidth={1.9} />
                <span>Agendar mi cita ahora</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onBook({
                    mode: 'package',
                    serviceName: 'Asesoría para Paquete Integral',
                  })
                }
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/40 bg-white/12 px-6 py-3.5 text-[14px] font-medium text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/22 active:scale-[0.98] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                <span>Armar paquete personalizado</span>
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Minimalist Boutique Footer */}
      <footer
        className="border-t border-[#EAE4DC] bg-[#FAF8F5]"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="mx-auto max-w-[1320px] px-5 py-12 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-[26px] font-medium text-[#262626]">
                  Andrea Escobar
                </span>
                <span className="text-[10px] font-medium tracking-[0.24em] text-[#C97F72] uppercase">
                  Salón
                </span>
              </div>
              <p className="mt-3 max-w-sm text-[13.5px] leading-[1.7] text-[#66635E]">
                Estudio boutique de belleza integral especializado en uñas, cabello, depilación y
                maquillaje con enfoque dermatológico y atención a medida.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#262626] uppercase">
                Explorar
              </p>
              <ul className="mt-3.5 space-y-2.5 text-[13.5px] text-[#66635E]">
                <li>
                  <a href="#servicios" className="transition-colors hover:text-[#C97F72]">
                    Catálogo de Servicios
                  </a>
                </li>
                <li>
                  <a href="#experiencia" className="transition-colors hover:text-[#C97F72]">
                    La Experiencia del Salón
                  </a>
                </li>
                <li>
                  <a href="#portafolio" className="transition-colors hover:text-[#C97F72]">
                    Portafolio de Looks
                  </a>
                </li>
                <li>
                  <a href="#testimonios" className="transition-colors hover:text-[#C97F72]">
                    Testimonios
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#262626] uppercase">
                Horarios & Ubicación
              </p>
              <ul className="mt-3.5 space-y-3 text-[13.5px] text-[#66635E]">
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F3B1A0]" strokeWidth={1.7} />
                  <span>Lun a Sáb · 9:00 AM – 7:30 PM (Atención con cita previa)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F3B1A0]" strokeWidth={1.7} />
                  <span>Zona Boutique · Estacionamiento privado para clientas</span>
                </li>
              </ul>

              <div className="mt-5 flex items-center gap-2.5">
                <a
                  href="#servicios"
                  aria-label="Instagram de Andrea Escobar Salón"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F3B1A0]/60 bg-white text-[#9E5649] transition-colors hover:border-[#C97F72] hover:bg-[#FFF1EC] hover:text-[#C97F72]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <button
                  type="button"
                  onClick={() => onBook({ mode: 'single' })}
                  aria-label="Reservar cita en línea"
                  className="group inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#F3B1A0]/70 bg-[#FFF1EC]/85 px-3.5 text-[12px] font-medium text-[#9E5649] transition-colors hover:border-[#C97F72] hover:bg-[#C97F72] hover:text-white active:scale-[0.98]"
                >
                  <Calendar
                    className="h-3.5 w-3.5 text-[#C97F72] transition-colors group-hover:text-white"
                    strokeWidth={1.8}
                  />
                  <span>Agenda 24/7</span>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#EAE4DC] pt-6 text-[12px] text-[#66635E] sm:flex-row">
            <p>© {new Date().getFullYear()} Andrea Escobar Salón. Todos los derechos reservados.</p>
            <p>Belleza integral con intención y cuidado.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
