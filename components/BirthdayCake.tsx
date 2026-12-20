"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cake } from "@/data/messages";
import { celebrate, centerOf } from "@/lib/confetti";
import FloatingHearts from "./FloatingHearts";
import { HeartShape, SparkleShape } from "./Shapes";
import { optionalText, SectionHeading } from "./ui";

type Phase = "lit" | "wishing" | "blown";

const CANDLES = [116, 138, 160, 182, 204];

/** Wavy cream frosting with drips along the top edge of a tier. */
function frosting(x: number, y: number, w: number, n: number) {
  const seg = w / n;
  let d = `M${x} ${y} H${x + w} V${y + 8}`;
  for (let i = n - 1; i >= 0; i--) {
    const x0 = x + seg * (i + 1);
    const x1 = x + seg * i;
    const depth = i % 2 === 0 ? 22 : 12;
    d += ` C${x0} ${y + depth} ${x1} ${y + depth} ${x1} ${y + 8}`;
  }
  return `${d} Z`;
}

function Cake({ phase }: { phase: Phase }) {
  const lit = phase !== "blown";
  return (
    <svg viewBox="0 0 320 340" className="h-auto w-full" role="img" aria-label="A pink three-layer birthday cake with candles">
      <defs>
        <linearGradient id="tier1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFB6C1" />
          <stop offset="1" stopColor="#F784AE" />
        </linearGradient>
        <linearGradient id="tier2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFC9D6" />
          <stop offset="1" stopColor="#FF9EC4" />
        </linearGradient>
        <linearGradient id="tier3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF0F5" />
          <stop offset="1" stopColor="#FFC0CB" />
        </linearGradient>
        <linearGradient id="flameG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF7D6" />
          <stop offset=".45" stopColor="#FFD166" />
          <stop offset="1" stopColor="#FF6FA8" />
        </linearGradient>
        <radialGradient id="flameGlow">
          <stop offset="0" stopColor="#FFE9A8" stopOpacity=".9" />
          <stop offset="1" stopColor="#FF69B4" stopOpacity="0" />
        </radialGradient>
        <pattern id="stripes" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <rect width="8" height="8" fill="#FF69B4" />
          <rect width="3" height="8" fill="#fff" />
        </pattern>
      </defs>

      {/* plate */}
      <ellipse cx="160" cy="320" rx="148" ry="16" fill="#E75480" opacity=".18" />
      <ellipse cx="160" cy="314" rx="144" ry="14" fill="#fff" />
      <ellipse cx="160" cy="312" rx="132" ry="9" fill="#FFF0F5" />

      {/* bottom tier */}
      <rect x="40" y="218" width="240" height="94" rx="14" fill="url(#tier1)" />
      <path d={frosting(40, 218, 240, 10)} fill="#FFF0F5" />
      {Array.from({ length: 11 }, (_, i) => (
        <circle key={`pb${i}`} cx={52 + i * 21.6} cy="300" r="4.2" fill="#fff" opacity=".9" />
      ))}
      {[70, 120, 200, 250, 95, 225].map((cx, i) => (
        <g key={`hb${i}`} transform={`translate(${cx - 7} ${258 + (i % 2) * 14}) scale(.6)`}>
          <path
            fill={i % 2 ? "#fff" : "#E75480"}
            opacity=".85"
            d="M12 21.2s-7.6-4.6-10.1-9.4C.4 8.6 2.2 4.6 5.9 4.2c2.2-.2 4 .9 6.1 3.2 2.1-2.3 3.9-3.4 6.1-3.2 3.7.4 5.5 4.4 4 7.6-2.5 4.8-10.1 9.4-10.1 9.4z"
          />
        </g>
      ))}

      {/* middle tier */}
      <rect x="70" y="150" width="180" height="76" rx="12" fill="url(#tier2)" />
      <path d={frosting(70, 150, 180, 8)} fill="#fff" />
      <rect x="118" y="178" width="84" height="34" rx="17" fill="#fff" opacity=".92" />
      <text
        x="160"
        y="202"
        textAnchor="middle"
        fontFamily="var(--font-cormorant), Georgia, serif"
        fontWeight="700"
        fontSize="22"
        fill="#E75480"
        letterSpacing="1"
      >
        24.12
      </text>

      {/* top tier */}
      <rect x="100" y="95" width="120" height="62" rx="10" fill="url(#tier3)" />
      <path d={frosting(100, 95, 120, 6)} fill="#FF8FC0" />
      {[112, 130, 148, 166, 184, 202].map((cx, i) => (
        <circle key={`sp${i}`} cx={cx + 3} cy={138 + (i % 2) * 7} r="2.4" fill={i % 2 ? "#E75480" : "#FF69B4"} />
      ))}

      {/* candles */}
      {CANDLES.map((x, i) => (
        <g key={x}>
          <rect x={x - 4} y="58" width="8" height="40" rx="2.5" fill="url(#stripes)" />
          <line x1={x} y1="58" x2={x} y2="51" stroke="#5a2a3f" strokeWidth="1.6" strokeLinecap="round" />
          {lit && (
            <g>
              <circle cx={x} cy="40" r="18" fill="url(#flameGlow)" className="flame" style={{ animationDelay: `${-i * 0.23}s` }} />
              <path
                d={`M${x} 26 C${x + 7} 36 ${x + 7} 44 ${x} 52 C${x - 7} 44 ${x - 7} 36 ${x} 26 Z`}
                fill="url(#flameG)"
                className={phase === "wishing" ? "flame flame-strong" : "flame"}
                style={{ animationDelay: `${-i * 0.17}s` }}
              />
              <path
                d={`M${x} 38 C${x + 3} 43 ${x + 3} 47 ${x} 51 C${x - 3} 47 ${x - 3} 43 ${x} 38 Z`}
                fill="#fff"
                opacity=".85"
              />
            </g>
          )}
          {!lit &&
            [0, 1, 2].map((k) => (
              <circle
                key={k}
                cx={x}
                cy={48 - k * 4}
                r={3 + k}
                fill="#d9c2cc"
                className="smoke-puff"
                style={{ animationDelay: `${k * 0.25 + i * 0.08}s`, opacity: 0 }}
              />
            ))}
        </g>
      ))}
    </svg>
  );
}

export default function BirthdayCake() {
  const [phase, setPhase] = useState<Phase>("lit");
  const cakeRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const wish = () => {
    if (phase === "blown") {
      setPhase("lit");
      return;
    }
    if (phase !== "lit") return;
    setPhase("wishing");
    timer.current = window.setTimeout(() => {
      setPhase("blown");
      celebrate(centerOf(cakeRef.current));
    }, 1800);
  };

  return (
    <section id="cake" className="relative overflow-hidden bg-dreamy px-4 py-24 sm:px-6 sm:py-32">
      <FloatingHearts hearts={10} sparkles={14} stars={8} seed={707} />

      <div className="relative mx-auto max-w-3xl text-center">
        <SectionHeading chapter={optionalText(cake, "chapter")} title={cake.heading} subtitle={cake.subtitle} />

        <motion.div
          ref={cakeRef}
          className="relative mx-auto w-[min(86vw,22rem)]"
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className={`absolute inset-x-0 top-[-8%] mx-auto h-2/3 w-3/4 rounded-full blur-3xl transition-colors duration-1000 ${
              phase === "blown" ? "bg-hot/20" : "bg-[#FFD9A8]/60"
            }`}
            aria-hidden="true"
          />
          <span className="p-twinkle -left-2 top-1/4" style={{ animationDuration: "2.8s" }} aria-hidden="true">
            <SparkleShape size={20} color="#FF69B4" />
          </span>
          <span className="p-twinkle -right-1 top-[12%]" style={{ animationDuration: "3.4s", animationDelay: "-1s" }} aria-hidden="true">
            <SparkleShape size={16} color="#FFB6C1" />
          </span>
          <span className="p-twinkle right-4 top-[60%]" style={{ animationDuration: "3s", animationDelay: "-2s" }} aria-hidden="true">
            <SparkleShape size={14} color="#E75480" />
          </span>
          <div className="relative">
            <Cake phase={phase} />
          </div>

          {/* hearts floating up from the cake after the wish */}
          <AnimatePresence>
            {phase === "blown" &&
              Array.from({ length: 10 }, (_, i) => (
                <motion.span
                  key={`fly${i}`}
                  className="pointer-events-none absolute left-1/2 top-1/3"
                  initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                  animate={{ opacity: [0, 1, 0], x: (i - 4.5) * 26, y: -160 - (i % 3) * 40, scale: 1, rotate: (i - 5) * 8 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 2.4, delay: i * 0.08, ease: "easeOut" }}
                  aria-hidden="true"
                >
                  <HeartShape size={22 + (i % 3) * 6} color={i % 2 ? "#FF69B4" : "#E75480"} />
                </motion.span>
              ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-6 min-h-[2.5rem]" aria-live="polite">
          <AnimatePresence mode="wait">
            {phase === "wishing" && (
              <motion.p
                key="w"
                className="font-hand text-2xl text-deep"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                {cake.wishing}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <button type="button" className="btn-love mt-2 text-lg" onClick={wish} disabled={phase === "wishing"}>
          {phase === "blown" ? cake.relight : cake.button}
        </button>

        <AnimatePresence>
          {phase === "blown" && (
            <motion.div
              className="glass-strong glow-border relative mx-auto mt-10 max-w-2xl overflow-hidden rounded-[2rem] px-6 py-10 sm:px-10"
              initial={{ opacity: 0, y: 30, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.4 }}
            >
              <HeartShape size={30} color="#E75480" className="mx-auto mb-4 animate-heartbeat" />
              <p className="font-hand text-[1.45rem] leading-relaxed text-plum glow-text sm:text-[1.75rem]">{cake.message}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
