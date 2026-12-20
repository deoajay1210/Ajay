/**
 * ─────────────────────────────────────────────────────────────
 *  MEMORY TIMELINE — sample content, edit everything here.
 * ─────────────────────────────────────────────────────────────
 *  • date    → any text you like, e.g. "14 · 02 · 2024" or "Our First Rainy Day"
 *  • image   → optional: a file inside public/images/ (leave out for no photo)
 *  • title   → short heading
 *  • caption → one sentence in English
 *  • message → optional: a little Tanglish note, shown in handwriting
 *
 *  The dates below are SAMPLES — replace them with your real ones.
 */
export type Memory = {
  
  date: string;
  title: string;
  /** Optional — leave it out for a text-only memory card. */
  image?: string;
  caption?: string;
  /** Optional — a little Tanglish note in handwriting. */
  message?: string;
  emoji: string;
};

export const memories: Memory[] = [
  {
    date: "The First Hello",
    title: "The Day We First Met",
    caption: "A normal day that quietly turned into the start of everything.",
    emoji: "👋",
  },
  {
    date: "Our First Long Talk",
    title: "The Conversation That Never Ended",
    caption: "We talked till the clock forgot what time it was.",
    emoji: "🌙",
  },

  {
    date: "24 · 12 · Every Year",
    title: "Your Birthday",
    caption: "Every year, the most beautiful chapter begins on this date.",
    emoji: "🎂",
  },
];
