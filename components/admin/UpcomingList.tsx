import * as React from "react";
import Link from "next/link";
import { Clock, MapPin, Video } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Rdv } from "@/lib/admin/types";
import { fmtShortDateFr, fmtTime } from "@/lib/admin/format";
import { RdvStatusBadge } from "./RdvStatusBadge";

export interface UpcomingListProps {
  rdvs: Rdv[];
  className?: string;
}

export function UpcomingList({ rdvs, className }: UpcomingListProps) {
  if (rdvs.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-border/60 bg-secondary/30 px-4 py-6 text-center text-sm text-muted-foreground">
        Aucun rendez-vous à venir.
      </p>
    );
  }
  return (
    <ul className={cn("flex flex-col gap-2", className)}>
      {rdvs.map((r) => (
        <li key={r.id}>
          <Link
            href={`/admin/rdv?id=${r.id}`}
            className="group flex items-start gap-3 rounded-2xl border border-border/60 bg-card p-3 transition-all duration-200 hover:border-primary/30 hover:shadow-soft hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-primary-light text-primary">
              <span className="text-[10px] uppercase tracking-[0.14em]">
                {fmtShortDateFr(r.date).split(" ")[2]}
              </span>
              <span className="font-display text-lg leading-none tabular-nums">
                {new Date(r.date).getDate()}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                <p className="text-sm font-medium text-foreground truncate">{r.patientName}</p>
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground tabular-nums">
                  <Clock className="h-3 w-3" />
                  {fmtTime(r.date)}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground truncate">{r.serviceLabelFr}</p>
              <div className="mt-1.5 flex items-center gap-2 flex-wrap">
                <RdvStatusBadge status={r.status} size="sm" />
                <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                  {r.type === "teleconsultation" ? (
                    <>
                      <Video className="h-3 w-3" /> Téléconsultation
                    </>
                  ) : (
                    <>
                      <MapPin className="h-3 w-3" /> Cabinet
                    </>
                  )}
                </span>
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
