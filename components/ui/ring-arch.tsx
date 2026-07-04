import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Decorative ring arch — concentric soft circles behind the hero title.
 * Pure SVG, no asset dependency.
 */
export function RingArch({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute left-1/2 top-0 -z-10 -translate-x-1/2 select-none",
        className
      )}
    >
      <svg
        width="900"
        height="500"
        viewBox="0 0 900 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="opacity-40"
      >
        <defs>
          <radialGradient id="ringFade" cx="50%" cy="100%" r="60%">
            <stop offset="0%" stopColor="hsl(167 61% 26%)" stopOpacity="0.35" />
            <stop offset="60%" stopColor="hsl(167 61% 26%)" stopOpacity="0.04" />
            <stop offset="100%" stopColor="hsl(167 61% 26%)" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* concentric arcs */}
        {[440, 380, 320, 260, 200, 140].map((r, i) => (
          <circle
            key={r}
            cx="450"
            cy="500"
            r={r}
            stroke="url(#ringFade)"
            strokeWidth="1"
            fill="none"
            opacity={1 - i * 0.13}
          />
        ))}
      </svg>
    </div>
  );
}
