"use client";

import * as React from "react";
import { ILLUS, IllustrationFrame } from "./illustration-base";

/**
 * Bespoke line-art for the condition / pathology pages (/conditions/[slug]).
 *
 * IMPORTANT — public contract: the content agent's condition pages import this
 * as `<ConditionIllustration slug={string} className />`. Slugs covered:
 *   diabete-type-1 · diabete-type-2 · obesite · thyroide · hypertension ·
 *   cholesterol · syndrome-metabolique · diabete-gestationnel
 * Unknown slugs fall back to a neutral on-brand "pulse" mark so a page never
 * renders an empty box.
 *
 * Same family as ServiceIllustration: 64×64, stroke 2, evergreen on mint,
 * single terracotta micro-accent, reduced-motion-safe draw-in.
 */

export interface ConditionIllustrationProps {
  slug: string;
  className?: string;
  labelled?: boolean;
  title?: string;
  animate?: boolean;
  field?: boolean;
}

type ArtFn = () => React.ReactNode;

const ART: Record<string, ArtFn> = {
  /* ── Diabète type 1 — insulin vial + syringe (autoimmune, insulin-dependent) */
  "diabete-type-1": () => (
    <>
      {/* vial */}
      <path
        className="draw"
        style={{ ["--len" as string]: 90 }}
        d="M24 18 h8 v4 l-1 2 v22 a3 3 0 0 1 -3 3 h0 a3 3 0 0 1 -3 -3 v-22 l-1 -2 Z"
        fill={ILLUS.mint}
      />
      <path d="M23 18 H33" strokeWidth="2.2" />
      {/* fill line in vial */}
      <path d="M24 38 H30" strokeWidth="1.4" />
      {/* syringe diagonal */}
      <path
        className="draw draw-2"
        style={{ ["--len" as string]: 50 }}
        d="M40 22 l10 10 M42 20 l4 4 M50 32 l4 4"
      />
      <path className="draw draw-3" style={{ ["--len" as string]: 14 }} d="M37 25 l-4 4" />
      {/* accent — single insulin droplet */}
      <circle className="pop" cx="33" cy="29" r="2.2" fill={ILLUS.accent} stroke="none" />
    </>
  ),

  /* ── Diabète type 2 — glucose curve + cells (metabolic, lifestyle) ────── */
  "diabete-type-2": () => (
    <>
      {/* rolling glycemia curve */}
      <path
        className="draw"
        style={{ ["--len" as string]: 80 }}
        d="M12 30 q6 -12 12 0 t12 0 t12 0"
      />
      {/* baseline */}
      <path d="M12 44 H52" strokeWidth="1.4" />
      {/* cells the glucose can't enter (insulin resistance) */}
      <circle className="draw draw-2" style={{ ["--len" as string]: 40 }} cx="22" cy="42" r="4" fill={ILLUS.mint} />
      <circle className="draw draw-2" style={{ ["--len" as string]: 40 }} cx="34" cy="42" r="4" fill={ILLUS.mint} />
      <circle className="draw draw-3" style={{ ["--len" as string]: 40 }} cx="46" cy="42" r="4" fill={ILLUS.mint} />
      {/* accent — elevated glucose point at the curve peak */}
      <circle className="pop" cx="24" cy="24" r="2.4" fill={ILLUS.accent} stroke="none" />
    </>
  ),

  /* ── Obésité — body-scale / BMI gauge ────────────────────────────────── */
  obesite: () => (
    <>
      {/* scale platform */}
      <rect
        className="draw"
        style={{ ["--len" as string]: 150 }}
        x="14"
        y="22"
        width="36"
        height="28"
        rx="6"
        fill={ILLUS.mint}
      />
      {/* dial window */}
      <path
        className="draw draw-2"
        style={{ ["--len" as string]: 50 }}
        d="M24 42 a8 8 0 0 1 16 0"
      />
      {/* needle */}
      <path className="draw draw-3" style={{ ["--len" as string]: 12 }} d="M32 42 l5 -5" stroke={ILLUS.inkDeep} />
      {/* tick marks */}
      <path d="M24 42 v-1.5 M32 34 v-1.5 M40 42 v-1.5" strokeWidth="1.2" />
      {/* accent — the target zone marker */}
      <circle className="pop" cx="32" cy="42" r="2" fill={ILLUS.accent} stroke="none" />
    </>
  ),

  /* ── Thyroïde — butterfly gland (shared family motif with the service) ── */
  thyroide: () => (
    <>
      <path
        className="draw"
        style={{ ["--len" as string]: 90 }}
        d="M31 24 C24 22 18 26 18 33 C18 41 24 45 28 42 C32 39 33 31 31 24 Z"
        fill={ILLUS.mint}
      />
      <path
        className="draw draw-2"
        style={{ ["--len" as string]: 90 }}
        d="M33 24 C40 22 46 26 46 33 C46 41 40 45 36 42 C32 39 31 31 33 24 Z"
        fill={ILLUS.mint}
      />
      <path d="M31 33 H33" strokeWidth="2.2" />
      <path d="M32 16 V23" strokeWidth="1.4" />
      <path d="M28 19 H36" strokeWidth="1.2" />
      <circle className="pop" cx="40" cy="33" r="2.4" fill={ILLUS.accent} stroke="none" />
    </>
  ),

  /* ── Hypertension — gauge / sphygmomanometer dial with high needle ───── */
  hypertension: () => (
    <>
      {/* pressure gauge dial */}
      <circle
        className="draw"
        style={{ ["--len" as string]: 120 }}
        cx="28"
        cy="34"
        r="15"
        fill={ILLUS.mint}
      />
      {/* dial arc + ticks */}
      <path className="draw draw-2" style={{ ["--len" as string]: 40 }} d="M19 41 A12 12 0 0 1 37 41" />
      <path d="M28 22 v2 M40 34 h-2 M16 34 h2" strokeWidth="1.2" />
      {/* needle pointing high (right) */}
      <path className="draw draw-3" style={{ ["--len" as string]: 14 }} d="M28 34 l9 -3" stroke={ILLUS.inkDeep} />
      {/* tube to bulb */}
      <path className="draw draw-2" style={{ ["--len" as string]: 24 }} d="M40 44 q8 2 8 -6" />
      <path d="M46 30 a4 5 0 1 1 4 0 Z" fill={ILLUS.mint} strokeWidth="1.6" />
      {/* accent — alert dot at the high reading */}
      <circle className="pop" cx="37" cy="31" r="2.2" fill={ILLUS.accent} stroke="none" />
    </>
  ),

  /* ── Cholestérol — artery cross-section with plaque narrowing ────────── */
  cholesterol: () => (
    <>
      {/* artery walls */}
      <path
        className="draw"
        style={{ ["--len" as string]: 60 }}
        d="M14 22 C26 22 38 22 50 22"
      />
      <path
        className="draw"
        style={{ ["--len" as string]: 60 }}
        d="M14 46 C26 46 38 46 50 46"
      />
      {/* lumen wash */}
      <path d="M14 24 H50 V44 H14 Z" fill={ILLUS.mint} stroke="none" />
      {/* plaque buildup narrowing the channel */}
      <path
        className="draw draw-2"
        style={{ ["--len" as string]: 50 }}
        d="M26 24 q6 8 0 18"
        fill={ILLUS.ivory}
      />
      <path
        className="draw draw-2"
        style={{ ["--len" as string]: 50 }}
        d="M40 46 q-6 -7 0 -16"
        fill={ILLUS.ivory}
      />
      {/* a flowing droplet squeezing through */}
      <path d="M32 31 q3 3 0 6 q-3 -3 0 -6 Z" strokeWidth="1.4" />
      {/* accent — the lipid deposit marker */}
      <circle className="pop" cx="29" cy="33" r="2.2" fill={ILLUS.accent} stroke="none" />
    </>
  ),

  /* ── Syndrome métabolique — interlocking cluster (the cluster of risks) ─ */
  "syndrome-metabolique": () => (
    <>
      {/* three overlapping rings = waist + sugar + pressure converging */}
      <circle className="draw" style={{ ["--len" as string]: 90 }} cx="26" cy="27" r="11" fill={ILLUS.mint} />
      <circle className="draw draw-2" style={{ ["--len" as string]: 90 }} cx="38" cy="27" r="11" />
      <circle className="draw draw-3" style={{ ["--len" as string]: 90 }} cx="32" cy="40" r="11" />
      {/* tiny glyphs hinting the components */}
      <path d="M24 27 q2 -4 4 0 t4 0" strokeWidth="1.3" />
      {/* accent — the shared-risk center */}
      <circle className="pop" cx="32" cy="31" r="2.6" fill={ILLUS.accent} stroke="none" />
    </>
  ),

  /* ── Diabète gestationnel — protective belly + glucose curve ─────────── */
  "diabete-gestationnel": () => (
    <>
      {/* mother torso curve with belly */}
      <path
        className="draw"
        style={{ ["--len" as string]: 90 }}
        d="M24 14 C22 22 21 26 21 32 a12 12 0 0 0 24 0 C45 25 42 20 40 14"
        fill={ILLUS.mint}
      />
      {/* protective inner circle (the baby) */}
      <circle className="draw draw-2" style={{ ["--len" as string]: 56 }} cx="33" cy="34" r="7" />
      {/* small monitored glucose curve at the base */}
      <path
        className="draw draw-3"
        style={{ ["--len" as string]: 30 }}
        d="M20 50 h6 l2 -4 l3 8 l2 -4 h13"
        strokeWidth="1.6"
      />
      {/* accent — heartbeat / wellbeing dot */}
      <circle className="pop" cx="33" cy="33" r="2.2" fill={ILLUS.accent} stroke="none" />
    </>
  ),
};

/** Neutral on-brand fallback: the brand heartbeat curve + focal dot. */
const DEFAULT_ART: ArtFn = () => (
  <>
    <path
      className="draw"
      style={{ ["--len" as string]: 80 }}
      d="M12 34 H22 l3 -10 l4 18 l3 -8 H40 l2 -4 H52"
    />
    {/* leaf — the evergreen brand motif */}
    <path
      className="draw draw-2"
      style={{ ["--len" as string]: 60 }}
      d="M44 22 C39 19 39 13 44 10 C49 13 49 19 44 22 Z"
      fill={ILLUS.mint}
    />
    <circle className="pop" cx="29" cy="32" r="2.6" fill={ILLUS.accent} stroke="none" />
  </>
);

export function ConditionIllustration({
  slug,
  className,
  labelled = false,
  title,
  animate = true,
  field = true,
}: ConditionIllustrationProps) {
  const draw = ART[slug] ?? DEFAULT_ART;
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
