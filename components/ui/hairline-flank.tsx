import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Hairline flank — thin gradient line that frames CTAs and section dividers.
 * Pair two of them flanking a centered element for the "framed CTA" pattern.
 */
export function HairlineFlank({
  side,
  className,
  width = "default",
}: {
  side: "left" | "right";
  className?: string;
  width?: "sm" | "default" | "lg" | "full";
}) {
  const widthClass =
    width === "sm"
      ? "w-10"
      : width === "lg"
        ? "w-24 md:w-40"
        : width === "full"
          ? "w-full"
          : "w-16 md:w-24";
  return (
    <div
      aria-hidden="true"
      className={cn(
        "h-px",
        widthClass,
        side === "left" ? "hairline-l" : "hairline-r",
        className
      )}
    />
  );
}
