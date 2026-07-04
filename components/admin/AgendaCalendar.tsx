"use client";

import * as React from "react";
import {
  addDays,
  addMonths,
  addWeeks,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { fr } from "date-fns/locale";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { Rdv } from "@/lib/admin/types";
import { fmtTime } from "@/lib/admin/format";

type View = "week" | "month";

export interface AgendaCalendarProps {
  rdvs: Rdv[];
  /** Anchor date — defaults to TODAY (caller passes in to stay deterministic). */
  initialDate: Date;
  onRdvClick?: (rdvId: string) => void;
}

const SLOTS: Array<{ hour: number; minute: number; label: string }> = [];
for (let h = 9; h <= 16; h++) {
  SLOTS.push({ hour: h, minute: 0, label: `${String(h).padStart(2, "0")}:00` });
  SLOTS.push({ hour: h, minute: 30, label: `${String(h).padStart(2, "0")}:30` });
}
// Cap at 16:30
SLOTS.pop();

const SLOT_HEIGHT = 36; // px per 30-min slot

function startOfMondayWeek(d: Date): Date {
  return startOfWeek(d, { weekStartsOn: 1 });
}

const STATUS_TINT: Record<Rdv["status"], string> = {
  pending: "bg-amber-50 border-amber-200 text-amber-900",
  confirmed: "bg-primary-light border-primary/30 text-primary",
  rescheduled: "bg-sky-50 border-sky-200 text-sky-900",
  done: "bg-secondary border-border/60 text-muted-foreground",
  cancelled: "bg-rose-50 border-rose-200 text-rose-700 line-through opacity-70",
};

export function AgendaCalendar({ rdvs, initialDate, onRdvClick }: AgendaCalendarProps) {
  const [view, setView] = React.useState<View>("week");
  const [anchor, setAnchor] = React.useState<Date>(initialDate);

  // Navigation
  const prev = () => setAnchor((d) => (view === "week" ? addWeeks(d, -1) : addMonths(d, -1)));
  const next = () => setAnchor((d) => (view === "week" ? addWeeks(d, 1) : addMonths(d, 1)));
  const today = () => setAnchor(initialDate);

  const title =
    view === "week"
      ? `Semaine du ${format(startOfMondayWeek(anchor), "d MMMM", { locale: fr })}`
      : format(anchor, "MMMM yyyy", { locale: fr });

  return (
    <div className="flex flex-col gap-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Button variant="outline" size="sm" onClick={prev} aria-label="Précédent">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={today}>
            Aujourd'hui
          </Button>
          <Button variant="outline" size="sm" onClick={next} aria-label="Suivant">
            <ChevronRight className="h-4 w-4" />
          </Button>
          <p className="ms-2 font-display text-base font-medium tracking-tight text-foreground capitalize">{title}</p>
        </div>
        <div className="inline-flex rounded-full border border-border/60 bg-card p-0.5 shadow-soft">
          <button
            type="button"
            onClick={() => setView("week")}
            className={cn(
              "px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors",
              view === "week"
                ? "bg-primary text-primary-foreground shadow-soft"
                : "text-muted-foreground hover:text-foreground"
            )}
            aria-pressed={view === "week"}
          >
            Semaine
          </button>
          <button
            type="button"
            onClick={() => setView("month")}
            className={cn(
              "px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors",
              view === "month"
                ? "bg-primary text-primary-foreground shadow-soft"
                : "text-muted-foreground hover:text-foreground"
            )}
            aria-pressed={view === "month"}
          >
            Mois
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="rounded-card border border-border/60 bg-card shadow-soft overflow-hidden">
        {view === "week" ? (
          <WeekView anchor={anchor} rdvs={rdvs} today={initialDate} onRdvClick={onRdvClick} />
        ) : (
          <MonthView anchor={anchor} rdvs={rdvs} today={initialDate} onRdvClick={onRdvClick} />
        )}
      </div>
    </div>
  );
}

// ------- Week view -------

function WeekView({
  anchor,
  rdvs,
  today,
  onRdvClick,
}: {
  anchor: Date;
  rdvs: Rdv[];
  today: Date;
  onRdvClick?: (id: string) => void;
}) {
  const weekStart = startOfMondayWeek(anchor);
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  // Group rdvs by day for fast lookup
  const byDay = React.useMemo(() => {
    const map = new Map<string, Rdv[]>();
    for (const r of rdvs) {
      const d = new Date(r.date);
      const key = format(d, "yyyy-MM-dd");
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(r);
    }
    return map;
  }, [rdvs]);

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[760px]">
        {/* Header */}
        <div className="grid grid-cols-[60px_repeat(7,minmax(0,1fr))] border-b border-border/60 bg-surface-alt/60">
          <div className="px-2 py-2 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            Heure
          </div>
          {days.map((day) => {
            const isToday = isSameDay(day, today);
            const isFriday = day.getDay() === 5;
            return (
              <div
                key={day.toISOString()}
                className={cn(
                  "px-2 py-2 text-center border-l border-border/60",
                  isToday && "bg-primary-light/60"
                )}
              >
                <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  {format(day, "EEE", { locale: fr })}
                </p>
                <p
                  className={cn(
                    "mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full font-display text-sm leading-none tabular-nums",
                    isToday ? "bg-primary text-primary-foreground" : "text-foreground",
                    isFriday && !isToday && "text-muted-foreground"
                  )}
                >
                  {format(day, "d")}
                </p>
              </div>
            );
          })}
        </div>

        {/* Body */}
        <div className="grid grid-cols-[60px_repeat(7,minmax(0,1fr))] relative">
          {/* Time column */}
          <div>
            {SLOTS.map((slot, i) => (
              <div
                key={i}
                style={{ height: SLOT_HEIGHT }}
                className="border-b border-border/40 px-2 pt-1 text-[10px] text-muted-foreground tabular-nums"
              >
                {slot.minute === 0 ? slot.label : ""}
              </div>
            ))}
          </div>

          {/* Day columns */}
          {days.map((day) => {
            const dayRdvs = byDay.get(format(day, "yyyy-MM-dd")) ?? [];
            const isFriday = day.getDay() === 5;
            return (
              <div key={day.toISOString()} className="relative border-l border-border/60">
                {SLOTS.map((slot, i) => (
                  <div
                    key={i}
                    style={{ height: SLOT_HEIGHT }}
                    className={cn(
                      "border-b border-border/30",
                      slot.minute === 0 && "border-b-border/60",
                      isFriday && "bg-secondary/30"
                    )}
                  />
                ))}
                {isFriday && (
                  <div className="absolute inset-0 flex items-start justify-center pt-3 pointer-events-none">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground bg-card px-2 py-0.5 rounded-full border border-border/60">
                      Fermé
                    </span>
                  </div>
                )}
                {dayRdvs.map((r) => {
                  const d = new Date(r.date);
                  const startMinutes = d.getHours() * 60 + d.getMinutes();
                  const baseMinutes = 9 * 60;
                  const top = ((startMinutes - baseMinutes) / 30) * SLOT_HEIGHT;
                  const height = Math.max(28, (r.durationMin / 30) * SLOT_HEIGHT - 2);
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => onRdvClick?.(r.id)}
                      style={{ top, height }}
                      className={cn(
                        "absolute inset-x-0.5 rounded-lg border px-1.5 py-1 text-left text-[10px] leading-tight overflow-hidden",
                        "hover:shadow-soft hover:z-10 hover:scale-[1.02] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        STATUS_TINT[r.status]
                      )}
                    >
                      <p className="font-semibold truncate tabular-nums">{fmtTime(d)} · {r.patientName}</p>
                      <p className="truncate opacity-80">{r.serviceLabelFr}</p>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ------- Month view -------

function MonthView({
  anchor,
  rdvs,
  today,
  onRdvClick,
}: {
  anchor: Date;
  rdvs: Rdv[];
  today: Date;
  onRdvClick?: (id: string) => void;
}) {
  const monthStart = startOfMonth(anchor);
  const gridStart = startOfMondayWeek(monthStart);
  // 6 weeks max
  const days = Array.from({ length: 42 }, (_, i) => addDays(gridStart, i));

  const byDay = React.useMemo(() => {
    const map = new Map<string, Rdv[]>();
    for (const r of rdvs) {
      const d = new Date(r.date);
      const key = format(d, "yyyy-MM-dd");
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(r);
    }
    // Sort each day's rdvs by time
    for (const [, arr] of map) {
      arr.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }
    return map;
  }, [rdvs]);

  const dayHeaders = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

  return (
    <div>
      {/* Header */}
      <div className="grid grid-cols-7 border-b border-border/60 bg-surface-alt/60">
        {dayHeaders.map((h) => (
          <div
            key={h}
            className="px-2 py-2 text-center text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
          >
            {h}
          </div>
        ))}
      </div>

      {/* Cells */}
      <div className="grid grid-cols-7">
        {days.map((day, idx) => {
          const inMonth = isSameMonth(day, anchor);
          const isToday = isSameDay(day, today);
          const isFriday = day.getDay() === 5;
          const key = format(day, "yyyy-MM-dd");
          const dayRdvs = byDay.get(key) ?? [];
          const visible = dayRdvs.slice(0, 3);
          const overflow = dayRdvs.length - visible.length;

          return (
            <div
              key={idx}
              className={cn(
                "min-h-[88px] sm:min-h-[110px] border-b border-r border-border/60 p-1.5 flex flex-col gap-1",
                idx % 7 === 6 && "border-r-0",
                !inMonth && "bg-secondary/30 text-muted-foreground/60",
                isFriday && inMonth && "bg-secondary/20",
                isToday && "bg-primary-light/40"
              )}
            >
              <p
                className={cn(
                  "self-end inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium tabular-nums",
                  isToday ? "bg-primary text-primary-foreground" : "text-foreground"
                )}
              >
                {format(day, "d")}
              </p>

              <div className="flex flex-col gap-0.5 -mt-1">
                {visible.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => onRdvClick?.(r.id)}
                    className={cn(
                      "rounded-lg border px-1.5 py-0.5 text-left text-[10px] leading-tight truncate transition-shadow hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      STATUS_TINT[r.status]
                    )}
                  >
                    <span className="font-semibold tabular-nums">{fmtTime(r.date)}</span>{" "}
                    <span className="opacity-90">{r.patientName}</span>
                  </button>
                ))}
                {overflow > 0 ? (
                  <p className="text-[10px] text-muted-foreground px-1">+{overflow} autres</p>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
