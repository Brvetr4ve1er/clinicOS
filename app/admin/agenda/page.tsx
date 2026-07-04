"use client";

import * as React from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/admin/PageHeader";
import { AgendaCalendar } from "@/components/admin/AgendaCalendar";
import { RdvDrawer } from "@/components/admin/RdvDrawer";
import { NewRdvDrawer } from "@/components/admin/NewRdvDrawer";
import { MOCK_RDVS, TODAY } from "@/lib/admin/mock";
import type { Rdv, RdvStatus } from "@/lib/admin/types";

export default function AgendaPage() {
  const [rdvs, setRdvs] = React.useState<Rdv[]>(MOCK_RDVS);
  const [openRdvId, setOpenRdvId] = React.useState<string | null>(null);
  const [newOpen, setNewOpen] = React.useState(false);

  const openRdv = rdvs.find((r) => r.id === openRdvId) ?? null;

  const handleStatusChange = (id: string, next: RdvStatus) => {
    setRdvs((prev) => prev.map((r) => (r.id === id ? { ...r, status: next } : r)));
  };

  // Legend
  const LEGEND: Array<{ label: string; cls: string }> = [
    { label: "En attente", cls: "bg-amber-50 border-amber-300" },
    { label: "Confirmé", cls: "bg-primary-light border-primary/30" },
    { label: "Reporté", cls: "bg-sky-50 border-sky-300" },
    { label: "Terminé", cls: "bg-muted border-border" },
    { label: "Annulé", cls: "bg-rose-50 border-rose-300" },
  ];

  return (
    <div className="px-4 md:px-6 lg:px-8 pb-12">
      <PageHeader
        eyebrow="Planning"
        title="Agenda"
        description="Visualiser les rendez-vous par semaine ou par mois. Cliquez sur un événement pour le détailler."
        actions={
          <Button size="sm" onClick={() => setNewOpen(true)}>
            <Plus className="h-4 w-4" />
            Nouveau RDV
          </Button>
        }
      />

      <div className="mt-6">
        <AgendaCalendar
          rdvs={rdvs}
          initialDate={TODAY}
          onRdvClick={(id) => setOpenRdvId(id)}
        />

        {/* Legend */}
        <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
          <span className="font-medium uppercase tracking-wider">Légende</span>
          {LEGEND.map((l) => (
            <span key={l.label} className="inline-flex items-center gap-1.5">
              <span className={`inline-block h-3 w-3 rounded border ${l.cls}`} aria-hidden="true" />
              {l.label}
            </span>
          ))}
        </div>
      </div>

      <RdvDrawer
        rdv={openRdv}
        open={!!openRdvId}
        onOpenChange={(o) => !o && setOpenRdvId(null)}
        onStatusChange={handleStatusChange}
      />
      <NewRdvDrawer open={newOpen} onOpenChange={setNewOpen} />
    </div>
  );
}
