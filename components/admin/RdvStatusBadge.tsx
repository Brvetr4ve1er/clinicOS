import * as React from "react";
import { cn } from "@/lib/utils";
import type { RdvStatus } from "@/lib/admin/types";

const LABELS: Record<RdvStatus, string> = {
  pending: "En attente",
  confirmed: "Confirmé",
  rescheduled: "Reporté",
  done: "Terminé",
  cancelled: "Annulé",
};

const STYLES: Record<RdvStatus, string> = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  confirmed: "bg-primary-light text-primary border-primary/20",
  rescheduled: "bg-sky-50 text-sky-700 border-sky-200",
  done: "bg-secondary text-muted-foreground border-border/60",
  cancelled: "bg-rose-50 text-rose-700 border-rose-200",
};

const DOT: Record<RdvStatus, string> = {
  pending: "bg-amber-500",
  confirmed: "bg-primary",
  rescheduled: "bg-sky-500",
  done: "bg-muted-foreground/70",
  cancelled: "bg-rose-500",
};

export interface RdvStatusBadgeProps {
  status: RdvStatus;
  /** "sm" reduces padding for table cells. */
  size?: "sm" | "md";
  className?: string;
}

export function RdvStatusBadge({ status, size = "md", className }: RdvStatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-medium",
        size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs",
        STYLES[status],
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", DOT[status])} aria-hidden="true" />
      {LABELS[status]}
    </span>
  );
}

export const RDV_STATUS_LABELS = LABELS;
