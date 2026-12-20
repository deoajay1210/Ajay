"use client";

import { motion } from "motion/react";
import { SITE } from "@/data/config";
import { dateIdentity } from "@/data/messages";
import { HeartShape, SparkleShape } from "./Shapes";

type Size = "sm" | "md" | "lg" | "xl";

const SIZES: Record<Size, string> = {
  sm: "text-2xl",
  md: "text-6xl sm:text-7xl",
  lg: "text-[clamp(4.5rem,17vw,9.5rem)]",
  xl: "text-[clamp(5.5rem,24vw,15rem)]",
};

type Props = {
  size?: Size;
  tone?: "pink" | "light";
  taglines?: boolean;
  decorations?: boolean;
  className?: string;
};

/**
 * The 24.12 brand mark. The full stop is a tiny beating heart —
 * screen readers still hear "24.12".
 */
export default function DateDisplay({
  size = "md",
  tone = "pink",
  taglines = false,
  decorations = true,
  className = "",
}: Props) {
  const textCls = tone === "pink" ? "text-gradient" : "text-gradient-light";
  const glow =
    tone === "pink"
      ? "drop-shadow(0 0 18px rgba(255,105,180,.45)) drop-shadow(0 6px 30px rgba(231,84,128,.25))"
      : "drop-shadow(0 0 16px rgba(255,255,255,.7)) drop-shadow(0 0 40px rgba(255,105,180,.75))";
  const heartColor = tone === "pink" ? "#E75480" : "#FFFFFF";

  return (
    <div className={`relative inline-flex flex-col items-center text-center ${className}`}>
      {decorations && size !== "sm" && (
        <div className="pointer-events-none absolute -inset-6 sm:-inset-10" aria-hidden="true">
          <HeartShape size={22} color={tone === "pink" ? "#FF69B4" : "#fff"} className="animate-float absolute left-0 top-2 opacity-80" />
          <HeartShape
            size={16}
            color={tone === "pink" ? "#FFB6C1" : "#FFE4EC"}
            className="animate-float absolute right-2 top-0 opacity-90 [animation-delay:-2s]"
          />
          <HeartShape
            size={14}
            color={tone === "pink" ? "#E75480" : "#fff"}
            className="animate-float absolute bottom-6 right-0 opacity-70 [animation-delay:-4s]"
          />
          <span className="p-twinkle left-[12%] bottom-2" style={{ animationDuration: "3s" }}>
            <SparkleShape size={14} color={tone === "pink" ? "#FF69B4" : "#fff"} />
          </span>
          <span className="p-twinkle right-[18%] top-[30%]" style={{ animationDuration: "3.6s", animationDelay: "-1.2s" }}>
            <SparkleShape size={18} color="#fff" />
          </span>
        </div>
      )}

      <motion.p
        aria-label={`${SITE.dateMark.left}.${SITE.dateMark.right}`}
        className={`relative flex items-end font-display font-semibold leading-[0.85] tracking-tight ${SIZES[size]}`}
        style={{ filter: glow }}
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className={textCls} aria-hidden="true">
          {SITE.dateMark.left}
        </span>
        <span className="mx-[0.04em] mb-[0.1em] inline-flex animate-heartbeat" aria-hidden="true">
          <HeartShape color={heartColor} className="h-[0.2em] w-[0.2em]" />
        </span>
        <span className={textCls} aria-hidden="true">
          {SITE.dateMark.right}
        </span>
      </motion.p>

      {taglines && (
        <motion.div
          className="mt-6 space-y-2 px-4"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.3 }}
        >
          <p className={`font-display text-xl italic sm:text-2xl ${tone === "pink" ? "text-plum" : "text-white"}`}>
            {dateIdentity.tagline}
          </p>
          <p
            className={`text-xs font-semibold uppercase tracking-[0.28em] sm:text-sm ${
              tone === "pink" ? "text-deep/80" : "text-white/85"
            }`}
          >
            {dateIdentity.subTagline}
          </p>
        </motion.div>
      )}
    </div>
  );
}
