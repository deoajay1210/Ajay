"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type ClipboardEvent, type KeyboardEvent, type ChangeEvent } from "react";
import { Heart, LockKeyhole, Sparkles } from "lucide-react";
import { SITE } from "@/data/config";
import { pinScreen } from "@/data/messages";
import { burst, celebrate, centerOf } from "@/lib/confetti";
import FloatingHearts from "./FloatingHearts";
import { HeartShape } from "./Shapes";
import { EmojiText } from "./ui";

const LENGTH = 4;
type Status = "idle" | "error" | "success";

/**
 * A romantic "surprise gate" — NOT real security. The date is checked
 * on the client only; the rest of the site is not rendered until it matches.
 */
export default function PinUnlockScreen({ onUnlock }: { onUnlock: () => void }) {
  const [digits, setDigits] = useState<string[]>(() => Array(LENGTH).fill(""));
  const [status, setStatus] = useState<Status>("idle");
  const [showWrong, setShowWrong] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const cardRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  const complete = digits.every((d) => d !== "");
  const locked = status !== "idle";

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach((t) => window.clearTimeout(t));
  }, []);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const focus = (i: number) => {
    const el = inputs.current[Math.max(0, Math.min(LENGTH - 1, i))];
    el?.focus();
    el?.select();
  };

  /** Write a run of digits starting at index `from`, then move focus. */
  const fill = (from: number, value: string) => {
    const clean = value.replace(/\D/g, "").slice(0, LENGTH - from);
    if (!clean) return;
    setDigits((prev) => {
      const next = [...prev];
      clean.split("").forEach((c, k) => (next[from + k] = c));
      return next;
    });
    setShowWrong(false);
    focus(from + clean.length);
  };

  const onChange = (i: number) => (e: ChangeEvent<HTMLInputElement>) => {
    if (locked) return;
    const raw = e.target.value.replace(/\D/g, "");
    if (!raw) {
      setDigits((prev) => prev.map((d, k) => (k === i ? "" : d)));
      return;
    }
    if (raw.length === 2 && digits[i]) {
      // Typed over an existing digit: keep the new one.
      const idx = raw.indexOf(digits[i]);
      fill(i, idx === 0 ? raw[1] : raw[0]);
      return;
    }
    fill(i, raw);
  };

  const onKeyDown = (i: number) => (e: KeyboardEvent<HTMLInputElement>) => {
    if (locked) return;
    if (e.key === "Backspace") {
      e.preventDefault();
      if (digits[i]) {
        setDigits((prev) => prev.map((d, k) => (k === i ? "" : d)));
      } else if (i > 0) {
        setDigits((prev) => prev.map((d, k) => (k === i - 1 ? "" : d)));
        focus(i - 1);
      }
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      focus(i - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      focus(i + 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      submit();
    } else if (/^\d$/.test(e.key)) {
      e.preventDefault();
      fill(i, e.key);
    }
  };

  const onPaste = (i: number) => (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (locked) return;
    const text = e.clipboardData.getData("text").replace(/\D/g, "");
    fill(text.length >= LENGTH ? 0 : i, text);
  };

  const submit = () => {
    if (!complete || locked) return;
    if (digits.join("") === SITE.pin) {
      setStatus("success");
      setShowWrong(false);
      inputs.current.forEach((el) => el?.blur());
      const c = centerOf(cardRef.current);
      burst({ ...c, count: 70, shapes: ["heart"], velocity: 14, size: 18 });
      later(() => celebrate(c), 250);
      later(onUnlock, 2300);
    } else {
      setStatus("error");
      setShowWrong(true);
      setAttempt((a) => a + 1);
      later(() => {
        setDigits(Array(LENGTH).fill(""));
        setStatus("idle");
        focus(0);
      }, 1100);
    }
  };

  const boxState = (d: string) =>
    status === "success"
      ? "border-hot bg-white text-deep shadow-[0_0_0_4px_rgba(255,105,180,.35),0_0_30px_rgba(255,105,180,.9)]"
      : status === "error"
        ? "border-deep bg-white/80 text-deep shadow-[0_0_0_4px_rgba(231,84,128,.25)]"
        : d
          ? "border-hot bg-white/90 text-plum shadow-[0_0_18px_rgba(255,105,180,.45)]"
          : "border-rose bg-white/55 text-plum";

  const renderBox = (i: number) => (
    <motion.input
      key={i}
      ref={(el) => {
        inputs.current[i] = el;
      }}
      value={digits[i]}
      onChange={onChange(i)}
      onKeyDown={onKeyDown(i)}
      onPaste={onPaste(i)}
      onFocus={(e) => e.currentTarget.select()}
      type="text"
      inputMode="numeric"
      pattern="[0-9]*"
      autoComplete="off"
      autoCorrect="off"
      spellCheck={false}
      enterKeyHint={i === LENGTH - 1 ? "go" : "next"}
      aria-label={`Digit ${i + 1} of ${LENGTH}`}
      aria-invalid={status === "error"}
      readOnly={locked}
      autoFocus={i === 0}
      animate={status === "success" ? { scale: [1, 1.18, 1], y: [0, -6, 0] } : { scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay: status === "success" ? i * 0.08 : 0 }}
      className={`h-16 w-14 rounded-2xl border-2 text-center font-display text-3xl font-bold caret-hot outline-none transition-[border-color,box-shadow,background-color] duration-300 focus:border-hot focus:bg-white focus:shadow-[0_0_0_4px_rgba(255,105,180,.25),0_0_24px_rgba(255,105,180,.5)] sm:h-[4.5rem] sm:w-16 ${boxState(digits[i])}`}
    />
  );

  return (
    <motion.section
      key="pin"
      aria-label="Secret unlock"
      className="fixed inset-0 z-50 overflow-y-auto bg-dreamy"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06, filter: "blur(14px)" }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Dreamy light blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="blob left-[-10%] top-[-10%] h-[45vmax] w-[45vmax] bg-baby" />
        <div className="blob bottom-[-15%] right-[-10%] h-[50vmax] w-[50vmax] bg-hot/40 [animation-delay:-6s]" />
        <div className="blob left-[30%] top-[40%] h-[30vmax] w-[30vmax] bg-rose/70 [animation-delay:-12s]" />
      </div>
      <FloatingHearts hearts={14} sparkles={16} butterflies={3} stars={10} seed={24} />

      {/* 24.12 watermark decorations */}
      <div
        className="pointer-events-none absolute -left-4 top-6 select-none font-display text-[22vw] font-bold leading-none text-white/35 sm:text-[12rem]"
        aria-hidden="true"
      >
        24
      </div>
      <div
        className="pointer-events-none absolute -right-4 bottom-4 select-none font-display text-[22vw] font-bold leading-none text-white/35 sm:text-[12rem]"
        aria-hidden="true"
      >
        12
      </div>

      <div className="relative flex min-h-full items-center justify-center px-4 py-10">
        <motion.div
          ref={cardRef}
          className="glass relative w-full max-w-md rounded-[2rem] px-6 pb-8 pt-10 text-center sm:px-10"
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Animated heart icon */}
          <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center">
            <span className="ring-pulse absolute inset-0 rounded-full bg-hot/30" />
            <span className="ring-pulse absolute inset-0 rounded-full bg-hot/20 [animation-delay:1.2s]" />
            <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-hot to-deep shadow-[0_10px_30px_-5px_rgba(231,84,128,.7)]">
              <Heart className="h-9 w-9 animate-heartbeat fill-white text-white" aria-hidden="true" />
            </span>
          </div>

          <h1 className="font-script text-5xl leading-tight text-deep glow-text sm:text-6xl">
            <EmojiText text={pinScreen.heading} emojiClassName="text-[0.5em]" />
          </h1>
          <p className="mt-3 font-display text-xl italic text-plum sm:text-2xl">{pinScreen.subtitle}</p>

          <p className="mx-auto mt-6 flex max-w-xs items-center justify-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-deep/85">
            <LockKeyhole className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {pinScreen.prompt}
          </p>

          <form
            className="mt-6"
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <motion.div
              key={attempt}
              className="flex items-center justify-center gap-2.5 sm:gap-3"
              animate={status === "error" ? { x: [0, -14, 14, -10, 10, -5, 5, 0] } : { x: 0 }}
              transition={{ duration: 0.55 }}
              role="group"
              aria-label="Secret date, four digits"
            >
              {[0, 2].map((start) => (
                <div key={start} className="flex items-center gap-2.5 sm:gap-3">
                  {start === 2 && <HeartShape size={14} color="#FF69B4" className="animate-heartbeat" />}
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex gap-2.5 sm:gap-3">
                      {[start, start + 1].map((i) => renderBox(i))}
                    </div>
                    <span className="text-[0.62rem] font-bold uppercase tracking-[0.35em] text-deep/50" aria-hidden="true">
                      {start === 0 ? "DD" : "MM"}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Feedback area */}
            <div className="relative mt-4 min-h-[3.5rem]" aria-live="polite">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.p
                    key="ok"
                    className="font-hand text-2xl font-bold text-deep glow-text"
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 14 }}
                  >
                    {pinScreen.success}
                  </motion.p>
                ) : showWrong ? (
                  <motion.p
                    key={`bad-${attempt}`}
                    className="font-hand text-xl font-semibold text-deep"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    {pinScreen.wrong}
                  </motion.p>
                ) : null}
              </AnimatePresence>
              {/* Little heart that floats away after a wrong try */}
              <AnimatePresence>
                {status === "error" && (
                  <motion.span
                    key={`fh-${attempt}`}
                    className="pointer-events-none absolute left-1/2 top-0"
                    initial={{ opacity: 0, y: 0, x: "-50%", scale: 0.6 }}
                    animate={{ opacity: [0, 1, 0], y: -70, scale: 1.1, rotate: [0, -12, 12, 0] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.4, ease: "easeOut" }}
                    aria-hidden="true"
                  >
                    <HeartShape size={24} color="#FF69B4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            <button type="submit" className="btn-love mt-2 w-full text-base" disabled={!complete || locked}>
              {status === "success" ? (
                <>
                  <Sparkles className="h-5 w-5" aria-hidden="true" /> Opening…
                </>
              ) : (
                pinScreen.button
              )}
            </button>
          </form>

          <p className="mt-6 flex items-center justify-center gap-2 font-display text-sm italic text-plum/70">
            <HeartShape size={10} color="#FF69B4" />a little world, made only for you
            <HeartShape size={10} color="#FF69B4" />
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}
