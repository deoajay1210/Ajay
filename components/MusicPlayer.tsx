"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Disc3, Music2, Pause } from "lucide-react";
import { SITE, asset } from "@/data/config";
import { music } from "@/data/messages";
import { MusicBox } from "@/lib/musicBox";

/**
 * Floating music player. Never autoplays — the first tap starts the song.
 * If public/music/romantic.mp3 is missing, a soft music-box tune plays instead.
 */
export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [hint, setHint] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const boxRef = useRef<MusicBox | null>(null);
  const modeRef = useRef<"unknown" | "file" | "synth">("unknown");

  useEffect(() => {
    const show = window.setTimeout(() => setHint(true), 5000);
    const hide = window.setTimeout(() => setHint(false), 13000);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
      audioRef.current?.pause();
      boxRef.current?.stop();
    };
  }, []);

  const getAudio = () => {
    if (!audioRef.current) {
      const a = new Audio();
      a.src = asset(SITE.musicSrc);
      a.loop = true;
      a.volume = 0.55;
      a.preload = "none";
      audioRef.current = a;
    }
    return audioRef.current;
  };

  const startSynth = async () => {
    if (!boxRef.current) boxRef.current = new MusicBox();
    modeRef.current = "synth";
    await boxRef.current.start();
  };

  const toggle = async () => {
    setHint(false);
    if (playing) {
      if (modeRef.current === "file") audioRef.current?.pause();
      else boxRef.current?.stop();
      setPlaying(false);
      return;
    }

    setPlaying(true);
    if (modeRef.current === "synth") {
      await startSynth();
      return;
    }
    // Prepare the synth inside the tap (iOS needs that) in case the file is missing.
    if (!boxRef.current) boxRef.current = new MusicBox();
    boxRef.current.unlock();
    try {
      await getAudio().play();
      modeRef.current = "file";
    } catch {
      try {
        await startSynth();
      } catch {
        setPlaying(false);
      }
    }
  };

  return (
    <div className="fixed bottom-5 left-4 z-40 flex items-center gap-2 sm:left-6">
      <motion.button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? "Pause music" : "Play music"}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-hot to-deep text-white shadow-[0_10px_25px_-6px_rgba(231,84,128,.85)]"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 14 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.92 }}
      >
        {!playing && <span className="ring-pulse absolute inset-0 rounded-full bg-hot/40" aria-hidden="true" />}
        {playing ? (
          <span className="relative">
            <Disc3 className="h-7 w-7 animate-spin-slow" aria-hidden="true" />
            <Pause className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 fill-white" aria-hidden="true" />
          </span>
        ) : (
          <Music2 className="relative h-6 w-6" aria-hidden="true" />
        )}
      </motion.button>

      <motion.div
        className="glass-strong hidden h-11 items-center gap-3 rounded-full pl-4 pr-5 sm:flex"
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5 }}
        aria-hidden="true"
      >
        <div className="flex h-5 items-end gap-[3px]">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className={`w-[3px] rounded-full bg-gradient-to-t from-deep to-hot ${playing ? "eq-bar" : ""}`}
              style={{ height: playing ? "100%" : `${30 + (i % 3) * 15}%`, animationDelay: `${-i * 0.18}s` }}
            />
          ))}
        </div>
        <span className="text-sm font-semibold text-plum">{playing ? music.title : music.idle}</span>
      </motion.div>

      {/* mobile: tiny visualizer next to the button while playing */}
      {playing && (
        <div className="flex h-5 items-end gap-[3px] sm:hidden" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="eq-bar h-full w-[3px] rounded-full bg-deep" style={{ animationDelay: `${-i * 0.2}s` }} />
          ))}
        </div>
      )}

      <AnimatePresence>
        {hint && !playing && (
          <motion.button
            type="button"
            onClick={toggle}
            className="glass-strong absolute bottom-[4.25rem] left-0 whitespace-nowrap rounded-2xl rounded-bl-sm px-4 py-2 text-sm font-semibold text-deep"
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
          >
            {music.hint}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
