"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ChevronDown } from "lucide-react";
import { hero } from "@/data/messages";
import FloatingHearts from "./FloatingHearts";
import { HeartShape } from "./Shapes";
import { EmojiText, optionalText } from "./ui";

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const fgY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const fgOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const topWords = hero.headingTop.split(" ");
  const eyebrow = optionalText(hero, "eyebrow");

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-dreamy px-5 pb-24 pt-28"
    >
      {/* Soft moving light */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="blob left-[-15%] top-[5%] h-[40vmax] w-[40vmax] bg-baby" />
        <div className="blob right-[-15%] top-[30%] h-[45vmax] w-[45vmax] bg-hot/30 [animation-delay:-7s]" />
        <div className="blob bottom-[-20%] left-[25%] h-[40vmax] w-[40vmax] bg-rose/70 [animation-delay:-13s]" />
      </div>

      {/* Massive 24.12 in the background, with parallax */}
      <motion.div
        className="pointer-events-none absolute inset-0 flex select-none items-center justify-center"
        style={{ y: bgY, scale: bgScale }}
        aria-hidden="true"
      >
        <motion.span
          className="font-display text-[34vw] font-bold leading-none tracking-tighter text-transparent lg:text-[26vw]"
          style={{
            WebkitTextStroke: "2px rgba(255,105,180,.35)",
            backgroundImage: "linear-gradient(180deg, rgba(255,255,255,.65), rgba(255,182,193,.25))",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        >
          24.12
        </motion.span>
      </motion.div>

      <FloatingHearts hearts={12} petals={14} butterflies={3} sparkles={14} stars={12} seed={101} />

      <motion.div className="relative z-10 mx-auto max-w-4xl text-center" style={{ y: fgY, opacity: fgOpacity }}>
        {eyebrow && (
          <motion.span
            className="chip mb-8"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <HeartShape size={11} color="#E75480" /> {eyebrow} <HeartShape size={11} color="#E75480" />
          </motion.span>
        )}

        <h1>
          <span className="block font-display text-[clamp(2.4rem,8vw,5.5rem)] font-semibold leading-[1.02] text-plum">
            {topWords.map((w, i) => (
              <motion.span
                key={i}
                className="mr-[0.22em] inline-block"
                initial={{ opacity: 0, y: 40, rotateX: -60 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.9, delay: 0.5 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </motion.span>
            ))}
          </span>
          <motion.span
            className="mt-2 block font-script text-[clamp(3rem,11vw,7.5rem)] leading-[1.1] text-gradient"
            initial={{ opacity: 0, scale: 0.85, filter: "blur(12px) drop-shadow(0 0 0px rgba(255,105,180,0))" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px) drop-shadow(0 0 22px rgba(255,105,180,.45))" }}
            transition={{ duration: 1.3, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
          >
            <EmojiText text={hero.headingBottom} emojiClassName="text-[0.45em]" />
          </motion.span>
        </h1>

        <motion.p
          className="mx-auto mt-8 max-w-2xl font-display text-[clamp(1.2rem,3.2vw,1.75rem)] italic leading-relaxed text-plum/90"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.6 }}
        >
          {hero.subtitle}
        </motion.p>

        {/* Scroll indicator (in the flow, so it never collides with the text) */}
        <motion.a
          href="#gallery"
          className="mt-10 inline-flex flex-col items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-deep"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 0.8 }}
        >
          {/* <span className="font-hand text-lg">{hero.scroll.replace("↓", "").trim()}</span> */}
          <span className="flex h-10 w-6 justify-center rounded-full border-2 border-deep/50 pt-1.5" aria-hidden="true">
            <span className="h-2 w-1 animate-bounce-soft rounded-full bg-deep" />
          </span>
          <ChevronDown className="h-4 w-4 animate-bounce-soft" aria-hidden="true" />
        </motion.a>
      </motion.div>
    </section>
  );
}
