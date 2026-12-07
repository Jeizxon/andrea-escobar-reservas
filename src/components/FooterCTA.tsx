import { Calendar, Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useSalonStore } from '@/context/SalonStoreContext';
import { buildSalonWhatsAppUrl, formatScheduleSummary } from '@/lib/salonHelpers';
import type { BookingContext } from '@/types/salon';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

interface FooterCTAProps {
  onBook: (context: BookingContext) => void;
}

export default function FooterCTA({ onBook }: FooterCTAProps) {
  const prefersReducedMotion = useReducedMotion();
  const { state } = useSalonStore();
  const { footerCta } = state.sections;
  const { settings } = state;

  const whatsappHref = buildSalonWhatsAppUrl(settings);
  const scheduleText = formatScheduleSummary(settings.weeklySchedule);

  return (
    <>
      {/* Final Conversion Banner */}
      <section className="mx-auto max-w-[1320px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, ease: EASE_OUT }}
          className="relative overflow-hidden rounded-[28px] border border-[#688057] bg-[#7B9568] px-6 py-12 text-center text-white shadow-[0_24px_60px_-32px_rgba(82,102,68,0.65)] sm:px-12 sm:py-16"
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
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.18em] text-white/95 uppercase backdrop-blur-sm">
              {footerCta.badge}
            </span>

            <h2 className="mt-5 font-serif text-[36px] leading-[1.12] font-normal italic sm:text-[48px]">
              {footerCta.titleStart}{' '}
              <span className="text-[#F3B09D]">{footerCta.titleAccent}</span>
            </h2>

            <p className="mt-4 text-[14.5px] leading-[1.7] text-white/90 sm:text-[16px]">
              {footerCta.subtitle}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() =>
                  onBook({
                    mode: 'single',
                    serviceName: `Cita en ${settings.fullName}`,
                  })
                }
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F3B09D] px-7 py-3.5 text-[14px] font-bold text-white shadow-[0_12px_28px_-12px_rgba(0,0,0,0.28)] transition-all duration-200 hover:bg-[#E29782] active:scale-[0.98] sm:w-auto"
              >
                <Calendar className="h-4 w-4 text-white" strokeWidth={2.1} />
                <span>{footerCta.primaryCtaText}</span>
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/40 bg-white/12 px-6 py-3.5 text-[14px] font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/22 active:scale-[0.98] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-[#F3B09D]" strokeWidth={2} />
                <span>{footerCta.secondaryCtaText}</span>
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Brand Footer (Strong Sage Green #7B9568) */}
      <footer
        className="border-t border-[#688057] bg-[#7B9568] text-white"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="mx-auto max-w-[1320px] px-5 py-12 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex flex-col">
                <span className="font-sans text-[20px] font-light tracking-[0.28em] text-white uppercase sm:text-[22px]">
                  {settings.brandName}
                </span>
                <span className="mt-1 font-sans text-[11px] font-light tracking-[0.34em] text-[#F3B09D] uppercase">
                  {settings.brandTagline}
                </span>
              </div>
              <p className="mt-4 max-w-sm text-[13.5px] leading-[1.7] text-white/85">
                Estudio boutique de belleza integral especializado en uñas, cabello, depilación y
                maquillaje con enfoque dermatológico y atención a medida.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F3B09D] uppercase">
                Explorar
              </p>
              <ul className="mt-3.5 space-y-2.5 text-[13.5px] text-white/85">
                <li>
                  <a href="#servicios" className="transition-colors hover:text-[#F3B09D]">
                    Catálogo de Servicios
                  </a>
                </li>
                <li>
                  <a href="#experiencia" className="transition-colors hover:text-[#F3B09D]">
                    La Experiencia del Salón
                  </a>
                </li>
                <li>
                  <a href="#portafolio" className="transition-colors hover:text-[#F3B09D]">
                    Portafolio de Looks
                  </a>
                </li>
                <li>
                  <a href="#testimonios" className="transition-colors hover:text-[#F3B09D]">
                    Testimonios
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F3B09D] uppercase">
                Contacto & Horarios
              </p>
              <ul className="mt-3.5 space-y-3 text-[13.5px] text-white/85">
                <li>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#F3B09D]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#F3B09D]" strokeWidth={1.8} />
                    <span>WhatsApp: {settings.whatsappDisplay}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F3B09D]" strokeWidth={1.8} />
                  <span>{scheduleText}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F3B09D]" strokeWidth={1.8} />
                  {settings.mapsUrl ? (
                    <a
                      href={settings.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#F3B09D]"
                    >
                      <span>{settings.address}</span>
                      <ExternalLink className="h-3 w-3 shrink-0 opacity-75" />
                    </a>
                  ) : (
                    <span>{settings.address}</span>
                  )}
                </li>
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram ${settings.instagramHandle}`}
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3.5 text-[12px] font-medium text-white transition-colors hover:border-[#F3B09D] hover:bg-white/20"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5 text-[#F3B09D]"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>{settings.instagramHandle}</span>
                </a>

                {settings.otherSocialUrl && settings.otherSocialLabel && (
                  <a
                    href={settings.otherSocialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3.5 text-[12px] font-medium text-white transition-colors hover:border-[#F3B09D] hover:bg-white/20"
                  >
                    <span>{settings.otherSocialLabel}</span>
                    <ExternalLink className="h-3 w-3 text-[#F3B09D]" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => onBook({ mode: 'single' })}
                  aria-label="Reservar cita en línea"
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#F3B09D] px-4 text-[12px] font-semibold text-white shadow-[0_8px_20px_-10px_rgba(0,0,0,0.3)] transition-colors hover:bg-[#E29782] active:scale-[0.98]"
                >
                  <Calendar className="h-3.5 w-3.5 text-white" strokeWidth={2.1} />
                  <span>Agenda 24/7</span>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/20 pt-6 text-[12px] text-white/80 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {settings.fullName}. Todos los derechos reservados.
            </p>
            <p>Belleza integral con intención y cuidado.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
