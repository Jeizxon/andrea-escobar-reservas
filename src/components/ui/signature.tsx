"use client";

import { useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { parse as parseFont, type Font, type Glyph, type Path } from "opentype.js";
import { cn } from "@/lib/utils";

const DEFAULT_FONT_PATHS = [
  "/CormorantGaramond-Italic.ttf",
  "/LastoriaBoldRegular.otf",
  "https://fonts.gstatic.com/s/cormorantgaramond/v21/co3smX5slCNuHLi8bLeY9MK7whWMhyjYrGFEsdtdc62E6zd58jDOjw.ttf",
];

const fontCache = new Map<string, Promise<Font>>();

function loadFontCached(fontUrl?: string): Promise<Font> {
  const key = fontUrl ?? "__default__";
  const existing = fontCache.get(key);
  if (existing) return existing;

  const promise = (async () => {
    const candidates = fontUrl ? [fontUrl] : DEFAULT_FONT_PATHS;
    for (const url of candidates) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const buffer = await res.arrayBuffer();
        return parseFont(buffer);
      } catch {
        // Try next path
      }
    }
    throw new Error("Signature component font could not be loaded from any path");
  })();

  fontCache.set(key, promise);
  return promise;
}

function pathToSvgD(path: Path): string {
  const fmt = (n: number) => (Number.isFinite(n) ? Number(n.toFixed(2)).toString() : "0");
  const parts: string[] = [];
  for (const cmd of path.commands) {
    if (cmd.type === "M") {
      parts.push(`M${fmt(cmd.x)} ${fmt(cmd.y)}`);
    } else if (cmd.type === "L") {
      parts.push(`L${fmt(cmd.x)} ${fmt(cmd.y)}`);
    } else if (cmd.type === "C") {
      parts.push(
        `C${fmt(cmd.x1)} ${fmt(cmd.y1)} ${fmt(cmd.x2)} ${fmt(cmd.y2)} ${fmt(cmd.x)} ${fmt(cmd.y)}`
      );
    } else if (cmd.type === "Q") {
      parts.push(`Q${fmt(cmd.x1)} ${fmt(cmd.y1)} ${fmt(cmd.x)} ${fmt(cmd.y)}`);
    } else if (cmd.type === "Z") {
      parts.push("Z");
    }
  }
  return parts.join("");
}

interface GlyphPathItem {
  d: string;
  staggerIndex: number;
}

interface ComputedLayout {
  paths: GlyphPathItem[];
  viewBox: string;
  width: number;
  height: number;
}

export interface SignatureProps {
  /** Text to generate calligraphic signature animation for */
  text?: string;
  /** Stroke and fill color of the signature */
  color?: string;
  /** Nominal font size in SVG user units */
  fontSize?: number;
  /** Animation duration per character in seconds */
  duration?: number;
  /** Delay before this line starts drawing in seconds */
  delay?: number;
  /** Stagger delay between consecutive visible characters in seconds */
  charDelay?: number;
  /** Additional CSS classes (use width/max-w classes for responsive scaling) */
  className?: string;
  /** Only animate when in view */
  inView?: boolean;
  /** Only animate once */
  once?: boolean;
  /** Explicit external trigger (overrides inView when provided) */
  play?: boolean;
  /** Custom font URL to load */
  fontUrl?: string;
}

export function Signature({
  text = "Signature",
  color = "currentColor",
  fontSize = 32,
  duration = 1.1,
  delay = 0,
  charDelay = 0.08,
  className,
  inView = false,
  once = true,
  play,
  fontUrl,
}: SignatureProps) {
  const prefersReducedMotion = useReducedMotion();
  const [layout, setLayout] = useState<ComputedLayout | null>(null);
  const maskId = `signature-reveal-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    let cancelled = false;

    async function compute() {
      try {
        const font = await loadFontCached(fontUrl);
        if (cancelled) return;

        const scale = fontSize / font.unitsPerEm;
        const baseline = fontSize * 1.4;
        let x = fontSize * 0.15;
        let prevGlyph: Glyph | null = null;

        const items: GlyphPathItem[] = [];
        let minX = Number.POSITIVE_INFINITY;
        let minY = Number.POSITIVE_INFINITY;
        let maxX = Number.NEGATIVE_INFINITY;
        let maxY = Number.NEGATIVE_INFINITY;
        let visibleIdx = 0;

        for (const char of text) {
          const glyph = font.charToGlyph(char);
          if (prevGlyph) {
            x += font.getKerningValue(prevGlyph, glyph) * scale;
          }

          const path = glyph.getPath(x, baseline, fontSize);
          const d = pathToSvgD(path);

          if (d && d.length > 0) {
            const bb = path.getBoundingBox();
            if (Number.isFinite(bb.x1) && Number.isFinite(bb.y1)) {
              minX = Math.min(minX, bb.x1);
              minY = Math.min(minY, bb.y1);
              maxX = Math.max(maxX, bb.x2);
              maxY = Math.max(maxY, bb.y2);
            }
            items.push({ d, staggerIndex: visibleIdx });
            visibleIdx += 1;
          }

          const advanceWidth = glyph.advanceWidth ?? font.unitsPerEm;
          x += advanceWidth * scale;
          prevGlyph = glyph;
        }

        const padX = fontSize * 0.18;
        const padY = fontSize * 0.18;
        const safeMinX = Number.isFinite(minX) ? minX - padX : 0;
        const safeMinY = Number.isFinite(minY) ? minY - padY : 0;
        const safeWidth = Number.isFinite(maxX)
          ? Math.max(maxX - safeMinX + padX, fontSize)
          : Math.max(x, fontSize);
        const safeHeight = Number.isFinite(maxY)
          ? Math.max(maxY - safeMinY + padY, fontSize * 1.2)
          : fontSize * 1.6;

        setLayout({
          paths: items,
          viewBox: `${safeMinX.toFixed(2)} ${safeMinY.toFixed(2)} ${safeWidth.toFixed(2)} ${safeHeight.toFixed(2)}`,
          width: safeWidth,
          height: safeHeight,
        });
      } catch (error) {
        console.error("Signature component font load error:", error);
        if (!cancelled) setLayout(null);
      }
    }

    compute();
    return () => {
      cancelled = true;
    };
  }, [text, fontSize, fontUrl]);

  const variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { pathLength: 1, opacity: 1 },
  };

  if (!layout) {
    return (
      <span
        aria-hidden="true"
        className={cn("block opacity-0", className)}
        style={{ height: `${Math.round(fontSize * 1.1)}px` }}
      >
        {text}
      </span>
    );
  }

  const shouldAnimate = play !== undefined ? play : true;
  const animateState =
    play !== undefined
      ? shouldAnimate
        ? "visible"
        : "hidden"
      : inView
        ? undefined
        : "visible";

  return (
    <motion.svg
      key={`${text}-${layout.paths.length}`}
      width={layout.width}
      height={layout.height}
      viewBox={layout.viewBox}
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      aria-hidden="true"
      className={cn("block h-auto max-w-full overflow-visible", className)}
      initial={prefersReducedMotion ? "visible" : "hidden"}
      whileInView={
        play === undefined && inView && !prefersReducedMotion
          ? "visible"
          : undefined
      }
      animate={prefersReducedMotion ? "visible" : animateState}
      viewport={{ once, amount: 0.2 }}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse">
          {layout.paths.map((item, i) => {
            const charStart = delay + item.staggerIndex * charDelay;
            return (
              <motion.path
                key={i}
                d={item.d}
                stroke="white"
                strokeWidth={fontSize * 0.24}
                fill="none"
                variants={variants}
                transition={{
                  pathLength: {
                    delay: charStart,
                    duration,
                    ease: "easeInOut",
                  },
                  opacity: {
                    delay: charStart + 0.01,
                    duration: 0.01,
                  },
                }}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            );
          })}
        </mask>
      </defs>

      {layout.paths.map((item, i) => {
        const charStart = delay + item.staggerIndex * charDelay;
        return (
          <motion.path
            key={i}
            d={item.d}
            stroke={color}
            strokeWidth={Math.max(0.85, fontSize * 0.018)}
            fill="none"
            variants={variants}
            transition={{
              pathLength: {
                delay: charStart,
                duration,
                ease: "easeInOut",
              },
              opacity: {
                delay: charStart + 0.01,
                duration: 0.01,
              },
            }}
            strokeLinecap="butt"
            strokeLinejoin="round"
          />
        );
      })}

      <g mask={`url(#${maskId})`}>
        {layout.paths.map((item, i) => (
          <path key={i} d={item.d} fill={color} />
        ))}
      </g>
    </motion.svg>
  );
}

export default Signature;
