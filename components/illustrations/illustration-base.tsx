"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Shared chrome for the Omni-Diabétologie illustration family.
 *
 * Every service / condition illustration is line-art drawn on a 64×64 grid,
 * evergreen stroke on a soft mint field, with at most one terracotta micro-accent
 * (mirroring the LogoMark's single focal dot). This base guarantees the family
 * stays cohesive: same viewBox, same rounded soft-field, same draw-in behaviour.
 *
 * Draw-in: on first viewport entry the strokes "ink" themselves via
 * stroke-dashoffset. Honors prefers-reduced-motion (renders the final state, no
 * animation) and degrades to a static render when IntersectionObserver is absent.
 */

export const ILLUS = {
  /** Evergreen — primary line + fill. */
  ink: "hsl(172 56% 20%)",
  /** Deep evergreen — for the rare darker stroke. */
  inkDeep: "hsl(172 60% 15%)",
  /** Mint tint — soft field fills. */
  mint: "hsl(156 27% 89%)",
  /** Lighter mint wash. */
  mintWash: "hsl(159 40% 94%)",
  /** Terracotta — single micro-accent per illustration (identity, not CTA). */
  accent: "hsl(17 65% 48%)",
  /** Ivory — knockouts inside evergreen shapes. */
  ivory: "#FBF9F4",
  /** Canonical stroke weight for the family. */
  stroke: 2,
} as const;

function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export interface IllustrationFrameProps {
  /** Accessible title; SVG is decorative by default (aria-hidden) unless a label is given. */
  title?: string;
  /** When true the SVG is announced (role=img + title). Otherwise aria-hidden. */
  labelled?: boolean;
  /** Draw the soft rounded mint field behind the art. Default true. */
  field?: boolean;
  /** Enable the ink-in draw animation on first view. Default true. */
  animate?: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * Wraps illustration art in the family viewBox + optional mint field and
 * coordinates the one-shot draw-in. Children should be the raw <g>/<path> art on
 * the 64×64 grid; give animatable strokes the class `draw` to opt into inking.
 */
export function IllustrationFrame({
  title,
  labelled = false,
  field = true,
  animate = true,
  className,
  children,
}: IllustrationFrameProps) {
  const ref = React.useRef<SVGSVGElement | null>(null);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Reduced motion / no IO → reveal final state immediately.
    if (!animate || prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      node.classList.add("is-drawn");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-drawn");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.25 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [animate]);

  return (
    <svg
      ref={ref}
      viewBox="0 0 64 64"
      className={cn("illus", className)}
      role={labelled ? "img" : undefined}
      aria-hidden={labelled ? undefined : true}
      aria-label={labelled ? title : undefined}
      xmlns="http://www.w3.org/2000/svg"
    >
      {labelled && title ? <title>{title}</title> : null}

      {field && (
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="16"
          fill={ILLUS.mintWash}
          stroke={ILLUS.mint}
          strokeWidth="1"
        />
      )}

      <g
        fill="none"
        stroke={ILLUS.ink}
        strokeWidth={ILLUS.stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </g>

      {/* Scoped draw-in styles. The global reduced-motion CSS also neutralises
          these, but the JS gate above is the real guarantee. */}
      <style>{`
        .illus .draw {
          stroke-dasharray: var(--len, 120);
          stroke-dashoffset: var(--len, 120);
          transition: stroke-dashoffset 1.05s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .illus.is-drawn .draw { stroke-dashoffset: 0; }
        .illus .draw-2 { transition-delay: 0.18s; }
        .illus .draw-3 { transition-delay: 0.34s; }
        .illus .pop {
          transform: scale(0);
          transform-origin: center;
          transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 0.6s;
        }
        .illus.is-drawn .pop { transform: scale(1); }
        @media (prefers-reduced-motion: reduce) {
          .illus .draw { stroke-dashoffset: 0 !important; transition: none !important; }
          .illus .pop  { transform: scale(1) !important; transition: none !important; }
        }
      `}</style>
    </svg>
  );
}
