"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { Events } from "@/lib/utils/analytics";
import { cn } from "@/lib/utils";

export interface LanguageSwitcherProps {
  locale?: "fr" | "ar";
  className?: string;
}

const STORAGE_KEY = "preferred-locale";

/**
 * FR | عر toggle. Persists choice in localStorage and switches the path
 * between `/...` (French) and `/ar/...` (Arabic).
 */
export function LanguageSwitcher({
  locale = "fr",
  className,
}: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname() ?? "/";

  const switchTo = (target: "fr" | "ar") => {
    if (target === locale) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, target);
    } catch {
      /* ignored — private mode etc */
    }
    Events.languageSwitch(target);

    const next =
      target === "ar"
        ? pathname.startsWith("/ar")
          ? pathname
          : `/ar${pathname === "/" ? "" : pathname}`
        : pathname.startsWith("/ar")
          ? pathname.replace(/^\/ar/, "") || "/"
          : pathname;

    router.push(next);
  };

  return (
    <div
      role="group"
      aria-label={locale === "ar" ? "تبديل اللغة" : "Changer de langue"}
      className={cn(
        "inline-flex items-center rounded-full border border-border/70 bg-card/70 backdrop-blur-sm p-0.5 text-xs",
        "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.4)]",
        className
      )}
    >
      <button
        type="button"
        onClick={() => switchTo("fr")}
        aria-pressed={locale === "fr"}
        className={cn(
          "rounded-full px-3 py-1 font-semibold transition-all duration-200",
          locale === "fr"
            ? "bg-primary text-primary-foreground shadow-soft"
            : "text-muted-foreground hover:text-foreground hover:-translate-y-px"
        )}
      >
        FR
      </button>
      <span
        aria-hidden="true"
        className="mx-0.5 h-3.5 w-px bg-border/80"
      />
      <button
        type="button"
        onClick={() => switchTo("ar")}
        aria-pressed={locale === "ar"}
        className={cn(
          "rounded-full px-3 py-1 font-semibold transition-all duration-200",
          locale === "ar"
            ? "bg-primary text-primary-foreground shadow-soft"
            : "text-muted-foreground hover:text-foreground hover:-translate-y-px"
        )}
      >
        عر
      </button>
    </div>
  );
}
