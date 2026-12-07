"use client";

import { motion, useReducedMotion } from "framer-motion";

import { AndreaAnimatedLogo } from "@/components/AndreaAnimatedLogo";
import { HeroGeometric } from "@/components/ui/hero-geometric";
import { useSalonStore } from "@/context/SalonStoreContext";

const EASE_EDITORIAL = [0.23, 1, 0.32, 1] as const;

export function HeroPortada() {
  const prefersReducedMotion = useReducedMotion();
  const { state } = useSalonStore();
  const hero = state.sections.hero;

  const fadeUp = (delay: number) => ({
    initial: prefersReducedMotion
      ? { opacity: 0 }
      : { opacity: 0, transform: "translateY(12px)" },
    animate: prefersReducedMotion
      ? { opacity: 1 }
      : { opacity: 1, transform: "translateY(0px)" },
    transition: {
      duration: prefersReducedMotion ? 0.2 : 0.65,
      delay: prefersReducedMotion ? 0 : delay,
      ease: EASE_EDITORIAL,
    },
  });

  return (
    <div className="relative z-20 h-[100dvh] min-h-[100dvh] w-full overflow-hidden overflow-x-hidden bg-white">
      <HeroGeometric
        color1="#faa7dc"
        color2="#ffffff"
        speed={3}
        aria-label="Portada de reservas Andrea Escobar"
      >
        <div
          className="mx-auto flex h-full w-full max-w-5xl flex-col items-center justify-between px-5 sm:px-8"
          style={{
            paddingTop: "max(1.25rem, env(safe-area-inset-top, 0px))",
            paddingBottom: "max(1.25rem, env(safe-area-inset-bottom, 0px))",
          }}
        >
          {/* Editorial top eyebrow */}
          <motion.header
            {...fadeUp(0.04)}
            className="flex items-center gap-3 pt-1 sm:pt-2"
          >
            <span
              aria-hidden="true"
              className="h-px w-6 bg-[#5E323D]/35 sm:w-9"
            />
            <span className="font-sans text-[10px] font-light uppercase tracking-[0.32em] text-[#4E2631] sm:text-[11px]">
              {hero.eyebrow}
            </span>
            <span
              aria-hidden="true"
              className="h-px w-6 bg-[#5E323D]/35 sm:w-9"
            />
          </motion.header>

          {/* Hero centerpiece */}
          <div className="flex w-full max-w-[38rem] flex-col items-center text-center">
            {/* Animated Brand Logo */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, transform: "scale(0.95)" }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, transform: "scale(1)" }
              }
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.75,
                delay: prefersReducedMotion ? 0 : 0.08,
                ease: EASE_EDITORIAL,
              }}
              className="relative -mt-6 -mb-11 flex items-center justify-center sm:-mt-8 sm:-mb-14 lg:-mt-9 lg:-mb-16"
            >
              <AndreaAnimatedLogo className="w-[min(86vw,40dvh,340px)] sm:w-[min(58vw,42dvh,400px)] lg:w-[min(44vw,46dvh,450px)]" />
            </motion.div>

            {/* Editorial Headline */}
            <motion.h1
              {...fadeUp(0.16)}
              className="text-balance font-serif text-[clamp(2.15rem,8.4vw,2.9rem)] font-normal italic leading-[1.06] tracking-[-0.015em] text-[#2A151B] sm:text-[clamp(2.9rem,5.2vw,3.95rem)] lg:text-[clamp(3.35rem,4.4vw,4.4rem)]"
            >
              {hero.headlineStart}{" "}
              <span className="block text-[#6B2D3D]">
                {hero.headlineAccent}
              </span>
            </motion.h1>

            {/* Editorial Subtitle */}
            <motion.p
              {...fadeUp(0.22)}
              className="mt-3 max-w-[32ch] text-balance text-[0.9375rem] leading-[1.58] text-[#4A2630] sm:mt-4 sm:max-w-[44ch] sm:text-[1.0625rem]"
            >
              {hero.subtitle}
            </motion.p>

            {/* Minimalist Scroll Down Indicator */}
            <motion.div
              {...fadeUp(0.28)}
              className="mt-7 flex w-full justify-center sm:mt-9"
            >
              <button
                type="button"
                onClick={() => {
                  const nextSection = document.getElementById("bienvenida-video");
                  if (nextSection) {
                    nextSection.scrollIntoView({ behavior: "smooth", block: "start" });
                  } else {
                    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
                  }
                }}
                aria-label="Desplazar hacia la siguiente sección"
                className="scroll-cue-btn inline-flex h-14 w-14 cursor-pointer items-center justify-center rounded-full text-[#1A0B0F] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#1A0B0F] sm:h-16 sm:w-16"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 28"
                  fill="none"
                  className="scroll-cue-icon h-11 w-10 sm:h-12 sm:w-11"
                >
                  <path
                    d="M5 7L12 14L19 7"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.72"
                  />
                  <path
                    d="M5 15L12 22L19 15"
                    stroke="currentColor"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </motion.div>
          </div>

          {/* Subtle bottom balance caption (not a footer) */}
          <motion.p
            {...fadeUp(0.34)}
            className="pb-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[#562C37]/80 sm:pb-2 sm:text-[11px]"
          >
            {hero.bottomCaption}
          </motion.p>
        </div>
      </HeroGeometric>
    </div>
  );
}

export default HeroPortada;
