"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useCallback, useState } from "react";
import BirthdayCake from "./BirthdayCake";
import FinalSection from "./FinalSection";
import HeroSection from "./HeroSection";
import IntroScreen from "./IntroScreen";
import LoveLetter from "./LoveLetter";
import MemoryTimeline from "./MemoryTimeline";
import MusicPlayer from "./MusicPlayer";
import Navigation from "./Navigation";
import PhotoGallery from "./PhotoGallery";
import PinUnlockScreen from "./PinUnlockScreen";
import { SectionDivider } from "./ui";

type Stage = "locked" | "intro" | "site";

/**
 * The whole journey. Until the secret date is entered, ONLY the PIN screen
 * exists in the page — the birthday sections are not rendered at all.
 * The unlocked state lives in memory, so a refresh asks for the date again.
 */
export default function Experience() {
  const [stage, setStage] = useState<Stage>("locked");

  const unlock = useCallback(() => {
    window.scrollTo(0, 0);
    setStage("intro");
  }, []);
  const enter = useCallback(() => setStage("site"), []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {stage === "locked" && <PinUnlockScreen key="pin" onUnlock={unlock} />}
        {stage === "intro" && <IntroScreen key="intro" onDone={enter} />}
      </AnimatePresence>

      {stage === "site" && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <Navigation />
          <HeroSection />
          <SectionDivider />
          <PhotoGallery />
          <SectionDivider />
          <LoveLetter />
          <SectionDivider />
          <MemoryTimeline />
          <SectionDivider />
          <BirthdayCake />
          <FinalSection />
          <MusicPlayer />
        </motion.main>
      )}
    </MotionConfig>
  );
}
