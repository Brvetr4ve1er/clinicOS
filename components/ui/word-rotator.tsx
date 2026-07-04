"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Vertical word rotator — for the "Made For ___" section pattern.
 * Cycles through a list of words with the `word-in` / `word-out` keyframes.
 *
 * Honors prefers-reduced-motion (falls back to a static label join).
 */
export function WordRotator({
  words,
  intervalMs = 2200,
  className,
}: {
  words: string[];
  intervalMs?: number;
  className?: string;
}) {
  const [idx, setIdx] = React.useState(0);
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(m.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    m.addEventListener("change", onChange);
    return () => m.removeEventListener("change", onChange);
  }, []);

  React.useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setIdx((i) => (i + 1) % words.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs, reduced, words.length]);

  if (reduced) {
    return <span className={className}>{words.join(" · ")}</span>;
  }

  return (
    <span
      className={cn(
        "relative inline-block min-w-[8ch] align-baseline",
        className
      )}
      aria-live="polite"
      aria-atomic="true"
    >
      {words.map((word, i) => (
        <span
          key={word}
          aria-hidden={i !== idx}
          className={cn(
            "absolute inset-0 inline-block whitespace-nowrap",
            i === idx ? "animate-word-in" : "opacity-0"
          )}
        >
          {word}
        </span>
      ))}
      {/* invisible sizer so layout reserves space */}
      <span className="invisible">
        {words.reduce((a, b) => (a.length >= b.length ? a : b))}
      </span>
    </span>
  );
}
