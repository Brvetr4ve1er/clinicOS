"use client";

import * as React from "react";
import type { ServiceSlug } from "@/lib/constants";
import { ILLUS, IllustrationFrame } from "./illustration-base";

/**
 * Bespoke line-art for each of the 8 services. One cohesive family:
 * 64×64 grid, stroke 2, evergreen on mint, a single terracotta micro-accent.
 *
 *   <ServiceIllustration slug="diabete" className="h-16 w-16" />
 *
 * Animated draw-in on first view (reduced-motion safe, handled by the frame).
 */

export interface ServiceIllustrationProps {
  slug: ServiceSlug;
  className?: string;
  /** Announce the illustration (role=img). Default false → decorative. */
  labelled?: boolean;
  title?: string;
  /** Toggle the draw-in animation. Default true. */
  animate?: boolean;
  /** Draw the soft mint field behind the art. Default true. */
  field?: boolean;
}

type ArtFn = () => React.ReactNode;

const ART: Record<ServiceSlug, ArtFn> = {
  /* ── Diabète & Glycémie — glucose drop over a rising/settling curve ──── */
  diabete: () => (
    <>
      {/* glycemia curve — the brand heartbeat line */}
      <path
        className="draw"
        style={{ ["--len" as string]: 70 }}
        d="M10 42 H20 l3 -9 l4 15 l3 -8 H40"
      />
      {/* blood drop */}
      <path
        className="draw draw-2"
        style={{ ["--len" as string]: 60 }}
        d="M46 20 C50 26 53 30 53 35 a7 7 0 0 1 -14 0 C39 30 42 26 46 20 Z"
        fill={ILLUS.mint}
      />
      {/* drop highlight */}
      <path d="M44 34 a4 4 0 0 0 3 4" strokeWidth="1.4" />
      {/* focal accent — the measured glucose point on the curve */}
      <circle className="pop" cx="27" cy="33" r="2.6" fill={ILLUS.accent} stroke="none" />
    </>
  ),

  /* ── Obésité & Nutrition — balanced plate / portioned wellness ───────── */
  "obesite-nutrition": () => (
    <>
      {/* plate rim */}
      <circle
        className="draw"
        style={{ ["--len" as string]: 150 }}
        cx="32"
        cy="33"
        r="18"
      />
      {/* inner portion divider — half plate of greens, quarter + quarter */}
      <path className="draw draw-2" style={{ ["--len" as string]: 40 }} d="M32 15 V33" />
      <path className="draw draw-2" style={{ ["--len" as string]: 22 }} d="M32 33 H50" />
      {/* leafy portion fill (the evergreen half) */}
      <path
        d="M32 16 A17 17 0 0 0 32 50 Z"
        fill={ILLUS.mint}
        stroke="none"
      />
      <path d="M22 27 q4 4 0 10" strokeWidth="1.4" />
      {/* fork, to the left */}
      <path d="M11 20 V31 M14 20 V31 M8 20 V31 M11 31 V46" strokeWidth="1.6" />
      {/* accent — a single berry/seed on the plate */}
      <circle className="pop" cx="40" cy="40" r="2.4" fill={ILLUS.accent} stroke="none" />
    </>
  ),

  /* ── Thyroïde — butterfly-shaped gland at the base of the neck ────────── */
  thyroide: () => (
    <>
      {/* left lobe */}
      <path
        className="draw"
        style={{ ["--len" as string]: 90 }}
        d="M31 24 C24 22 18 26 18 33 C18 41 24 45 28 42 C32 39 33 31 31 24 Z"
        fill={ILLUS.mint}
      />
      {/* right lobe (mirror) */}
      <path
        className="draw draw-2"
        style={{ ["--len" as string]: 90 }}
        d="M33 24 C40 22 46 26 46 33 C46 41 40 45 36 42 C32 39 31 31 33 24 Z"
        fill={ILLUS.mint}
      />
      {/* isthmus bridge */}
      <path d="M31 33 H33" strokeWidth="2.2" />
      {/* trachea hint above */}
      <path d="M32 16 V23" strokeWidth="1.4" />
      <path d="M28 19 H36" strokeWidth="1.2" />
      {/* accent — a nodule marker on one lobe */}
      <circle className="pop" cx="40" cy="33" r="2.4" fill={ILLUS.accent} stroke="none" />
    </>
  ),

  /* ── Maladies chroniques — heart with an internal pulse trace ─────────── */
  "maladies-chroniques": () => (
    <>
      <path
        className="draw"
        style={{ ["--len" as string]: 130 }}
        d="M32 47 C18 38 12 30 12 23 C12 17 16 14 21 14 C25 14 29 16 32 21 C35 16 39 14 43 14 C48 14 52 17 52 23 C52 30 46 38 32 47 Z"
        fill={ILLUS.mint}
      />
      {/* pulse line across the heart */}
      <path
        className="draw draw-3"
        style={{ ["--len" as string]: 50 }}
        d="M18 28 H26 l3 -6 l4 12 l3 -6 H46"
        stroke={ILLUS.inkDeep}
      />
      {/* accent — the systolic peak point */}
      <circle className="pop" cx="33" cy="34" r="2.4" fill={ILLUS.accent} stroke="none" />
    </>
  ),

  /* ── ECG — trace on a monitor card with the classic QRS spike ────────── */
  ecg: () => (
    <>
      {/* monitor frame */}
      <rect
        className="draw"
        style={{ ["--len" as string]: 150 }}
        x="11"
        y="17"
        width="42"
        height="30"
        rx="4"
      />
      {/* screen wash */}
      <rect x="14" y="20" width="36" height="24" rx="2" fill={ILLUS.mint} stroke="none" />
      {/* ECG trace */}
      <path
        className="draw draw-2"
        style={{ ["--len" as string]: 80 }}
        d="M15 33 H22 l2 0 l2 -9 l3 18 l2 -9 H38 l2 -4 H49"
      />
      {/* stand */}
      <path d="M27 47 H37 M32 47 V51" strokeWidth="1.6" />
      {/* accent — heartbeat indicator dot */}
      <circle className="pop" cx="44" cy="24" r="2.2" fill={ILLUS.accent} stroke="none" />
    </>
  ),

  /* ── Échographie — probe emitting concentric sound waves ─────────────── */
  echographie: () => (
    <>
      {/* transducer / probe head */}
      <path
        className="draw"
        style={{ ["--len" as string]: 70 }}
        d="M16 18 h10 a2 2 0 0 1 2 2 v9 l-3 4 h-5 l-3 -4 v-9 a2 2 0 0 1 2 -2 Z"
        fill={ILLUS.mint}
      />
      <path d="M17 22 H27" strokeWidth="1.4" />
      {/* sound waves fanning out toward bottom-right */}
      <path className="draw draw-2" style={{ ["--len" as string]: 40 }} d="M28 36 a8 8 0 0 1 8 8" />
      <path className="draw draw-2" style={{ ["--len" as string]: 56 }} d="M28 31 a14 14 0 0 1 14 14" />
      <path className="draw draw-3" style={{ ["--len" as string]: 72 }} d="M28 26 a20 20 0 0 1 20 20" />
      {/* accent — focal echo point */}
      <circle className="pop" cx="40" cy="44" r="2.4" fill={ILLUS.accent} stroke="none" />
    </>
  ),

  /* ── Suivi médical général — clipboard with a check + timeline ticks ──── */
  "suivi-medical": () => (
    <>
      {/* clipboard body */}
      <rect
        className="draw"
        style={{ ["--len" as string]: 150 }}
        x="16"
        y="15"
        width="32"
        height="38"
        rx="4"
        fill={ILLUS.mint}
      />
      {/* clip */}
      <path d="M27 12 h10 a2 2 0 0 1 2 2 v3 h-14 v-3 a2 2 0 0 1 2 -2 Z" fill={ILLUS.ivory} />
      {/* timeline rows */}
      <path className="draw draw-2" style={{ ["--len" as string]: 16 }} d="M23 28 H41" strokeWidth="1.6" />
      <path className="draw draw-2" style={{ ["--len" as string]: 12 }} d="M23 35 H37" strokeWidth="1.6" />
      <path className="draw draw-3" style={{ ["--len" as string]: 16 }} d="M23 42 H41" strokeWidth="1.6" />
      {/* the satisfying check on the latest entry */}
      <path className="draw draw-3" style={{ ["--len" as string]: 14 }} d="M24 35.5 l2 2 l3 -3.5" stroke={ILLUS.inkDeep} />
      {/* accent — the "next appointment" marker */}
      <circle className="pop" cx="44" cy="42" r="2.2" fill={ILLUS.accent} stroke="none" />
    </>
  ),

  /* ── Pédiatrie & diabète infantile — parent + child silhouettes ──────── */
  "consultation-enfants": () => (
    <>
      {/* parent — head + shoulders (taller, left) */}
      <circle className="draw" style={{ ["--len" as string]: 44 }} cx="25" cy="22" r="6" fill={ILLUS.mint} />
      <path
        className="draw draw-2"
        style={{ ["--len" as string]: 40 }}
        d="M16 47 V40 a9 9 0 0 1 18 0 V47"
      />
      {/* child — smaller, right, slightly lower */}
      <circle className="draw draw-2" style={{ ["--len" as string]: 34 }} cx="42" cy="29" r="4.5" fill={ILLUS.mint} />
      <path
        className="draw draw-3"
        style={{ ["--len" as string]: 30 }}
        d="M35 47 V42 a7 7 0 0 1 14 0 V47"
      />
      {/* a caring hand-link between them */}
      <path d="M33 41 q3 -2 5 0" strokeWidth="1.4" />
      {/* accent — small reassuring heart above the child */}
      <path
        className="pop"
        d="M42 16 c-1.4 -1.6 -4 -0.6 -4 1.4 c0 1.6 2.4 3 4 4.2 c1.6 -1.2 4 -2.6 4 -4.2 c0 -2 -2.6 -3 -4 -1.4 Z"
        fill={ILLUS.accent}
        stroke="none"
      />
    </>
  ),
};

export function ServiceIllustration({
  slug,
  className,
  labelled = false,
  title,
  animate = true,
  field = true,
}: ServiceIllustrationProps) {
  const draw = ART[slug] ?? ART.diabete;
  return (
    <IllustrationFrame
      className={className}
      labelled={labelled}
      title={title}
      animate={animate}
      field={field}
    >
      {draw()}
    </IllustrationFrame>
  );
}
