"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { letter } from "@/data/messages";
import { burst, centerOf } from "@/lib/confetti";
import FloatingHearts from "./FloatingHearts";
import { HeartShape } from "./Shapes";
import { optionalText, SectionHeading } from "./ui";

type Phase = "closed" | "opening" | "open" | "reading";

export default function LoveLetter() {
  const [phase, setPhase] = useState<Phase>("closed");
  const [readOnce, setReadOnce] = useState(false);
  const envRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clear, []);

  const openLetter = () => {
    if (phase !== "closed") return;
    clear();
    setPhase("opening");
    burst({ ...centerOf(envRef.current), count: 30, shapes: ["heart"], velocity: 9, size: 14 });
    timers.current.push(window.setTimeout(() => setPhase("open"), 650));
    timers.current.push(
      window.setTimeout(() => {
        setPhase("reading");
        setReadOnce(true);
      }, 1500),
    );
  };

  const closeLetter = () => {
    clear();
    setPhase("open");
    timers.current.push(window.setTimeout(() => setPhase("closed"), 700));
  };

  useEffect(() => {
    if (phase !== "reading") return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeLetter();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const signOff = optionalText(letter, "signOff");
  const signature = optionalText(letter, "signature");
  const flapOpen = phase !== "closed";
  const letterOut = phase === "open" || phase === "reading";

  return (
    <section id="letter" className="relative overflow-hidden bg-dreamy px-4 py-24 sm:px-6 sm:py-32">
      <FloatingHearts hearts={10} petals={6} sparkles={10} seed={505} />

      <div className="relative mx-auto max-w-3xl">
        <SectionHeading chapter={optionalText(letter, "chapter")} title={letter.heading} />

        <div className="flex flex-col items-center">
          {/* Envelope */}
          <div className={`mt-10 ${phase === "closed" ? "animate-float" : ""}`}>
          <motion.div
            ref={envRef}
            className="relative aspect-[3/2] w-[min(88vw,26rem)] [perspective:1200px]"
            initial={{ opacity: 0, y: 40, rotate: -3 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* glow */}
            <div className="absolute -inset-6 rounded-[2rem] bg-hot/25 blur-2xl" aria-hidden="true" />

            {/* back */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#FF9EC4] to-deep shadow-[0_30px_60px_-20px_rgba(139,58,98,.6)]" />

            {/* letter peeking out */}
            <motion.div
              className="paper-lines absolute inset-x-[7%] bottom-[6%] z-10 h-[88%] rounded-lg px-5 pt-5 shadow-md"
              animate={{ y: letterOut ? "-46%" : "0%" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            >
              <p className="font-hand text-xl text-deep">{letter.greeting}</p>
              <div className="mt-3 space-y-2.5">
                <div className="h-1.5 w-4/5 rounded bg-rose/60" />
                <div className="h-1.5 w-3/5 rounded bg-rose/60" />
                <div className="h-1.5 w-2/3 rounded bg-rose/60" />
              </div>
            </motion.div>

            {/* front pocket */}
            <div
              className="absolute inset-0 z-20 rounded-2xl bg-gradient-to-t from-[#F0679A] to-[#FFA9CB]"
              style={{ clipPath: "polygon(0 0, 50% 52%, 100% 0, 100% 100%, 0 100%)" }}
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 z-20 rounded-2xl"
              style={{
                clipPath: "polygon(0 100%, 50% 48%, 100% 100%)",
                background: "linear-gradient(0deg, #E75480, #FF8DBA)",
              }}
              aria-hidden="true"
            />

            {/* flap */}
            <motion.div
              className="absolute inset-x-0 top-0 h-[58%] origin-top"
              style={{ zIndex: flapOpen ? 5 : 30, transformStyle: "preserve-3d" }}
              animate={{ rotateX: flapOpen ? 180 : 0 }}
              transition={{ duration: 0.65, ease: [0.65, 0, 0.35, 1] }}
              aria-hidden="true"
            >
              <div
                className="h-full w-full rounded-t-2xl bg-gradient-to-b from-[#FFB3D1] to-[#F25C93]"
                style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
              />
              {/* wax seal */}
              <motion.span
                className="absolute left-1/2 top-[78%] flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-deep to-plum shadow-[0_4px_12px_rgba(139,58,98,.6)] ring-2 ring-white/40"
                animate={{ opacity: flapOpen ? 0 : 1 }}
              >
                <HeartShape size={22} color="#FFE4EC" className="animate-heartbeat" />
              </motion.span>
            </motion.div>
          </motion.div>
          </div>

          <motion.button
            type="button"
            className="btn-love mt-14 text-lg"
            onClick={openLetter}
            disabled={phase !== "closed"}
            whileTap={{ scale: 0.95 }}
          >
            {readOnce ? letter.reopen : letter.button}
          </motion.button>
        </div>
      </div>

      {/* The full letter */}
      <AnimatePresence>
        {phase === "reading" && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-plum/35 p-3 backdrop-blur-md sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLetter}
            role="dialog"
            aria-modal="true"
            aria-labelledby="letter-greeting"
          >
            <motion.article
              className="paper-lines relative max-h-[88svh] w-full max-w-2xl overflow-y-auto rounded-2xl px-6 py-10 pl-14 shadow-[0_0_0_1px_rgba(255,105,180,.25),0_30px_80px_-20px_rgba(139,58,98,.7),0_0_60px_rgba(255,105,180,.35)] sm:px-12 sm:pl-16"
              onClick={(e) => e.stopPropagation()}
              initial={{ y: 120, opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ y: 0, opacity: 1, scale: 1, rotate: 0 }}
              exit={{ y: 80, opacity: 0, scale: 0.94 }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
            >
              <button
                type="button"
                onClick={closeLetter}
                className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-blush text-deep transition-colors hover:bg-baby"
                aria-label={letter.close}
              >
                <X className="h-5 w-5" />
              </button>

              <HeartShape size={30} color="#FF69B4" className="mb-2 animate-heartbeat" />
              <h3 id="letter-greeting" className="font-hand text-3xl font-bold text-deep sm:text-4xl">
                {letter.greeting}
              </h3>

              <div className="mt-5 space-y-5">
                {letter.paragraphs.map((p, i) => (
                  <motion.p
                    key={i}
                    className="font-hand text-[1.25rem] leading-[2.15rem] text-plum sm:text-[1.4rem]"
                    initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ delay: 0.35 + i * 0.35, duration: 0.7 }}
                  >
                    {p}
                  </motion.p>
                ))}
              </div>

              {(signOff || signature) && (
                <motion.div
                  className="mt-8 text-right"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 + letter.paragraphs.length * 0.35 }}
                >
                  {signOff && <p className="font-hand text-xl text-plum">{signOff}</p>}
                  {signature && <p className="font-script text-4xl text-deep">{signature}</p>}
                </motion.div>
              )}

              <div className="mt-8 flex justify-center">
                <button type="button" className="btn-soft" onClick={closeLetter}>
                  {letter.close}
                </button>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
