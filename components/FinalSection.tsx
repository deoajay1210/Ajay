"use client";

import { motion } from "motion/react";
import { ArrowUp, PartyPopper } from "lucide-react";
import { finale, footer } from "@/data/messages";
import { celebrate } from "@/lib/confetti";
import DateDisplay from "./DateDisplay";
import FloatingHearts from "./FloatingHearts";
import { HeartShape } from "./Shapes";
import { EmojiText } from "./ui";

export default function FinalSection() {
  return (
    <>
      <section
        id="forever"
        className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5 py-28 text-center text-white"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255,192,203,.55), transparent 60%), linear-gradient(170deg, #FF8FC0 0%, #E75480 45%, #B9446F 75%, #8B3A62 100%)",
        }}
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="blob left-[-10%] top-[10%] h-[40vmax] w-[40vmax] bg-hot/50" />
          <div className="blob bottom-[-10%] right-[-10%] h-[45vmax] w-[45vmax] bg-plum/60 [animation-delay:-8s]" />
        </div>
        <FloatingHearts hearts={16} petals={16} sparkles={16} stars={18} tone="light" seed={909} />

        <div className="relative z-10 mx-auto max-w-3xl">
          <DateDisplay size="xl" tone="light" />

          <motion.h2
            className="mt-8 font-display text-[clamp(1.9rem,5.5vw,3.3rem)] font-semibold leading-tight glow-text-white"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            {/* <EmojiText text={finale.heading} /> */}
          </motion.h2>

          <motion.p
            className="mt-4 font-script text-[clamp(2.4rem,8vw,4.5rem)] leading-tight text-gradient-light"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.6 }}
          >
            {finale.subheading}
          </motion.p>

          <div className="mx-auto mt-10 max-w-2xl space-y-4">
            {finale.lines.map((line, i) => (
              <motion.p
                key={i}
                className="font-display text-[clamp(1.2rem,3.4vw,1.65rem)] italic leading-relaxed text-white/95"
                initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.9, delay: 0.2 + i * 0.25 }}
              >
                {line}
              </motion.p>
            ))}
          </div>

          <motion.p
            className="mt-10 font-hand text-[clamp(1.8rem,5.5vw,2.8rem)] font-bold leading-tight glow-text-white"
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ type: "spring", stiffness: 90, damping: 12, delay: 0.4 }}
          >
            <EmojiText text={finale.closing} />
          </motion.p>

          <motion.div
            className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <button
              type="button"
              className="inline-flex min-h-[3.25rem] items-center gap-2 rounded-full bg-white px-7 text-lg font-bold text-deep shadow-[0_10px_30px_-8px_rgba(139,58,98,.7),0_0_30px_rgba(255,255,255,.45)] transition-transform hover:-translate-y-0.5 active:scale-95"
              onClick={() => celebrate()}
            >
              <PartyPopper className="h-5 w-5" aria-hidden="true" /> {finale.celebrate.replace("🎉", "").trim()} 🎉
            </button>
            <button
              type="button"
              className="inline-flex min-h-[3.25rem] items-center gap-2 rounded-full border border-white/60 bg-white/15 px-6 font-semibold text-white backdrop-blur transition-colors hover:bg-white/25"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <ArrowUp className="h-5 w-5" aria-hidden="true" /> {finale.restart}
            </button>
          </motion.div>
        </div>
      </section>

      <footer className="relative bg-plum px-5 py-10 text-center text-white/85">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-3">
          <HeartShape size={22} color="#FF69B4" className="animate-heartbeat" />
          <p className="font-hand text-xl">{footer.line}</p>
          <p className="font-display text-sm font-semibold tracking-[0.4em] text-rose">{footer.mark}</p>
        </div>
      </footer>
    </>
  );
}
