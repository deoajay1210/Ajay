"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { memories } from "@/data/memories";
import { timeline } from "@/data/messages";
import FloatingHearts from "./FloatingHearts";
import { HeartShape } from "./Shapes";
import { optionalText, SectionHeading, SmartImage } from "./ui";

export default function MemoryTimeline() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });

  return (
    <section id="memories" className="relative overflow-hidden bg-animated-gradient px-4 py-24 sm:px-6 sm:py-32">
      <FloatingHearts hearts={12} petals={6} sparkles={10} seed={606} />

      <div className="relative mx-auto max-w-5xl">
        <SectionHeading chapter={optionalText(timeline, "chapter")} title={timeline.heading} subtitle={timeline.subtitle} />

        <ol ref={listRef} className="relative">
          {/* the line */}
          <div className="absolute bottom-0 left-5 top-0 w-[3px] -translate-x-1/2 rounded-full bg-white/70 md:left-1/2" aria-hidden="true" />
          <motion.div
            className="absolute bottom-0 left-5 top-0 w-[3px] origin-top -translate-x-1/2 rounded-full bg-gradient-to-b from-hot via-deep to-hot shadow-[0_0_14px_rgba(255,105,180,.8)] md:left-1/2"
            style={{ scaleY: progress }}
            aria-hidden="true"
          />

          {memories.map((m, i) => {
            const right = i % 2 === 1;
            return (
              <li key={m.title + i} className="relative mb-14 pl-14 last:mb-0 md:mb-20 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
                {/* heart node */}
                <motion.span
                  className="absolute left-5 top-6 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-white shadow-[0_0_0_4px_rgba(255,182,193,.6),0_0_20px_rgba(255,105,180,.6)] md:left-1/2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 14 }}
                  aria-hidden="true"
                >
                  <HeartShape size={18} color="#E75480" className="animate-heartbeat" />
                </motion.span>

                <motion.article
                  className={`glass group relative overflow-hidden rounded-3xl ${right ? "md:col-start-2" : "md:col-start-1"}`}
                  initial={{ opacity: 0, x: right ? 60 : -60, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -6 }}
                >
                  {m.image ? (
                    <div className="relative">
                      <SmartImage src={m.image} alt={m.title} className="aspect-[16/10] w-full" imgClassName="group-hover:scale-105" />
                      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-deep shadow">
                        {m.emoji} {m.date}
                      </span>
                    </div>
                  ) : (
                    <>
                      {/* soft glow + chapter number instead of a photo */}
                      <div
                        className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-hot/25 blur-3xl transition-opacity duration-500 group-hover:opacity-80"
                        aria-hidden="true"
                      />
                      <span
                        className="pointer-events-none absolute right-5 top-1 select-none font-display text-7xl font-bold leading-none text-hot/15 sm:text-8xl"
                        aria-hidden="true"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="relative flex items-center gap-4 px-6 pt-6 sm:px-7 sm:pt-7">
                        <span
                          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-white to-blush text-[1.7rem] shadow-[0_0_0_2px_rgba(255,105,180,.35),0_10px_24px_-8px_rgba(231,84,128,.6)] transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-110"
                          aria-hidden="true"
                        >
                          {m.emoji}
                        </span>
                        <span className="text-[0.68rem] font-bold uppercase leading-snug tracking-[0.2em] text-deep">{m.date}</span>
                      </div>
                    </>
                  )}
                  <div className="relative p-6 sm:p-7">
                    <h3 className="font-display text-2xl font-semibold leading-tight text-plum sm:text-[1.7rem]">{m.title}</h3>
                    {m.caption && <p className="mt-2 text-[0.95rem] leading-relaxed text-plum/80">{m.caption}</p>}
                    {!m.message ? null : m.image ? (
                      <p className="mt-4 border-l-2 border-hot/50 pl-4 font-hand text-xl leading-snug text-deep">{m.message}</p>
                    ) : (
                      <blockquote className="relative mt-5 rounded-2xl bg-white/60 px-5 pb-4 pt-6 shadow-[inset_0_0_0_1px_rgba(255,105,180,.2)]">
                        <span
                          className="absolute -top-3 left-4 font-display text-5xl leading-none text-hot"
                          aria-hidden="true"
                        >
                          “
                        </span>
                        <p className="font-hand text-xl leading-snug text-deep">{m.message}</p>
                      </blockquote>
                    )}
                  </div>
                </motion.article>
              </li>
            );
          })}
        </ol>

        <motion.p
          className="mt-16 text-center font-hand text-2xl text-deep"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          …and a lifetime of chapters still to come. 💗
        </motion.p>
      </div>
    </section>
  );
}
