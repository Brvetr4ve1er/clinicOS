import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Floating pill container for the site header.
 * Backdrop-blurred, hair-bordered, dot-grain textured.
 * Caller fills the inner children (logo + nav + CTAs).
 *
 * Pattern: Header.tsx wraps its content in <NavPill>…children…</NavPill>
 */
export function NavPill({
  children,
  className,
  scrolled = false,
}: {
  children: React.ReactNode;
  className?: string;
  scrolled?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative flex h-14 items-center justify-between gap-3 px-3 md:px-4",
        "rounded-pill border border-border/60",
        "bg-card/70 backdrop-blur-xl",
        "shadow-soft",
        "transition-all duration-300",
        scrolled && "bg-card/90 shadow-soft-lg border-border",
        className
      )}
    >
      {/* dot-grain texture overlay — subtle */}
      <div
        aria-hidden="true"
        className="texture-dot pointer-events-none absolute inset-0 rounded-pill opacity-40"
      />
      <div className="relative flex w-full items-center justify-between gap-3">
        {children}
      </div>
    </div>
  );
}
