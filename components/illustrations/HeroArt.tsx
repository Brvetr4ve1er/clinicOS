"use client";

import * as React from "react";
import Image from "next/image";
import { Leaf, HeartPulse } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Hero centerpiece — a layered, living composition for the homepage hero.
 *
 * Layers (back → front):
 *   1. Soft wellness photo behind a frosted-glass card (optional, graceful fallback).
 *   2. A "glucose monitor" SVG card: the brand curve inks itself in on mount via
 *      stroke-dashoffset, with grid lines and a settling reading.
 *   3. Floating data-point dots that drift (motion-safe).
 *   4. Two small evergreen stat chips (an "in-range" pulse + a leaf).
 *
 * prefers-reduced-motion: the curve renders fully drawn, dots stop drifting,
 * everything settles to its final state. The global reduced-motion CSS also
 * neutralises the keyframes; the mount gate below is the belt-and-braces.
 *
 * The photo (PHOTO_SRC) is a documented, stable Unsplash asset of a calm
 * medical/wellness scene at low opacity. If it 404s or is blocked, `imgOk`
 * flips false and the evergreen gradient shows through — the hero never breaks.
 */

const COPY = {
  fr: {
    monitorLabel: "Glycémie · 7 jours",
    inRange: "Dans la cible",
    reading: "le suivi qui rassure",
    leaf: "Approche durable",
    photoAlt: "Ambiance de soin apaisante au cabinet",
  },
  ar: {
    monitorLabel: "السكري · 7 أيام",
    inRange: "ضمن الهدف",
    reading: "متابعة تطمئن",
    leaf: "نهج مستدام",
    photoAlt: "أجواء رعاية هادئة في العيادة",
  },
};

/**
 * Stable Unsplash photo — soft green leaves / calm wellness texture (not a
 * cheesy stock doctor). Rendered low-opacity behind the glass card.
 * Source: https://unsplash.com/photos/green-leafed-plant-IGfIGP5ONV0 (Unsplash License).
 */
const PHOTO_SRC =
  "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?auto=format&fit=crop&w=900&q=70";

export function HeroArt({
  locale = "fr",
  className,
  /** Render the Unsplash photo layer. Default true; gradient-only if false. */
  withPhoto = true,
}: {
  locale?: "fr" | "ar";
  className?: string;
  withPhoto?: boolean;
}) {
  const t = COPY[locale];
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const [imgOk, setImgOk] = React.useState(withPhoto);

  // Trigger the one-shot draw-in shortly after mount (so the dasharray is in place first).
  React.useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const id = requestAnimationFrame(() => node.classList.add("hero-art-in"));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div
      ref={rootRef}
      className={cn("hero-art relative mx-auto w-full max-w-md", className)}
      aria-hidden="true"
    >
      {/* Ambient mint halo */}
      <div
        className="absolute -inset-6 -z-10 rounded-[2.5rem] opacity-70 blur-2xl"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 40%, hsl(159 56% 40% / 0.22), transparent 70%)",
        }}
      />

      {/* Glass photo card */}
      <div className="relative overflow-hidden rounded-card border border-white/50 bg-gradient-to-br from-primary/90 to-primary-deep shadow-soft-lg">
        {/* Photo layer (graceful fallback to the gradient above) */}
        {imgOk && (
          <Image
            src={PHOTO_SRC}
            alt={t.photoAlt}
            width={900}
            height={760}
            priority={false}
            onError={() => setImgOk(false)}
            className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-luminosity"
          />
        )}
        {/* Evergreen veil so text/curve always reads on top of any photo */}
        <div className="absolute inset-0 bg-gradient-to-tr from-primary-deep/60 via-primary/30 to-transparent" />

        {/* Inner content padding */}
        <div className="relative p-5 sm:p-6">
          {/* Top row — monitor label + live pill */}
          <div className="flex items-center justify-between">
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-white/80">
              {t.monitorLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-pill bg-white/15 px-2.5 py-1 text-[0.65rem] font-medium text-white backdrop-blur-sm">
              <span className="hero-art-dot inline-block h-1.5 w-1.5 rounded-full bg-emerald-300" />
              {t.inRange}
            </span>
          </div>

          {/* The glucose monitor SVG */}
          <svg
            viewBox="0 0 300 170"
            className="mt-4 w-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* grid */}
            <g stroke="rgba(255,255,255,0.12)" strokeWidth="1">
              <line x1="0" y1="40" x2="300" y2="40" />
              <line x1="0" y1="80" x2="300" y2="80" />
              <line x1="0" y1="120" x2="300" y2="120" />
            </g>
            {/* target band */}
            <rect
              x="0"
              y="64"
              width="300"
              height="44"
              fill="rgba(110,231,183,0.12)"
            />

            {/* area fill under the curve */}
            <path
              className="hero-art-area"
              d="M4 120 C40 112 56 70 92 78 C128 86 150 52 186 60 C222 68 250 92 296 70 L296 160 L4 160 Z"
              fill="url(#heroAreaGrad)"
            />
            {/* the brand curve — inks itself in */}
            <path
              className="hero-art-curve"
              d="M4 120 C40 112 56 70 92 78 C128 86 150 52 186 60 C222 68 250 92 296 70"
              fill="none"
              stroke="#FBF9F4"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* floating data points */}
            <g className="hero-art-points">
              <circle cx="92" cy="78" r="4" fill="#FBF9F4" />
              <circle cx="186" cy="60" r="4" fill="#FBF9F4" />
              {/* the focal terracotta reading */}
              <circle cx="296" cy="70" r="5" fill="hsl(17 65% 55%)" />
              <circle
                cx="296"
                cy="70"
                r="9"
                fill="none"
                stroke="hsl(17 65% 55%)"
                strokeOpacity="0.4"
                strokeWidth="2"
              />
            </g>

            <defs>
              <linearGradient id="heroAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FBF9F4" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#FBF9F4" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          <p className="mt-3 font-mono text-[0.7rem] lowercase tracking-wide text-white/70">
            {t.reading}
          </p>
        </div>
      </div>

      {/* Floating stat chip — bottom-left, overlaps the card */}
      <div className="hero-art-float-a absolute -bottom-5 -start-4 hidden items-center gap-2 rounded-pill border border-border/60 bg-card/95 px-3 py-2 shadow-soft backdrop-blur-sm sm:flex">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary-light text-primary">
          <HeartPulse className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </span>
        <span className="text-xs font-semibold text-foreground">
          {locale === "ar" ? "متابعة منتظمة" : "Suivi régulier"}
        </span>
      </div>

      {/* Floating leaf chip — top-right, overlaps the card */}
      <div className="hero-art-float-b absolute -end-3 -top-4 hidden items-center gap-2 rounded-pill border border-border/60 bg-card/95 px-3 py-2 shadow-soft backdrop-blur-sm sm:flex">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary-light text-primary">
          <Leaf className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </span>
        <span className="text-xs font-semibold text-foreground">{t.leaf}</span>
      </div>

      <style>{`
        .hero-art-curve {
          stroke-dasharray: 620;
          stroke-dashoffset: 620;
        }
        .hero-art-area { opacity: 0; }
        .hero-art-points { opacity: 0; }
        .hero-art.hero-art-in .hero-art-curve {
          transition: stroke-dashoffset 1.6s cubic-bezier(0.22, 1, 0.36, 1);
          stroke-dashoffset: 0;
        }
        .hero-art.hero-art-in .hero-art-area {
          transition: opacity 0.9s ease 0.8s;
          opacity: 1;
        }
        .hero-art.hero-art-in .hero-art-points {
          transition: opacity 0.6s ease 1.2s;
          opacity: 1;
        }
        .hero-art-float-a { animation: hero-float 6s ease-in-out infinite; }
        .hero-art-float-b { animation: hero-float 7s ease-in-out infinite reverse; }
        .hero-art-dot { animation: hero-pulse 2.4s ease-in-out infinite; }
        @keyframes hero-float {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-6px); }
        }
        @keyframes hero-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%      { opacity: 0.5; transform: scale(1.3); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-art-curve { stroke-dashoffset: 0 !important; transition: none !important; }
          .hero-art-area, .hero-art-points { opacity: 1 !important; transition: none !important; }
          .hero-art-float-a, .hero-art-float-b, .hero-art-dot { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
