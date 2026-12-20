"use client";

import { motion } from "motion/react";
import { useEffect } from "react";
import { intro } from "@/data/messages";
import DateDisplay from "./DateDisplay";
import FloatingHearts from "./FloatingHearts";
import { splitTrailingEmoji } from "./ui";

/** The cinematic "Welcome" moment between the PIN screen and the site. */
export default function IntroScreen({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = window.setTimeout(onDone, 4200);
    return () => window.clearTimeout(t);
  }, [onDone]);

  const { text, emoji } = splitTrailingEmoji(intro.welcome);
  const words = text.split(" ");

  return (
    <motion.div
      key="intro"
      role="dialog"
      aria-label={intro.welcome}
      className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-blush via-baby to-rose px-6 text-center"
      onClick={onDone}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.12, filter: "blur(10px)" }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="absolute h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,.9),rgba(255,192,203,0)_60%)]"
        initial={{ scale: 0.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        aria-hidden="true"
      />
      <FloatingHearts hearts={16} sparkles={18} petals={10} seed={7} />

      <motion.div
        className="relative"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <DateDisplay size="lg" />
      </motion.div>

      <h1 className="relative mt-10 max-w-3xl font-script text-[clamp(2.2rem,7vw,4.5rem)] leading-tight text-deep glow-text">
        {words.map((w, i) => (
          <motion.span
            key={i}
            className="mr-[0.25em] inline-block"
            initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 1 + i * 0.14, duration: 0.7 }}
          >
            {w}
            {i === words.length - 1 && emoji && (
              <span className="ml-[0.25em] inline-block align-middle text-[0.5em] leading-none">{emoji}</span>
            )}
          </motion.span>
        ))}
      </h1>

      <motion.p
        className="relative mt-8 text-xs font-semibold uppercase tracking-[0.35em] text-plum/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6 }}
      >
        {intro.hint}
      </motion.p>
    </motion.div>
  );
}
