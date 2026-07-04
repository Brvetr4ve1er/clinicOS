"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface CountUpProps {
  /** Final value to animate to. */
  end: number;
  /** Text rendered before the number (e.g. "+"). */
  prefix?: string;
  /** Text rendered after the number (e.g. "+", "★", " ans"). */
  suffix?: string;
  /** Animation length in ms. Default 1400. */
  duration?: number;
  /** Decimal places to display. Default 0. */
  decimals?: number;
  /** Locale for digit grouping / Arabic-Indic digits. Default "fr". */
  locale?: "fr" | "ar";
  className?: string;
}

const AR_DIGITS: Record<string, string> = {
  "0": "٠", "1": "١", "2": "٢", "3": "٣", "4": "٤",
  "5": "٥", "6": "٦", "7": "٧", "8": "٨", "9": "٩",
};

function localizeNumber(value: number, decimals: number, locale: "fr" | "ar") {
  const fixed = value.toFixed(decimals);
  if (locale === "ar") {
    return fixed.replace(/[0-9]/g, (d) => AR_DIGITS[d] ?? d);
  }
  return fixed;
}

function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Animated stat counter. Counts 0 → `end` the first time it scrolls into view.
 *
 * - IntersectionObserver-driven, one-shot.
 * - Respects `prefers-reduced-motion`: shows the final value instantly.
 * - `tabular-nums` so the digits don't jitter the layout while ticking.
 *
 *   <CountUp end={10} prefix="+" suffix=" ans" />
 *   <CountUp end={5} suffix="★" />
 */
export function CountUp({
  end,
  prefix = "",
  suffix = "",
  duration = 1400,
  decimals = 0,
  locale = "fr",
  className,
}: CountUpProps) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = React.useState(() =>
    localizeNumber(0, decimals, locale)
  );
  const startedRef = React.useRef(false);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Reduced motion or no IO support → settle on the final value immediately.
    if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      setDisplay(localizeNumber(end, decimals, locale));
      return;
    }

    const run = () => {
      if (startedRef.current) return;
      startedRef.current = true;

      const start = performance.now();
      const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

      const tick = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const current = easeOutCubic(progress) * end;
        setDisplay(localizeNumber(current, decimals, locale));
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          setDisplay(localizeNumber(end, decimals, locale));
        }
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            run();
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.4 }
    );

    io.observe(node);
    return () => io.disconnect();
  }, [end, duration, decimals, locale]);

  return (
    <span ref={ref} className={cn("tabular", className)}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
