"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryPhotos } from "@/data/gallery";
import { gallery } from "@/data/messages";
import FloatingHearts from "./FloatingHearts";
import { HeartShape } from "./Shapes";
import { optionalText, SectionHeading, SmartImage } from "./ui";

const TILTS = [-3, 2.5, -1.5, 3, -2.5, 1.5, -3.5, 2];

export default function PhotoGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(0);
  const count = galleryPhotos.length;

  const go = useCallback(
    (step: number) => {
      setDir(step);
      setOpen((i) => (i === null ? i : (i + step + count) % count));
    },
    [count],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go]);

  return (
    <section id="gallery" className="relative overflow-hidden bg-dreamy px-4 py-24 sm:px-6 sm:py-32">
      <FloatingHearts hearts={8} petals={8} sparkles={10} seed={303} />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading chapter={optionalText(gallery, "chapter")} title={gallery.heading} subtitle={gallery.subtitle} />

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
          {galleryPhotos.map((photo, i) => (
            <motion.button
              key={photo.src + i}
              type="button"
              onClick={() => {
                setDir(0);
                setOpen(i);
              }}
              aria-label={`Open photo: ${photo.alt}`}
              className="group relative block w-full text-left [perspective:1000px]"
              initial={{ opacity: 0, y: 50, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: TILTS[i % TILTS.length] }}
              whileHover={{ rotate: 0, scale: 1.04, y: -8, zIndex: 10 }}
              whileTap={{ scale: 0.98 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: "spring", stiffness: 140, damping: 18, delay: (i % 4) * 0.08 }}
            >
              <div
                className={`relative rounded-md bg-white p-2.5 shadow-[0_18px_40px_-14px_rgba(139,58,98,.45)] transition-shadow duration-500 group-hover:shadow-[0_0_0_2px_rgba(255,105,180,.6),0_0_34px_rgba(255,105,180,.55),0_26px_50px_-14px_rgba(139,58,98,.5)] sm:p-3 ${
                  photo.caption ? "pb-14 sm:pb-16" : "pb-10 sm:pb-12"
                } ${
                  i % 2 ? "lg:animate-float" : ""
                }`}
                style={{ animationDelay: `${-i * 0.8}s` }}
              >
                {/* washi tape */}
                <span
                  className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 rotate-[-4deg] rounded-sm bg-rose/70 shadow-sm backdrop-blur-sm"
                  aria-hidden="true"
                />
                <SmartImage
                  src={photo.src}
                  alt={photo.alt}
                  className="aspect-[4/5] w-full rounded-[3px]"
                  imgClassName="group-hover:scale-110"
                />
                {photo.caption ? (
                  <p className="absolute inset-x-2 bottom-2 line-clamp-2 text-center font-hand text-[0.95rem] leading-tight text-plum sm:inset-x-3 sm:bottom-3 sm:text-lg">
                    {photo.caption}
                  </p>
                ) : (
                  <HeartShape
                    size={16}
                    color="#FFB6C1"
                    className="absolute bottom-3 left-1/2 -translate-x-1/2 sm:bottom-4"
                  />
                )}
                <HeartShape
                  size={18}
                  color="#FF69B4"
                  className="absolute right-3 top-3 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-plum/50 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={galleryPhotos[open].alt}
          >
            <button
              type="button"
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/85 text-deep shadow-lg"
              onClick={() => setOpen(null)}
              aria-label="Close photo"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              className="absolute left-2 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-deep shadow-lg sm:flex"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              aria-label="Previous photo"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              className="absolute right-2 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-deep shadow-lg sm:flex"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              aria-label="Next photo"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={open}
                className="relative w-full max-w-md rounded-lg bg-white p-3 pb-4 shadow-[0_0_60px_rgba(255,105,180,.6)] sm:p-4"
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, x: dir * 80, scale: 0.92, rotate: dir * 3 }}
                animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, x: dir * -80, scale: 0.92 }}
                transition={{ type: "spring", stiffness: 200, damping: 24 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) go(1);
                  else if (info.offset.x > 70) go(-1);
                }}
              >
                <SmartImage
                  src={galleryPhotos[open].src}
                  alt={galleryPhotos[open].alt}
                  eager
                  className="aspect-[4/5] max-h-[65svh] w-full rounded"
                />
                {galleryPhotos[open].caption && (
                  <figcaption className="mt-3 text-center font-hand text-xl text-plum sm:text-2xl">
                    {galleryPhotos[open].caption}
                  </figcaption>
                )}
                <p className="mt-1 text-center text-xs font-semibold tracking-[0.3em] text-deep/60">
                  {open + 1} / {count} <span className="sm:hidden">· swipe ↔</span>
                </p>
              </motion.figure>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
