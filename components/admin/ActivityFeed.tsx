import * as React from "react";
import { CalendarPlus, CheckCircle2, CalendarCheck, XCircle, UserPlus, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ActivityEvent } from "@/lib/admin/types";
import { fmtRelativeFr } from "@/lib/admin/format";
import { TODAY } from "@/lib/admin/mock";

const ICON: Record<ActivityEvent["kind"], { icon: React.ComponentType<{ className?: string }>; bg: string; fg: string }> = {
  rdv_created: { icon: CalendarPlus, bg: "bg-amber-50", fg: "text-amber-700" },
  rdv_confirmed: { icon: CalendarCheck, bg: "bg-primary-light", fg: "text-primary" },
  rdv_done: { icon: CheckCircle2, bg: "bg-emerald-50", fg: "text-emerald-700" },
  rdv_cancelled: { icon: XCircle, bg: "bg-rose-50", fg: "text-rose-700" },
  patient_added: { icon: UserPlus, bg: "bg-sky-50", fg: "text-sky-700" },
  article_published: { icon: FileText, bg: "bg-violet-50", fg: "text-violet-700" },
};

export interface ActivityFeedProps {
  events: ActivityEvent[];
  className?: string;
}

export function ActivityFeed({ events, className }: ActivityFeedProps) {
  return (
    <ul className={cn("flex flex-col", className)}>
      {events.map((evt, idx) => {
        const meta = ICON[evt.kind];
        const Icon = meta.icon;
        return (
          <li
            key={evt.id}
            className={cn(
              "flex items-start gap-3 py-3",
              idx !== events.length - 1 && "border-b border-border/60"
            )}
          >
            <span
              className={cn(
                "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                meta.bg,
                meta.fg
              )}
              aria-hidden="true"
            >
              <Icon className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-foreground leading-snug">{evt.message}</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">{fmtRelativeFr(evt.date, TODAY)}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
