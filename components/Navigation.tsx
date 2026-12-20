"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowUp, Menu, X } from "lucide-react";
import { HeartShape } from "./Shapes";

export const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "gallery", label: "Gallery" },
  { id: "letter", label: "Letter" },
  { id: "memories", label: "Memories" },
  { id: "cake", label: "Cake" },
  { id: "forever", label: "Forever" },
] as const;

export default function Navigation() {
  const [active, setActive] = useState<string>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setShowTop(window.scrollY > window.innerHeight * 0.9);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const go = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <motion.nav
        aria-label="Chapters"
        className="fixed inset-x-0 top-3 z-40 flex justify-center px-3"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className={`flex w-full max-w-5xl items-center justify-between gap-2 rounded-full px-3 py-2 transition-all duration-500 ${
            scrolled ? "glass-strong" : "bg-white/25 backdrop-blur-md"
          }`}
        >
          <button
            type="button"
            onClick={() => go("home")}
            className="flex items-center gap-1.5 rounded-full px-3 py-1.5 font-display text-xl font-bold text-deep"
            aria-label="Back to the top"
          >
            24<HeartShape size={9} color="#FF69B4" className="animate-heartbeat" />12
          </button>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => go(s.id)}
                  aria-current={active === s.id ? "true" : undefined}
                  className={`relative rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${
                    active === s.id ? "text-white" : "text-plum hover:text-deep"
                  }`}
                >
                  {active === s.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-hot to-deep shadow-[0_4px_14px_-4px_rgba(231,84,128,.8)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">{s.label}</span>
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-deep lg:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-30 bg-plum/20 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.ul
              id="mobile-menu"
              className="glass-strong fixed inset-x-3 top-20 z-40 grid grid-cols-2 gap-2 rounded-3xl p-3 sm:inset-x-auto sm:right-6 sm:w-80 lg:hidden"
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.25 }}
            >
              {SECTIONS.map((s, i) => (
                <motion.li key={s.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
                  <button
                    type="button"
                    onClick={() => go(s.id)}
                    className={`flex w-full items-center gap-2 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition-colors ${
                      active === s.id ? "bg-gradient-to-r from-hot to-deep text-white" : "bg-white/60 text-plum"
                    }`}
                  >
                    <HeartShape size={12} color={active === s.id ? "#fff" : "#FF69B4"} />
                    {s.label}
                  </button>
                </motion.li>
              ))}
            </motion.ul>
          </>
        )}
      </AnimatePresence>

      {/* Back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-5 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-hot to-deep text-white shadow-[0_10px_25px_-6px_rgba(231,84,128,.8)] sm:right-6"
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
