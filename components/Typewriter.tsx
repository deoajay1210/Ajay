"use client";

import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "motion/react";

type Props = {
  lines: string[];
  start: boolean;
  /** Milliseconds per character. */
  speed?: number;
  /** Pause between lines. */
  linePause?: number;
  /** Jump to the end immediately. */
  skip?: boolean;
  className?: string;
  lineClassName?: string;
  onDone?: () => void;
};

/**
 * Types lines out one by one. Untyped text is rendered invisibly so the
 * layout never jumps while typing. Emoji are handled as whole characters.
 */
export default function Typewriter({
  lines,
  start,
  speed = 38,
  linePause = 420,
  skip = false,
  className = "",
  lineClassName = "",
  onDone,
}: Props) {
  const reduced = useReducedMotion();
  const chars = useMemo(() => lines.map((l) => Array.from(l)), [lines]);
  const [pos, setPos] = useState({ line: 0, char: 0 });
  const finished = pos.line >= chars.length;

  useEffect(() => {
    if (!start || finished) return;
    if (skip || reduced) {
      setPos({ line: chars.length, char: 0 });
      return;
    }
    const current = chars[pos.line];
    const atEnd = pos.char >= current.length;
    const t = window.setTimeout(
      () => setPos(atEnd ? { line: pos.line + 1, char: 0 } : { line: pos.line, char: pos.char + 1 }),
      atEnd ? linePause : speed,
    );
    return () => window.clearTimeout(t);
  }, [start, skip, reduced, pos, chars, speed, linePause, finished]);

  useEffect(() => {
    if (finished && start) onDone?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished, start]);

  return (
    <div className={className}>
      <div aria-hidden="true">
      {chars.map((line, i) => {
        const typed = i < pos.line ? line.length : i === pos.line ? pos.char : 0;
        const active = start && i === pos.line && !finished;
        return (
          <p key={i} className={lineClassName}>
            <span>{line.slice(0, typed).join("")}</span>
            {active && <span className="caret ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] bg-hot" />}
            <span className="opacity-0">{line.slice(typed).join("")}</span>
          </p>
        );
      })}
      </div>
      {/* Full text for screen readers, independent of the animation. */}
      <span className="sr-only">{lines.join(" ")}</span>
    </div>
  );
}
