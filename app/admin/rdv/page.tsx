"use client";

import * as React from "react";
import { Plus, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/admin/PageHeader";
import { RdvTable } from "@/components/admin/RdvTable";
import { RdvDrawer } from "@/components/admin/RdvDrawer";
import { NewRdvDrawer } from "@/components/admin/NewRdvDrawer";
import { MOCK_RDVS, TODAY } from "@/lib/admin/mock";
import type { Rdv, RdvStatus } from "@/lib/admin/types";
import { RDV_STATUS_LABELS } from "@/components/admin/RdvStatusBadge";

type Filter = "all" | "upcoming" | RdvStatus;

const FILTERS: Array<{ key: Filter; label: string }> = [
  { key: "all", label: "Tous" },
  { key: "upcoming", label: "À venir" },
  { key: "pending", label: RDV_STATUS_LABELS.pending },
  { key: "confirmed", label: RDV_STATUS_LABELS.confirmed },
  { key: "rescheduled", label: RDV_STATUS_LABELS.rescheduled },
  { key: "done", label: RDV_STATUS_LABELS.done },
  { key: "cancelled", label: RDV_STATUS_LABELS.cancelled },
];

export default function RdvPage() {
  const [rdvs, setRdvs] = React.useState<Rdv[]>(MOCK_RDVS);
  const [filter, setFilter] = React.useState<Filter>("all");
  const [query, setQuery] = React.useState("");
  const [openId, setOpenId] = React.useState<string | null>(null);
  const [newOpen, setNewOpen] = React.useState(false);

  // Sort: future first (closest to now), then past descending
  const sorted = React.useMemo(() => {
    const arr = [...rdvs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return arr;
  }, [rdvs]);

  const filtered = React.useMemo(() => {
    const now = TODAY.getTime();
    const q = query.trim().toLowerCase();
    return sorted.filter((r) => {
      if (filter === "upcoming") {
        if (new Date(r.date).getTime() < now) return false;
      } else if (filter !== "all" && r.status !== filter) {
        return false;
      }
      if (q && !r.patientName.toLowerCase().includes(q) && !r.serviceLabelFr.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [sorted, filter, query]);

  const counts = React.useMemo(() => {
    const c: Record<Filter, number> = {
      all: rdvs.length,
      upcoming: rdvs.filter((r) => new Date(r.date).getTime() >= TODAY.getTime()).length,
      pending: 0,
      confirmed: 0,
      rescheduled: 0,
      done: 0,
      cancelled: 0,
    };
    for (const r of rdvs) c[r.status]++;
    return c;
  }, [rdvs]);

  const openRdv = rdvs.find((r) => r.id === openId) ?? null;

  const handleStatusChange = (id: string, next: RdvStatus) => {
    setRdvs((prev) => prev.map((r) => (r.id === id ? { ...r, status: next } : r)));
  };

  return (
    <div className="px-4 md:px-6 lg:px-8 pb-12">
      <PageHeader
        eyebrow="Cabinet"
        title="Rendez-vous"
        description={`${rdvs.length} rendez-vous au total · gestion des statuts et du suivi.`}
        actions={
          <Button size="sm" onClick={() => setNewOpen(true)}>
            <Plus className="h-4 w-4" />
            Nouveau RDV
          </Button>
        }
      />

      <div className="mt-6 flex flex-col gap-3">
        {/* Search */}
        <div className="relative max-w-md">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher par patient ou service…"
            className="h-10 w-full rounded-lg border border-input bg-card pl-9 pr-3 text-sm placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Rechercher"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap",
                filter === f.key
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
              aria-pressed={filter === f.key}
            >
              {f.label}
              <span
                className={cn(
                  "rounded-full px-1.5 py-0 text-[10px]",
                  filter === f.key ? "bg-white/15" : "bg-muted text-muted-foreground"
                )}
              >
                {counts[f.key]}
              </span>
            </button>
          ))}
        </div>

        <p className="text-[11px] text-muted-foreground">
          {filtered.length} résultat{filtered.length > 1 ? "s" : ""}
        </p>

        <RdvTable rdvs={filtered} onRowClick={(id) => setOpenId(id)} />
      </div>

      <RdvDrawer
        rdv={openRdv}
        open={!!openId}
        onOpenChange={(o) => !o && setOpenId(null)}
        onStatusChange={handleStatusChange}
      />
      <NewRdvDrawer open={newOpen} onOpenChange={setNewOpen} />
    </div>
  );
}
