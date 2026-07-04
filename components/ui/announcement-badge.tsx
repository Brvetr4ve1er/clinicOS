import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Announcement badge — pulse dot + label, optional link.
 * Used above the hero to surface new initiatives ("Nouveau : téléconsultation").
 */
export function AnnouncementBadge({
  children,
  href,
  className,
  dotTone = "success",
}: {
  children: React.ReactNode;
  href?: string;
  className?: string;
  dotTone?: "success" | "primary" | "warning";
}) {
  const inner = (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full border border-border bg-card",
        "px-4 py-1.5 text-xs font-medium text-foreground/80",
        "shadow-soft transition-all duration-200",
        "hover:border-primary/30 hover:bg-primary-light hover:text-primary",
        className
      )}
    >
      <span
        className={cn(
          "pulse-dot",
          dotTone === "primary" && "!bg-[hsl(var(--primary))]",
          dotTone === "warning" && "!bg-amber-500"
        )}
        aria-hidden="true"
      />
      {children}
    </span>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex">
        {inner}
      </Link>
    );
  }
  return inner;
}
