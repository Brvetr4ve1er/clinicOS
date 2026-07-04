"use client";

import * as React from "react";
import { MapPin, Video, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Rdv } from "@/lib/admin/types";
import { RdvStatusBadge } from "./RdvStatusBadge";
import { fmtDateTimeFr } from "@/lib/admin/format";

export interface RdvTableProps {
  rdvs: Rdv[];
  onRowClick?: (id: string) => void;
}

export function RdvTable({ rdvs, onRowClick }: RdvTableProps) {
  if (rdvs.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border/60 bg-card/50 p-8 text-center">
        <p className="text-sm font-medium text-foreground">Aucun rendez-vous</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Ajustez les filtres ou créez un nouveau rendez-vous.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border/60 bg-card shadow-soft overflow-hidden">
      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full divide-y divide-border/60">
          <thead className="bg-surface-alt/60 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-3 text-left font-medium">
                Patient
              </th>
              <th scope="col" className="px-4 py-3 text-left font-medium">
                Service
              </th>
              <th scope="col" className="px-4 py-3 text-left font-medium">
                Date · Heure
              </th>
              <th scope="col" className="px-4 py-3 text-left font-medium">
                Type
              </th>
              <th scope="col" className="px-4 py-3 text-left font-medium">
                Statut
              </th>
              <th scope="col" className="px-2 py-3 text-right font-medium sr-only">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60 text-sm">
            {rdvs.map((r) => (
              <tr
                key={r.id}
                tabIndex={0}
                onClick={() => onRowClick?.(r.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onRowClick?.(r.id);
                  }
                }}
                className="cursor-pointer hover:bg-secondary/50 transition-colors focus-visible:outline-none focus-visible:bg-secondary/70"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary-light text-[10px] font-semibold text-primary">
                      {r.patientName
                        .split(" ")
                        .map((s) => s[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </span>
                    <span className="font-medium text-foreground">{r.patientName}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-foreground/80">{r.serviceLabelFr}</td>
                <td className="px-4 py-3 text-foreground/80 whitespace-nowrap tabular-nums">
                  {fmtDateTimeFr(r.date)}
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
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
                </td>
                <td className="px-4 py-3">
                  <RdvStatusBadge status={r.status} size="sm" />
                </td>
                <td className="px-2 py-3 text-right">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground">
                    <MoreHorizontal className="h-3.5 w-3.5" />
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <ul className="md:hidden divide-y divide-border/60">
        {rdvs.map((r) => (
          <li key={r.id}>
            <button
              type="button"
              onClick={() => onRowClick?.(r.id)}
              className={cn(
                "w-full text-left px-4 py-3 hover:bg-secondary/50 transition-colors focus-visible:outline-none focus-visible:bg-secondary/70"
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-medium text-foreground truncate">{r.patientName}</p>
                  <p className="text-xs text-muted-foreground truncate">{r.serviceLabelFr}</p>
                  <p className="mt-1 text-xs text-muted-foreground tabular-nums">{fmtDateTimeFr(r.date)}</p>
                </div>
                <RdvStatusBadge status={r.status} size="sm" />
              </div>
              <div className="mt-2 text-[11px] text-muted-foreground inline-flex items-center gap-1">
                {r.type === "teleconsultation" ? (
                  <>
                    <Video className="h-3 w-3" /> Téléconsultation
                  </>
                ) : (
                  <>
                    <MapPin className="h-3 w-3" /> Cabinet
                  </>
                )}
              </div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
