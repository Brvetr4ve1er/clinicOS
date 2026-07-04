import * as React from "react";
import { cn } from "@/lib/utils";
import { CountUp } from "@/components/ui/count-up";

export interface StatCardProps {
  /** Static display value (e.g. "IDF / EASD"). Ignored when `countTo` is set. */
  value?: string;
  /** When provided, the card animates 0 → countTo on scroll-in. */
  countTo?: number;
  /** Rendered before the counted number (e.g. "+"). */
  prefix?: string;
  /** Rendered after the counted number (e.g. "★", " ans"). */
  suffix?: string;
  label: string;
  icon?: React.ReactNode;
  locale?: "fr" | "ar";
  className?: string;
}

export function StatCard({
  value,
  countTo,
  prefix,
  suffix,
  label,
  icon,
  locale = "fr",
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-1 rounded-2xl bg-card p-4 text-center ring-1 ring-border/60",
        "transition-shadow hover:shadow-md",
        className
      )}
    >
      {icon && (
        <span aria-hidden="true" className="text-primary mb-1">
          {icon}
        </span>
      )}
      <span className="font-display text-2xl font-bold text-foreground md:text-3xl">
        {typeof countTo === "number" ? (
          <CountUp
            end={countTo}
            prefix={prefix}
            suffix={suffix}
            locale={locale}
          />
        ) : (
          value
        )}
      </span>
      <span className="text-xs uppercase tracking-wide text-muted-foreground md:text-sm">
        {label}
      </span>
    </div>
  );
}
