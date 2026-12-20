"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { Gift } from "lucide-react";
import { gift } from "@/data/messages";
import { burst, celebrate, centerOf } from "@/lib/confetti";
import FloatingHearts from "./FloatingHearts";
import { HeartShape, SparkleShape } from "./Shapes";
import { EmojiText, optionalText, SectionHeading } from "./ui";

function Coupon({ front, back, index }: { front: string; back: string; index: number }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <motion.button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      className="relative h-40 w-full [perspective:900px]"
      aria-pressed={flipped}
      aria-label={flipped ? back : `${front} — tap to reveal`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 + index * 0.12 }}
    >
      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-white/80 bg-gradient-to-br from-hot to-deep p-4 text-white shadow-lg [backface-visibility:hidden]">
          <HeartShape size={26} color="#fff" />
          <span className="font-display text-xl font-bold">{front}</span>
          <span className="text-[0.65rem] font-bold uppercase tracking-[0.25em] text-white/80">Love Coupon</span>
        </div>
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl border-2 border-dashed border-hot/50 bg-white px-5 py-4 text-center shadow-lg [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <span className="font-hand text-[1.2rem] leading-snug text-deep">{back}</span>
        </div>
      </motion.div>
    </motion.button>
  );
}

export default function SecretSurprise() {
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  const toggle = () => {
    if (open) {
      setOpen(false);
      return;
    }
    setOpen(true);
    const c = centerOf(boxRef.current);
    burst({ ...c, count: 60, shapes: ["heart"], angle: 270, spread: 120, velocity: 16, size: 18 });
    window.setTimeout(() => celebrate(c), 200);
  };

  return (
    <section id="gift" className="relative overflow-hidden bg-animated-gradient px-4 py-24 sm:px-6 sm:py-32">
      <FloatingHearts hearts={10} sparkles={16} butterflies={2} seed={808} />

      <div className="relative mx-auto max-w-3xl text-center">
        <SectionHeading chapter={optionalText(gift, "chapter")} title={gift.heading} subtitle={gift.subtitle} />

        {/* Gift box */}
        <div className="relative mx-auto flex h-72 w-full max-w-xs items-end justify-center">
          <div className="absolute inset-x-6 bottom-6 top-10 rounded-full bg-hot/30 blur-3xl" aria-hidden="true" />
          {!open && (
            <>
              <span className="p-twinkle left-4 top-10" style={{ animationDuration: "2.6s" }} aria-hidden="true">
                <SparkleShape size={20} color="#FF69B4" />
              </span>
              <span className="p-twinkle right-6 top-4" style={{ animationDuration: "3.2s", animationDelay: "-1s" }} aria-hidden="true">
                <SparkleShape size={16} color="#fff" />
              </span>
            </>
          )}

          <div ref={boxRef} className={`relative h-56 w-56 ${open ? "" : "animate-wobble"}`} aria-hidden="true">
            {/* hearts bursting out */}
            <AnimatePresence>
              {open &&
                Array.from({ length: 12 }, (_, i) => (
                  <motion.span
                    key={i}
                    className="absolute left-1/2 top-[35%] z-0 -translate-x-1/2"
                    initial={{ opacity: 0, x: 0, y: 0, scale: 0.3 }}
                    animate={{
                      opacity: [0, 1, 1, 0],
                      x: (i - 5.5) * 22,
                      y: -150 - (i % 4) * 30,
                      scale: 1,
                      rotate: (i - 6) * 10,
                    }}
                    transition={{ duration: 2, delay: 0.15 + i * 0.05, ease: "easeOut" }}
                  >
                    <HeartShape size={20 + (i % 3) * 8} color={["#FF69B4", "#E75480", "#FFB6C1"][i % 3]} />
                  </motion.span>
                ))}
            </AnimatePresence>

            {/* box body */}
            <div
              className="absolute inset-x-4 bottom-0 z-10 h-[62%] rounded-b-2xl rounded-t-md bg-gradient-to-br from-hot to-deep shadow-[0_25px_50px_-15px_rgba(139,58,98,.7)]"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,.28) 2px, transparent 2.5px), linear-gradient(135deg, #FF69B4, #E75480)",
                backgroundSize: "18px 18px, 100% 100%",
              }}
            >
              <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-white/80 via-white to-white/80" />
              <div className="absolute inset-0 rounded-b-2xl bg-gradient-to-t from-plum/25 to-transparent" />
            </div>

            {/* inner glow when open */}
            <AnimatePresence>
              {open && (
                <motion.div
                  className="absolute inset-x-6 top-[34%] z-[5] h-10 rounded-full bg-white blur-xl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0.7] }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1 }}
                />
              )}
            </AnimatePresence>

            {/* lid + bow */}
            <motion.div
              className="absolute inset-x-1 top-[24%] z-20 h-[18%]"
              animate={open ? { y: -150, x: 70, rotate: 28, opacity: 0 } : { y: 0, x: 0, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#FF8FC7] to-hot shadow-[0_8px_16px_-6px_rgba(139,58,98,.6)]">
                <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-white" />
              </div>
              <div className="absolute -top-11 left-1/2 h-12 w-28 -translate-x-1/2">
                <span className="absolute left-0 top-2 h-9 w-14 -rotate-[22deg] rounded-[50%] border-[7px] border-white bg-rose/40" />
                <span className="absolute right-0 top-2 h-9 w-14 rotate-[22deg] rounded-[50%] border-[7px] border-white bg-rose/40" />
                <span className="absolute left-1/2 top-7 h-6 w-6 -translate-x-1/2 rounded-full bg-white shadow" />
              </div>
            </motion.div>

            {!open && (
              <span className="absolute left-1/2 top-[62%] z-20 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-deep font-display text-3xl font-bold text-white shadow-[0_0_0_3px_#fff,0_0_20px_rgba(255,105,180,.8)]">
                ?
              </span>
            )}
          </div>
        </div>

        <button type="button" className="btn-love mt-10 text-lg" onClick={toggle}>
          {open ? (
            gift.rewrap
          ) : (
            <>
              <Gift className="h-5 w-5" aria-hidden="true" /> {gift.button.replace("🎁", "").trim()} 🎁
            </>
          )}
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              className="glass-strong glow-border relative mx-auto mt-12 max-w-2xl overflow-hidden rounded-[2rem] px-6 py-10 sm:px-10"
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 110, damping: 16, delay: 0.5 }}
              aria-live="polite"
            >
              <h3 className="font-script text-5xl text-gradient">
                <EmojiText text={gift.revealTitle} emojiClassName="text-[0.5em]" />
              </h3>
              <p className="mt-5 font-hand text-[1.35rem] leading-relaxed text-plum sm:text-2xl">{gift.revealMessage}</p>
              <p className="mt-8 text-[0.7rem] font-bold uppercase tracking-[0.3em] text-deep/70">{gift.couponsHint}</p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {gift.coupons.map((c, i) => (
                  <Coupon key={c.front} front={c.front} back={c.back} index={i} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
