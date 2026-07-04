"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BentoCardProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  href?: string;
  /** Color tint for the icon's background chip. Hex with alpha works. */
  tint?: string;
  /** Grid spans — caller controls layout from outside. */
  className?: string;
  /** Optional CTA label override. */
  ctaLabel?: string;
  /** Locale for the default CTA label. */
  locale?: "fr" | "ar";
  /** Render a custom inner block (e.g. illustration) above the standard text. */
  children?: React.ReactNode;
}

/**
 * Bento card — flexible content tile for the Services grid + Cloud-style features.
 * - Hover lifts the card, slides the CTA in, and tints the border.
 * - Optional `tint` colors the icon chip.
 */
export function BentoCard({
  title,
  description,
  icon,
  href,
  tint,
  className,
  ctaLabel,
  locale = "fr",
  children,
}: BentoCardProps) {
  const isLink = Boolean(href);
  const Comp: React.ElementType = isLink ? Link : "div";

  const cta = ctaLabel ?? (locale === "ar" ? "اعرف المزيد" : "En savoir plus");

  return (
    <Comp
      // @ts-expect-error — Link accepts href, div doesn't; runtime is safe.
      href={href}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-card border border-border/60",
        "bg-card text-card-foreground",
        "transition-all duration-300",
        "card-soft",
        isLink && "card-soft-hover hover:border-primary/25",
        className
      )}
    >
      {/* Subtle inner gradient sweep — appears on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle at 0% 0%, hsl(159 56% 40% / 0.06), transparent 50%)",
        }}
      />

      <div className="relative flex h-full flex-col gap-3 p-6">
        {icon && (
          <div
            className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-xl text-primary transition-transform duration-300 group-hover:scale-[1.06]"
            style={tint ? { background: tint } : { background: "hsl(var(--primary-light))" }}
          >
            {icon}
          </div>
        )}

        {children}

        <h3 className="text-h3 text-foreground">{title}</h3>
        {description && (
          <p className="text-sm text-muted-foreground line-clamp-3">{description}</p>
        )}

        {isLink && (
          <div className="mt-auto flex items-center gap-1.5 pt-3 text-sm font-medium text-primary">
            <span className="transition-transform duration-300 group-hover:translate-x-0">
              {cta}
            </span>
            <ArrowRight
              className={cn(
                "h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1",
                locale === "ar" && "rotate-180 group-hover:-translate-x-1"
              )}
            />
          </div>
        )}
      </div>
    </Comp>
  );
}
