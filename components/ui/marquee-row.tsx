import * as React from "react";
import { cn } from "@/lib/utils";

export interface MarqueeRowProps {
  children: React.ReactNode;
  reverse?: boolean;
  pauseOnHover?: boolean;
  speed?: "fast" | "normal" | "slow";
  className?: string;
  /** Fade out the row's left & right edges. Default true. */
  fade?: boolean;
}

/**
 * Continuous horizontal marquee.
 * Duplicates the children once for a seamless loop (CSS translateX -100%-1rem).
 *
 * Used for testimonials, brand strips, ticker text.
 */
export function MarqueeRow({
  children,
  reverse = false,
  pauseOnHover = true,
  speed = "normal",
  fade = true,
  className,
}: MarqueeRowProps) {
  const speedClass =
    speed === "fast"
      ? reverse
        ? "[animation-name:marquee] [animation-duration:18s] [animation-direction:reverse]"
        : "animate-marquee-fast"
      : speed === "slow"
        ? reverse
          ? "[animation-name:marquee] [animation-duration:42s] [animation-direction:reverse]"
          : "animate-marquee-slow"
        : reverse
          ? "animate-marquee-reverse"
          : "animate-marquee";

  return (
    <div
      className={cn(
        "group relative w-full overflow-hidden",
        fade && "marquee-mask",
        className
      )}
    >
      <div
        className={cn(
          "flex w-max gap-4 [animation-timing-function:linear] [animation-iteration-count:infinite]",
          speedClass,
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
        aria-hidden={false}
      >
        <MarqueeContent>{children}</MarqueeContent>
        <MarqueeContent aria-hidden="true">{children}</MarqueeContent>
      </div>
    </div>
  );
}

function MarqueeContent({
  children,
  ...rest
}: {
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className="flex shrink-0 items-stretch gap-4" {...rest}>
      {children}
    </div>
  );
}
