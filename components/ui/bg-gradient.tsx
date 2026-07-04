import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Decorative gradient orb — sits behind hero content as the page's signature.
 * Two blobs (teal + mint) animated with the `blob` keyframe.
 *
 * Pure CSS, no SVG asset needed. Pointer-events disabled, aria-hidden.
 */
export function BgGradient({
  className,
  variant = "hero",
}: {
  className?: string;
  variant?: "hero" | "section";
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className
      )}
    >
      {variant === "hero" ? (
        <>
          {/* main teal orb, bottom-centered */}
          <div
            className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 will-change-transform animate-blob"
            style={{
              width: 900,
              height: 520,
              background:
                "radial-gradient(circle at 50% 50%, hsl(167 61% 26% / 0.22) 0%, hsl(159 56% 40% / 0.16) 35%, transparent 70%)",
              filter: "blur(72px)",
            }}
          />
          {/* secondary mint accent, top-right */}
          <div
            className="absolute right-[10%] top-[5%] will-change-transform animate-blob"
            style={{
              width: 420,
              height: 420,
              background:
                "radial-gradient(circle at 50% 50%, hsl(46 158 122 / 0.20) 0%, transparent 65%)",
              filter: "blur(60px)",
              animationDelay: "-6s",
            }}
          />
          {/* warm gold accent, bottom-left */}
          <div
            className="absolute left-[8%] bottom-[10%] will-change-transform animate-blob"
            style={{
              width: 360,
              height: 360,
              background:
                "radial-gradient(circle at 50% 50%, hsl(40 80% 70% / 0.15) 0%, transparent 65%)",
              filter: "blur(70px)",
              animationDelay: "-12s",
            }}
          />
        </>
      ) : (
        <div
          className="absolute inset-x-0 top-0 h-[400px]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, hsl(159 56% 40% / 0.08) 0%, transparent 60%)",
          }}
        />
      )}
    </div>
  );
}
