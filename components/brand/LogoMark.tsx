import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Omni-Diabétologie symbolic mark.
 *
 * Three motifs unified into one gesture:
 *   • Glucose curve  — the horizontal heartbeat/blood-sugar line
 *   • Leaf           — health, growth, the evergreen brand
 *   • Medical cross  — formed where the leaf stem (vertical) crosses the curve (horizontal)
 *
 * The terracotta dot at the crossing is the single brand accent (identity, not a CTA).
 * Reads cleanly from 512px down to a 16px favicon.
 */
export function LogoMark({
  className,
  variant = "default",
  title = "Omni-Diabétologie",
}: {
  className?: string;
  /** "default" = evergreen squircle, cream art · "mono" = currentColor on transparent */
  variant?: "default" | "mono" | "inverse";
  title?: string;
}) {
  const isMono = variant === "mono";
  const isInverse = variant === "inverse";

  const bg = isMono ? "transparent" : isInverse ? "#FFFFFF" : "hsl(172 56% 20%)";
  const art = isMono ? "currentColor" : isInverse ? "hsl(172 56% 20%)" : "#FBF9F4";
  const accent = isMono ? "currentColor" : "hsl(17 65% 48%)";

  return (
    <svg
      viewBox="0 0 48 48"
      role="img"
      aria-label={title}
      className={cn("shrink-0", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>

      {/* container squircle */}
      {!isMono && (
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="13"
          fill={bg}
        />
      )}

      <g
        fill="none"
        stroke={art}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* glucose / heartbeat curve — the horizontal cross arm */}
        <path d="M8 30 H15 l2.4 -6 l2.8 11 l2.2 -5 H40" />

        {/* leaf — almond body, stem crosses the curve to complete the cross */}
        <path
          d="M30 30 C24 26 24 14.5 30 9.5 C36 14.5 36 26 30 30 Z"
          fill={art}
          stroke={art}
          strokeWidth="1.2"
        />
        {/* leaf central vein, extended down through the curve = vertical cross arm */}
        <path d="M30 26.5 V12.5" stroke={bg === "transparent" ? art : bg} strokeWidth="1.6" />
        <path d="M30 33 V29" stroke={art} strokeWidth="2.2" />
      </g>

      {/* accent focal dot at the crossing */}
      <circle cx="30" cy="30" r="2.4" fill={accent} />
    </svg>
  );
}
