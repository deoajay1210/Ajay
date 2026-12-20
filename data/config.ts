/**
 * ─────────────────────────────────────────────────────────────
 *  SITE SETTINGS — the few values that drive the whole website
 * ─────────────────────────────────────────────────────────────
 */
export const SITE = {
  /** The secret 4-digit unlock date (DDMM). This is a cute gate, not real security. */
  pin: "2412",

  /** Her birthday. Month is 1–12. Used by the countdown (local time, no year needed). */
  birthday: { month: 12, day: 24 },

  /** The brand mark shown everywhere. */
  dateMark: { left: "24", right: "12" },

  /** Background music. Drop your song at public/music/romantic.mp3 */
  musicSrc: "/music/romantic.mp3",
} as const;

/** Prefix a /public path with the GitHub Pages base path when one is set. */
export function asset(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${base}${path}`;
}
