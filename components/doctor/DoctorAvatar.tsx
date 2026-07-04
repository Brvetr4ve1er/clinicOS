import * as React from "react";
import { cn } from "@/lib/utils";

export interface DoctorAvatarProps {
  /** "md" 80px · "lg" 120px · "xl" 180px. Default "lg". */
  size?: "md" | "lg" | "xl";
  /** Shape — "full" round avatar, "2xl" rounded square for portrait blocks. */
  rounded?: "full" | "2xl";
  className?: string;
  ariaLabel?: string;
}

const SIZE_MAP: Record<NonNullable<DoctorAvatarProps["size"]>, string> = {
  md: "h-20 w-20 text-2xl",
  lg: "h-[120px] w-[120px] text-4xl md:h-[140px] md:w-[140px] md:text-5xl",
  xl: "h-44 w-44 text-5xl md:h-56 md:w-56 md:text-6xl",
};

const ROUNDED_MAP: Record<NonNullable<DoctorAvatarProps["rounded"]>, string> = {
  full: "rounded-full",
  "2xl": "rounded-[1.75rem]",
};

/**
 * Premium placeholder avatar until the doctor's portrait is provided.
 *
 * Evergreen → mint diagonal gradient, a soft double ring, the "BC" monogram in
 * Montserrat (font-display), and a faint glucose-curve + leaf motif drawn behind
 * the initials so it reads as the brand, not a generic monogram chip.
 */
export function DoctorAvatar({
  size = "lg",
  rounded = "full",
  className,
  ariaLabel = "Dr Brahim Cherfia",
}: DoctorAvatarProps) {
  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden",
        "ring-1 ring-primary/15 shadow-soft-lg",
        "bg-gradient-to-br from-primary via-[hsl(168,52%,24%)] to-[hsl(160,40%,34%)]",
        SIZE_MAP[size],
        ROUNDED_MAP[rounded],
        className
      )}
    >
      {/* faint brand motif — glucose curve + leaf, evergreen-on-evergreen */}
      <svg
        viewBox="0 0 120 120"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* curve */}
        <path
          d="M-4 84 H26 l8 -22 l10 40 l8 -18 H128"
          fill="none"
          stroke="#FBF9F4"
          strokeOpacity="0.10"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* leaf, top-right */}
        <path
          d="M96 40 C84 33 84 16 96 9 C108 16 108 33 96 40 Z"
          fill="#FBF9F4"
          fillOpacity="0.07"
        />
        {/* inner sheen */}
        <circle cx="38" cy="34" r="40" fill="#FBF9F4" fillOpacity="0.06" />
      </svg>

      {/* inner hairline ring for depth */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-[6px] border border-white/15",
          rounded === "full" ? "rounded-full" : "rounded-[1.4rem]"
        )}
      />

      <span className="relative font-display font-bold tracking-tight text-white/95 select-none">
        BC
      </span>

      {/* top-light gradient glaze */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/20"
      />

      {/* terracotta focal dot — the single brand accent, echoing the logo */}
      <span
        aria-hidden="true"
        className="absolute bottom-[18%] end-[20%] h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_hsl(17_65%_48%_/_0.6)]"
      />
    </div>
  );
}
