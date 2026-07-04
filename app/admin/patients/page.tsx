"use client";

import * as React from "react";
import { Plus, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/admin/PageHeader";
import { PatientTable } from "@/components/admin/PatientTable";
import { MOCK_PATIENTS, CONDITION_LABELS_FR } from "@/lib/admin/mock";
import type { PatientCondition, PatientStatus } from "@/lib/admin/types";

type Filter = "all" | PatientStatus | PatientCondition;

export default function PatientsPage() {
  const [filter, setFilter] = React.useState<Filter>("all");
  const [query, setQuery] = React.useState("");

  const filtered = MOCK_PATIENTS.filter((p) => {
    const q = query.trim().toLowerCase();
    if (q && !p.fullName.toLowerCase().includes(q) && !p.phone.includes(q)) {
      return false;
    }
    if (filter === "all") return true;
    if (
      filter === "actif" ||
      filter === "suivi" ||
      filter === "inactif" ||
      filter === "nouveau"
    ) {
      return p.status === filter;
    }
    return p.condition === filter;
  });

  const statusFilters: Array<{ key: Filter; label: string }> = [
    { key: "all", label: "Tous" },
    { key: "actif", label: "Actifs" },
    { key: "suivi", label: "En suivi" },
    { key: "nouveau", label: "Nouveaux" },
    { key: "inactif", label: "Inactifs" },
  ];

  const conditionFilters: Array<{ key: Filter; label: string }> = (
    Object.keys(CONDITION_LABELS_FR) as PatientCondition[]
  ).map((c) => ({ key: c as Filter, label: CONDITION_LABELS_FR[c] }));

  return (
    <div className="px-4 md:px-6 lg:px-8 pb-12">
      <PageHeader
        eyebrow="Patientèle"
        title="Patients"
        description={`${MOCK_PATIENTS.length} patients enregistrés.`}
        actions={
          <Button size="sm">
            <Plus className="h-4 w-4" />
            Nouveau patient
          </Button>
        }
      />

      <div className="mt-6 flex flex-col gap-3">
        <div className="relative max-w-md">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher par nom ou téléphone…"
            className="h-10 w-full rounded-lg border border-input bg-card pl-9 pr-3 text-sm placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Rechercher"
          />
        </div>

        <div className="space-y-2">
          <FilterRow label="Statut" filters={statusFilters} active={filter} onSelect={setFilter} />
          <FilterRow
            label="Condition"
            filters={conditionFilters}
            active={filter}
            onSelect={setFilter}
          />
        </div>

        <p className="text-[11px] text-muted-foreground">
          {filtered.length} résultat{filtered.length > 1 ? "s" : ""}
        </p>

        <PatientTable patients={filtered} />
      </div>
    </div>
  );
}

function FilterRow({
  label,
  filters,
  active,
  onSelect,
}: {
  label: string;
  filters: Array<{ key: Filter; label: string }>;
  active: Filter;
  onSelect: (f: Filter) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-[11px] uppercase tracking-wider font-medium text-muted-foreground pr-2">
        {label}
      </span>
      {filters.map((f) => (
        <button
          key={f.key}
          type="button"
          onClick={() => onSelect(f.key)}
          className={cn(
            "rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
            active === f.key
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted"
          )}
          aria-pressed={active === f.key}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
