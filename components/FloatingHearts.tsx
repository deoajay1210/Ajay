"use client";

import { useMemo } from "react";
import { range, seeded } from "@/lib/random";
import { ButterflyShape, HeartShape, PetalShape, SparkleShape } from "./Shapes";

type Props = {
  hearts?: number;
  petals?: number;
  butterflies?: number;
  sparkles?: number;
  stars?: number;
  seed?: number;
  /** Colour set for hearts: "pink" on light backgrounds, "light" on dark ones. */
  tone?: "pink" | "light";
  className?: string;
};

const PINK_HEARTS = ["#FF69B4", "#E75480", "#FFB6C1", "#FFC0CB", "#FF8FC7"];
const LIGHT_HEARTS = ["#FFFFFF", "#FFE4EC", "#FFC0CB", "#FFB6C1"];
const FLIGHTS = ["fly-a", "fly-b", "fly-c"];

/**
 * Lightweight ambient layer. Every particle is a CSS animation on transform/opacity
 * (GPU-friendly). Half of them are hidden on phones, and the whole layer is hidden
 * when the visitor prefers reduced motion.
 */
export default function FloatingHearts({
  hearts = 10,
  petals = 0,
  butterflies = 0,
  sparkles = 8,
  stars = 0,
  seed = 1,
  tone = "pink",
  className = "",
}: Props) {
  const items = useMemo(() => {
    const rand = seeded(seed);
    const palette = tone === "pink" ? PINK_HEARTS : LIGHT_HEARTS;
    const extra = (i: number, total: number) => (i >= Math.ceil(total / 2) ? " p-extra" : "");
    return {
      hearts: Array.from({ length: hearts }, (_, i) => ({
        key: `h${i}`,
        cls: extra(i, hearts),
        left: range(rand, 2, 96),
        size: range(rand, 12, 30),
        dur: range(rand, 12, 24),
        delay: -range(rand, 0, 24),
        swayDur: range(rand, 2.5, 5),
        color: palette[Math.floor(rand() * palette.length)],
        opacity: range(rand, 0.35, 0.85),
      })),
      petals: Array.from({ length: petals }, (_, i) => ({
        key: `p${i}`,
        cls: extra(i, petals),
        left: range(rand, 0, 98),
        size: range(rand, 14, 26),
        dur: range(rand, 14, 26),
        delay: -range(rand, 0, 26),
        swayDur: range(rand, 2.8, 5.5),
        opacity: range(rand, 0.55, 0.95),
      })),
      butterflies: Array.from({ length: butterflies }, (_, i) => ({
        key: `b${i}`,
        cls: extra(i, butterflies),
        flight: FLIGHTS[i % FLIGHTS.length],
        size: range(rand, 26, 40),
        dur: range(rand, 26, 40),
        delay: -range(rand, 0, 30),
      })),
      sparkles: Array.from({ length: sparkles }, (_, i) => ({
        key: `s${i}`,
        cls: extra(i, sparkles),
        left: range(rand, 2, 97),
        top: range(rand, 3, 95),
        size: range(rand, 8, 18),
        dur: range(rand, 2.2, 4.5),
        delay: -range(rand, 0, 4),
        color: rand() > 0.5 ? "#FFFFFF" : "#FF69B4",
      })),
      stars: Array.from({ length: stars }, (_, i) => ({
        key: `t${i}`,
        cls: extra(i, stars),
        left: range(rand, 1, 99),
        top: range(rand, 1, 99),
        size: range(rand, 2, 4.5),
        dur: range(rand, 2, 5),
        delay: -range(rand, 0, 5),
      })),
    };
  }, [hearts, petals, butterflies, sparkles, stars, seed, tone]);

  return (
    <div className={`ambient ${className}`} aria-hidden="true">
      {items.stars.map((s) => (
        <span
          key={s.key}
          className={`p-twinkle rounded-full bg-white${s.cls}`}
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            boxShadow: "0 0 8px 2px rgba(255,255,255,.8)",
            animationDuration: `${s.dur}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}

      {items.sparkles.map((s) => (
        <span
          key={s.key}
          className={`p-twinkle${s.cls}`}
          style={{ left: `${s.left}%`, top: `${s.top}%`, animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s` }}
        >
          <SparkleShape size={s.size} color={s.color} style={{ filter: "drop-shadow(0 0 4px rgba(255,105,180,.7))" }} />
        </span>
      ))}

      {items.hearts.map((h) => (
        <div
          key={h.key}
          className={`p-track p-rise${h.cls}`}
          style={{ left: `${h.left}%`, animationDuration: `${h.dur}s`, animationDelay: `${h.delay}s` }}
        >
          <div className="p-sway" style={{ animationDuration: `${h.swayDur}s`, opacity: h.opacity }}>
            <HeartShape size={h.size} color={h.color} />
          </div>
        </div>
      ))}

      {items.petals.map((p) => (
        <div
          key={p.key}
          className={`p-track p-fall${p.cls}`}
          style={{ left: `${p.left}%`, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s` }}
        >
          <div className="p-sway" style={{ animationDuration: `${p.swayDur}s`, opacity: p.opacity }}>
            <PetalShape size={p.size} />
          </div>
        </div>
      ))}

      {items.butterflies.map((b) => (
        <div
          key={b.key}
          className={`p-fly${b.cls}`}
          style={{ animation: `${b.flight} ${b.dur}s ease-in-out ${b.delay}s infinite alternate` }}
        >
          <ButterflyShape size={b.size} style={{ filter: "drop-shadow(0 4px 6px rgba(231,84,128,.35))" }} />
        </div>
      ))}
    </div>
  );
}
