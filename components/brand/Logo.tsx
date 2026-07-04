import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { LogoMark } from "./LogoMark";

/**
 * Full brand lockup — mark + wordmark.
 * Wordmark: "Omni-Diabétologie" in Montserrat with a terracotta accent dot,
 * plus a Space-Mono micro-label underneath for the clinical signature.
 */
export function Logo({
  className,
  href = "/",
  locale = "fr",
  size = "md",
  showWordmark = true,
}: {
  className?: string;
  href?: string;
  locale?: "fr" | "ar";
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
}) {
  const markSize =
    size === "sm" ? "h-8 w-8" : size === "lg" ? "h-12 w-12" : "h-10 w-10";
  const brandSize =
    size === "sm" ? "text-base" : size === "lg" ? "text-2xl" : "text-xl";

  const sub =
    locale === "ar" ? "طب السكري والغدد" : "DIABÉTOLOGIE · CONSTANTINE";

  const content = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className={markSize} />
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display font-bold tracking-tight text-primary",
              brandSize
            )}
          >
            Omni<span className="text-accent">·</span>Diabétologie
          </span>
          <span className="mt-1 font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
            {sub}
          </span>
        </span>
      )}
    </span>
  );

  if (href) {
    return (
      <Link href={href} aria-label="Omni-Diabétologie — accueil" className="inline-flex">
        {content}
      </Link>
    );
  }
  return content;
}
