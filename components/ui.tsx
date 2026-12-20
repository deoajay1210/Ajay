"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Heart, ImageOff } from "lucide-react";
import { asset } from "@/data/config";
import { HeartShape } from "./Shapes";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Reads an optional text field from data/messages.ts, so a line there can be
 * commented out (e.g. `// chapter: "..."`) without breaking the build.
 */
export function optionalText(obj: object, key: string): string | undefined {
  const value = (obj as Record<string, unknown>)[key];
  return typeof value === "string" && value.trim() ? value : undefined;
}

const TRAILING_EMOJI = /\s*((?:\p{Extended_Pictographic}|\uFE0F|\u200D)+)\s*$/u;

/** "Hey Beautiful! 💗" → { text: "Hey Beautiful!", emoji: "💗" } */
export function splitTrailingEmoji(input: string) {
  const m = input.match(TRAILING_EMOJI);
  return m ? { text: input.slice(0, m.index).trimEnd(), emoji: m[1] } : { text: input, emoji: "" };
}

/**
 * Renders text whose trailing emoji stays glued to the last word (never wraps
 * alone onto a new line) and is drawn a little smaller than big display type.
 */
export function EmojiText({ text, emojiClassName = "text-[0.62em]" }: { text: string; emojiClassName?: string }) {
  const { text: body, emoji } = splitTrailingEmoji(text);
  if (!emoji) return <>{text}</>;
  const cut = body.lastIndexOf(" ");
  const head = cut === -1 ? "" : body.slice(0, cut + 1);
  const last = cut === -1 ? body : body.slice(cut + 1);
  return (
    <>
      {head}
      <span className="whitespace-nowrap">
        {last}
        <span className={`ml-[0.25em] inline-block align-middle leading-none ${emojiClassName}`}>{emoji}</span>
      </span>
    </>
  );
}

/** Fade/slide content in once when it scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Chapter label + title + subtitle used at the top of every section. */
export function SectionHeading({
  chapter,
  title,
  subtitle,
  tone = "pink",
}: {
  chapter?: string;
  title: string;
  subtitle?: string;
  tone?: "pink" | "light";
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl px-2 text-center sm:mb-16">
      {chapter && (
        <Reveal>
          <span className="chip">
            <Heart className="h-3 w-3 fill-current" aria-hidden="true" />
            {chapter}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.1}>
        <h2
          className={`mt-5 font-display text-[clamp(2rem,6vw,3.6rem)] font-semibold leading-[1.08] ${
            tone === "pink" ? "text-plum" : "text-white glow-text-white"
          }`}
        >
          <EmojiText text={title} />
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.2}>
          <p className={`mt-4 font-hand text-xl sm:text-2xl ${tone === "pink" ? "text-deep" : "text-white/90"}`}>{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}

/** Elegant "— ♥ 24.12 ♥ —" separator between chapters. */
export function SectionDivider() {
  return (
    <motion.div
      aria-hidden="true"
      className="flex items-center justify-center gap-3 px-6 py-4 sm:gap-5"
      initial={{ opacity: 0, scaleX: 0.6 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: EASE }}
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-hot/60 sm:w-28" />
      <HeartShape size={12} color="#FFB6C1" />
      <span className="font-display text-lg font-semibold tracking-[0.3em] text-deep/70">24.12</span>
      <HeartShape size={12} color="#FFB6C1" />
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-hot/60 sm:w-28" />
    </motion.div>
  );
}

/**
 * Lazy image that fades in when loaded and shows a soft pink placeholder
 * (never a broken-image icon) if the file is missing.
 */
export function SmartImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}) {
  const ref = useRef<HTMLImageElement>(null);
  const [state, setState] = useState<"loading" | "ok" | "error">("loading");

  useEffect(() => {
    const img = ref.current;
    if (img?.complete) setState(img.naturalWidth > 0 ? "ok" : "error");
  }, [src]);

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-blush via-baby to-rose ${className}`}>
      {state !== "ok" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white/90">
          {state === "error" ? (
            <>
              <ImageOff className="h-7 w-7" aria-hidden="true" />
              <span className="px-3 text-center text-xs font-semibold">Add photo: {src.split("/").pop()}</span>
            </>
          ) : (
            <HeartShape size={30} color="#fff" className="animate-heartbeat opacity-80" />
          )}
        </div>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={ref}
        src={asset(src)}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        onLoad={() => setState("ok")}
        onError={() => setState("error")}
        className={`h-full w-full object-cover transition-[opacity,transform] duration-700 ${
          state === "ok" ? "opacity-100" : "opacity-0"
        } ${imgClassName}`}
      />
    </div>
  );
}
