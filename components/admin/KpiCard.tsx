import * as React from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { fmtPctSigned } from "@/lib/admin/format";

export interface KpiCardProps {
  label: string;
  value: React.ReactNode;
  /** Optional unit/suffix shown after the value (e.g. "%", "/ 5"). */
  suffix?: string;
  icon?: React.ComponentType<{ className?: string }>;
  /** Signed delta in percent — controls the up/down chip styling. */
  deltaPct?: number;
  /** Friendly comparison label, e.g. "vs sem. précédente". */
  deltaLabel?: string;
  /** Optional small bottom slot, e.g. mini visual or aux text. */
  footer?: React.ReactNode;
  className?: string;
}

export function KpiCard({
  label,
  value,
  suffix,
  icon: Icon,
  deltaPct,
  deltaLabel,
  footer,
  className,
}: KpiCardProps) {
  const positive = typeof deltaPct === "number" && deltaPct > 0;
  const negative = typeof deltaPct === "number" && deltaPct < 0;

  return (
    <div className={cn("card-soft card-soft-hover p-5", className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1 space-y-2">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            {label}
          </p>
          <p className="flex items-baseline gap-1 leading-none">
            <span className="text-3xl md:text-4xl font-display font-medium tracking-tight tabular-nums text-foreground">
              {value}
            </span>
            {suffix ? (
              <span className="text-sm font-medium text-muted-foreground">{suffix}</span>
            ) : null}
          </p>
        </div>
        {Icon ? (
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
            <Icon className="h-5 w-5" />
          </span>
        ) : null}
      </div>

      {typeof deltaPct === "number" ? (
        <div className="mt-4 flex items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium tabular-nums",
              positive && "bg-emerald-50 text-emerald-700 border border-emerald-200",
              negative && "bg-rose-50 text-rose-700 border border-rose-200",
              !positive && !negative && "bg-secondary text-muted-foreground border border-border/60"
            )}
          >
            {positive ? (
              <ArrowUpRight className="h-3 w-3" />
            ) : negative ? (
              <ArrowDownRight className="h-3 w-3" />
            ) : null}
            {fmtPctSigned(deltaPct)}
          </span>
          {deltaLabel ? (
            <span className="text-[11px] text-muted-foreground">{deltaLabel}</span>
          ) : null}
        </div>
      ) : null}

      {footer ? <div className="mt-4">{footer}</div> : null}
    </div>
  );
}
