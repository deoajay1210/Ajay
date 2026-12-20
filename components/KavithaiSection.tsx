"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Feather } from "lucide-react";
import { poems } from "@/data/poems";
import { kavithai } from "@/data/messages";
import FloatingHearts from "./FloatingHearts";
import { HeartShape } from "./Shapes";
import Typewriter from "./Typewriter";
import { optionalText, SectionHeading } from "./ui";

export default function KavithaiSection() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [skip, setSkip] = useState(false);
  const [done, setDone] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { once: true, amount: 0.45 });
  const poem = poems[index];

  const select = (i: number) => {
    if (i === index) return;
    setDir(i > index ? 1 : -1);
    setIndex(i);
    setSkip(false);
    setDone(false);
  };
  const step = (s: number) => select((index + s + poems.length) % poems.length);

  return (
    <section id="kavithai" className="relative overflow-hidden bg-animated-gradient px-4 py-24 sm:px-6 sm:py-32">
      <FloatingHearts hearts={12} sparkles={12} stars={8} seed={404} />

      <div className="relative mx-auto max-w-4xl">
        <SectionHeading chapter={optionalText(kavithai, "chapter")} title={kavithai.heading} subtitle={optionalText(kavithai, "subtitle")} />

        {/* Poem selector */}
        <div className="-mx-4 mb-8 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0">
          <div className="mx-auto flex w-max gap-2 sm:flex-wrap sm:justify-center md:w-auto" role="tablist" aria-label="Choose a kavithai">
            {poems.map((p, i) => (
              <button
                key={p.title}
                type="button"
                role="tab"
                aria-selected={i === index}
                onClick={() => select(i)}
                className={`relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                  i === index ? "text-white" : "bg-white/55 text-plum hover:bg-white"
                }`}
              >
                {i === index && (
                  <motion.span
                    layoutId="poem-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-hot to-deep shadow-[0_6px_20px_-6px_rgba(231,84,128,.8)]"
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                  />
                )}
                <span className="relative">
                  {String(i + 1).padStart(2, "0")} · {p.title} {p.emoji}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Poem card */}
        <div ref={cardRef} className="relative">
          <div
            className="pointer-events-none absolute -inset-4 rounded-[3rem] bg-gradient-to-br from-hot/30 via-rose/30 to-baby/40 blur-2xl"
            aria-hidden="true"
          />
          <AnimatePresence mode="wait" custom={dir}>
            <motion.article
              key={index}
              className="glass-strong relative cursor-pointer overflow-hidden rounded-[2.25rem] px-6 py-10 sm:px-14 sm:py-14"
              onClick={() => setSkip(true)}
              initial={{ opacity: 0, x: dir * 60, rotateY: dir * 8 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              exit={{ opacity: 0, x: dir * -60, rotateY: dir * -8 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              aria-roledescription="poem"
            >
              {/* decorative corners */}
              <HeartShape size={26} color="#FFB6C1" className="absolute left-5 top-5 opacity-70" />
              <HeartShape size={18} color="#FF69B4" className="absolute bottom-6 right-6 animate-heartbeat opacity-70" />
              <span
                className="pointer-events-none absolute -right-6 -top-10 select-none font-display text-[9rem] font-bold leading-none text-hot/10"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="relative text-center">
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-deep/70">
                  Kavithai {String(index + 1).padStart(2, "0")} / {String(poems.length).padStart(2, "0")} · {poem.theme}
                </p>
                <h3 className="mt-3 font-script text-[clamp(2.6rem,8vw,4.25rem)] leading-tight text-gradient">{poem.title}</h3>
                <div className="mx-auto mt-3 flex items-center justify-center gap-3" aria-hidden="true">
                  <span className="h-px w-10 bg-hot/50" />
                  <Feather className="h-4 w-4 text-deep/70" />
                  <span className="h-px w-10 bg-hot/50" />
                </div>
              </div>

              <Typewriter
                key={index}
                lines={poem.lines}
                start={inView}
                skip={skip}
                onDone={() => setDone(true)}
                className="relative mt-8 space-y-3 text-center"
                lineClassName="font-hand text-[1.35rem] leading-snug text-plum glow-soft sm:text-[1.7rem]"
              />

              <p className={`relative mt-8 text-center text-xs text-plum/60 transition-opacity duration-500 ${done ? "opacity-0" : "opacity-100"}`}>
                tap the poem to reveal it all
              </p>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Prev / next */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button type="button" className="btn-soft" onClick={() => step(-1)} aria-label="Previous kavithai">
            <ChevronLeft className="h-5 w-5" /> <span className="hidden sm:inline">Previous</span>
          </button>
          <div className="flex gap-1.5" aria-hidden="true">
            {poems.map((_, i) => (
              <span
                key={i}
                className={`h-2 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-deep" : "w-2 bg-deep/25"}`}
              />
            ))}
          </div>
          <button type="button" className="btn-soft" onClick={() => step(1)} aria-label="Next kavithai">
            <span className="hidden sm:inline">Next</span> <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
