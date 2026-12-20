"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { CalendarHeart, Cake } from "lucide-react";
import { SITE } from "@/data/config";
import { countdown } from "@/data/messages";
import { celebrate, centerOf } from "@/lib/confetti";
import DateDisplay from "./DateDisplay";
import FloatingHearts from "./FloatingHearts";
import { EmojiText, optionalText, SectionHeading } from "./ui";

type State =
  | { mode: "counting"; days: number; hours: number; minutes: number; seconds: number }
  | { mode: "today" }
  | { mode: "after" };

/** How many days after the birthday we keep celebrating before counting to next year. */
const CELEBRATION_DAYS = 7;

function compute(now: Date, forceToday: boolean): State {
  if (forceToday) return { mode: "today" };
  const { month, day } = SITE.birthday;
  const y = now.getFullYear();
  const thisYear = new Date(y, month - 1, day, 0, 0, 0, 0);
  const endOfDay = new Date(y, month - 1, day + 1, 0, 0, 0, 0);

  if (now >= thisYear && now < endOfDay) return { mode: "today" };

  const celebrationEnd = new Date(y, month - 1, day + 1 + CELEBRATION_DAYS, 0, 0, 0, 0);
  if (now >= endOfDay && now < celebrationEnd) return { mode: "after" };

  const target = now < thisYear ? thisYear : new Date(y + 1, month - 1, day, 0, 0, 0, 0);
  let diff = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000));
  const days = Math.floor(diff / 86400);
  diff -= days * 86400;
  const hours = Math.floor(diff / 3600);
  diff -= hours * 3600;
  const minutes = Math.floor(diff / 60);
  return { mode: "counting", days, hours, minutes, seconds: diff - minutes * 60 };
}

function Unit({ value, label }: { value: number; label: string }) {
  const text = String(value).padStart(2, "0");
  return (
    <div className="glass glow-border group relative flex flex-col items-center overflow-hidden rounded-3xl px-2 py-6 sm:py-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/60 to-transparent" aria-hidden="true" />
      <div className="relative flex h-[1.1em] overflow-hidden font-display text-[clamp(2.6rem,9vw,4.75rem)] font-bold leading-none text-deep">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={text}
            initial={{ y: "100%", opacity: 0, filter: "blur(4px)" }}
            animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
            exit={{ y: "-100%", opacity: 0, filter: "blur(4px)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="block tabular-nums"
          >
            {text}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="relative mt-3 text-[0.68rem] font-bold uppercase tracking-[0.3em] text-plum/70 sm:text-xs">{label}</span>
    </div>
  );
}

function CelebrationCard({ today }: { today: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (inView) celebrate(centerOf(ref.current));
  }, [inView]);

  return (
    <motion.div
      ref={ref}
      className="glass-strong glow-border relative mx-auto max-w-3xl overflow-hidden rounded-[2.5rem] px-6 py-14 text-center sm:px-12"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 120, damping: 14 }}
    >
      <FloatingHearts hearts={10} sparkles={14} seed={203} />
      <motion.div
        className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-hot to-deep text-white shadow-[0_10px_30px_-5px_rgba(231,84,128,.7)]"
        animate={{ rotate: [0, -8, 8, -4, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1 }}
      >
        <Cake className="h-10 w-10" aria-hidden="true" />
      </motion.div>
      <h2 className="relative font-display text-[clamp(1.9rem,5.5vw,3.4rem)] font-bold leading-tight text-gradient">
        <EmojiText text={today ? countdown.today : countdown.after} />
      </h2>
      <p className="relative mt-5 font-hand text-2xl text-plum">{today ? countdown.todaySub : countdown.afterSub}</p>
    </motion.div>
  );
}

export default function Countdown() {
  const [state, setState] = useState<State | null>(null);

  useEffect(() => {
    // ?celebrate=1 previews the birthday state any day of the year.
    const force = new URLSearchParams(window.location.search).has("celebrate");
    const update = () => setState(compute(new Date(), force));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="countdown" className="relative overflow-hidden bg-animated-gradient px-5 py-24 sm:py-32">
      <FloatingHearts hearts={8} sparkles={12} seed={202} />

      <div className="relative mx-auto max-w-5xl">
        <div className="mb-14 flex justify-center">
          <DateDisplay size="lg" taglines />
        </div>

        <div className="mb-8 flex justify-center">
          <span className="chip text-sm">
            <CalendarHeart className="h-4 w-4" aria-hidden="true" />
            {countdown.badge}
          </span>
        </div>

        {state?.mode === "counting" || state === null ? (
          <>
            <SectionHeading chapter={optionalText(countdown, "chapter")} title={countdown.heading} />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6" role="timer" aria-live="off">
              <Unit value={state?.mode === "counting" ? state.days : 0} label="Days" />
              <Unit value={state?.mode === "counting" ? state.hours : 0} label="Hours" />
              <Unit value={state?.mode === "counting" ? state.minutes : 0} label="Minutes" />
              <Unit value={state?.mode === "counting" ? state.seconds : 0} label="Seconds" />
            </div>
            <p className="mt-8 text-center text-sm text-plum/70">{countdown.note}</p>
          </>
        ) : (
          <CelebrationCard today={state.mode === "today"} />
        )}
      </div>
    </section>
  );
}
