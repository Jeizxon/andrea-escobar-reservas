"use client";

import { useEffect, useRef, useState } from "react";

import { Signature } from "@/components/ui/signature";
import { useSalonStore } from "@/context/SalonStoreContext";
import { extractYouTubeVideoId } from "@/lib/salonHelpers";

/**
 * Configuración del video de fondo.
 *
 * Para reemplazar el video temporal de YouTube por un video propio en el futuro:
 * 1. Coloca tu video optimizado en `public/videos/salon-hero.mp4` (y opcionalmente `.webm` + poster `.jpg`).
 * 2. Cambia `DEFAULT_BACKGROUND_VIDEO` a:
 *    { type: "native", src: "/videos/salon-hero.mp4", poster: "/videos/salon-hero-poster.jpg" }
 *    o pasa la prop `videoSource` al componente `<HeroVideoBanner />`.
 */
export type HeroVideoSource =
  | {
      type: "youtube";
      /** ID del video de YouTube (ej. "Hf6abfL1la4"). */
      videoId: string;
    }
  | {
      type: "native";
      /** Ruta al archivo .mp4 / .webm alojado localmente o en CDN. */
      src: string;
      /** Imagen de respaldo mientras carga el video. */
      poster?: string;
    };

const DEFAULT_BACKGROUND_VIDEO: HeroVideoSource = {
  type: "youtube",
  videoId: "Hf6abfL1la4",
};

function buildYouTubeBackgroundUrl(videoId: string): string {
  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    loop: "1",
    playlist: videoId,
    controls: "0",
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
    iv_load_policy: "3",
    disablekb: "1",
  });

  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

export interface HeroVideoBannerProps {
  /** Fuente del video de fondo (YouTube temporal o video nativo propio). */
  videoSource?: HeroVideoSource;
}

export function HeroVideoBanner({
  videoSource,
}: HeroVideoBannerProps) {
  const { state } = useSalonStore();
  const hero = state.sections.hero;
  const sectionRef = useRef<HTMLElement>(null);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [hasEnteredView, setHasEnteredView] = useState(false);

  const resolvedVideoSource: HeroVideoSource = (() => {
    if (videoSource) return videoSource;
    const ytId = extractYouTubeVideoId(hero.videoUrl);
    if (ytId) return { type: "youtube", videoId: ytId };
    if (hero.videoUrl.trim()) {
      return {
        type: "native",
        src: hero.videoUrl.trim(),
        poster: hero.videoPoster || undefined,
      };
    }
    return DEFAULT_BACKGROUND_VIDEO;
  })();

  // Activa el video solo cuando la sección entra en pantalla al hacer scroll,
  // evitando que el iframe cross-origin interfiera sobre la portada inicial.
  // También dispara una sola vez la animación secuencial Signature al entrar.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSectionVisible(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasEnteredView(true);
        }
      },
      { threshold: 0.12, rootMargin: "0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="bienvenida-video"
      ref={sectionRef}
      aria-label="Bienvenida Andrea Escobar Salon"
      className="relative z-10 isolate flex h-[92dvh] min-h-[85dvh] w-full items-center justify-center overflow-hidden bg-[#120d10] md:h-[100dvh]"
      style={{ clipPath: "inset(0)" }}
    >
      {/* 1. Capa de video de fondo (no interactuable, cobertura completa tipo object-fit: cover) */}
      <div
        aria-hidden="true"
        className="video-cover-container pointer-events-none absolute inset-0 z-0 h-full w-full overflow-hidden select-none"
      >
        {isSectionVisible ? (
          resolvedVideoSource.type === "youtube" ? (
            <iframe
              src={buildYouTubeBackgroundUrl(resolvedVideoSource.videoId)}
              title="Video ambiental Andrea Escobar Salon"
              allow="autoplay; encrypted-media; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              tabIndex={-1}
              className="video-cover-iframe pointer-events-none select-none"
            />
          ) : (
            <video
              src={resolvedVideoSource.src}
              poster={resolvedVideoSource.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
              className="pointer-events-none h-full w-full object-cover select-none"
            />
          )
        ) : null}
      </div>

      {/* 2. Capa de opacidad oscura (Overlay ~48% + degradado sutil para legibilidad óptima) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transform-gpu bg-gradient-to-b from-black/52 via-black/45 to-black/58"
      />

      {/* 3. Bloque de texto centrado con animación secuencial Signature en blanco (#FFFFFF) */}
      <div
        className="relative z-20 mx-auto flex w-full max-w-5xl transform-gpu flex-col items-center justify-center px-5 text-center sm:px-10"
        style={{
          paddingTop: "max(2rem, env(safe-area-inset-top, 0px))",
          paddingBottom: "max(2rem, env(safe-area-inset-bottom, 0px))",
        }}
      >
        {/* Texto semántico accesible para lectores de pantalla y SEO */}
        <h2 className="sr-only">
          {hero.videoLine1} {hero.videoLine2}
        </h2>
        <p className="sr-only">{hero.videoLine3}</p>

        <div className="flex w-full flex-col items-center justify-center drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)]">
          {/* Línea 1: "Bienvenido a" (tamaño mediano/pequeño) */}
          <div className="flex w-full justify-center">
            <Signature
              text={hero.videoLine1}
              fontUrl="/CormorantGaramond-Italic.ttf"
              color="#F3B09D"
              fontSize={44}
              duration={0.65}
              delay={0.15}
              charDelay={0.075}
              play={hasEnteredView}
              className="w-[min(42vw,160px)] sm:w-[205px] lg:w-[235px]"
            />
          </div>

          {/* Línea 2: "Andrea Escobar Salon" (tamaño grande, protagonista) */}
          <div className="mt-2.5 flex w-full justify-center sm:mt-3.5">
            <Signature
              text={hero.videoLine2}
              fontUrl="/CormorantGaramond-Italic.ttf"
              color="#F3B09D"
              fontSize={82}
              duration={0.75}
              delay={0.95}
              charDelay={0.07}
              play={hasEnteredView}
              className="w-full max-w-[360px] sm:w-[min(86vw,640px)] sm:max-w-none lg:w-[min(84vw,800px)]"
            />
          </div>

          {/* Línea 3: Subtítulo delicado — 1 línea fluida en escritorio, 2 líneas proporcionadas en móvil */}
          <div className="mt-5 hidden w-full justify-center opacity-95 sm:mt-6 sm:flex">
            <Signature
              text={hero.videoLine3}
              fontUrl="/CormorantGaramond-Italic.ttf"
              color="#F3B09D"
              fontSize={32}
              duration={0.55}
              delay={2.35}
              charDelay={0.032}
              play={hasEnteredView}
              className="w-[min(84vw,600px)] lg:w-[min(74vw,680px)]"
            />
          </div>

          <div className="mt-4 flex w-full flex-col items-center gap-1.5 opacity-95 sm:hidden">
            <Signature
              text="La belleza de lo simple"
              fontUrl="/CormorantGaramond-Italic.ttf"
              color="#F3B09D"
              fontSize={30}
              duration={0.55}
              delay={2.35}
              charDelay={0.038}
              play={hasEnteredView}
              className="w-[min(62vw,220px)]"
            />
            <Signature
              text="en un diseño bien elaborado"
              fontUrl="/CormorantGaramond-Italic.ttf"
              color="#F3B09D"
              fontSize={30}
              duration={0.55}
              delay={3.1}
              charDelay={0.038}
              play={hasEnteredView}
              className="w-[min(77vw,274px)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroVideoBanner;
