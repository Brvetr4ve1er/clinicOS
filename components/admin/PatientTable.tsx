import * as React from "react";
import Link from "next/link";
import { Phone, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import type { Patient, PatientStatus } from "@/lib/admin/types";
import { fmtRelativeFr, fmtNumericDateFr } from "@/lib/admin/format";
import { TODAY } from "@/lib/admin/mock";

const STATUS_VARIANT: Record<PatientStatus, BadgeProps["variant"]> = {
  actif: "success",
  suivi: "soft",
  inactif: "muted",
  nouveau: "warning",
};

const STATUS_LABEL: Record<PatientStatus, string> = {
  actif: "Actif",
  suivi: "Suivi",
  inactif: "Inactif",
  nouveau: "Nouveau",
};

export interface PatientTableProps {
  patients: Patient[];
}

export function PatientTable({ patients }: PatientTableProps) {
  if (patients.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-card/50 p-8 text-center">
        <p className="text-sm font-medium text-foreground">Aucun patient</p>
        <p className="mt-1 text-xs text-muted-foreground">Ajustez les filtres ou créez une fiche.</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden">
      <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full divide-y divide-border text-sm">
          <thead className="bg-surface-alt text-[11px] uppercase tracking-wider text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-2.5 text-left font-medium">
                Patient
              </th>
              <th scope="col" className="px-4 py-2.5 text-left font-medium">
                Âge
              </th>
              <th scope="col" className="px-4 py-2.5 text-left font-medium">
                Condition
              </th>
              <th scope="col" className="px-4 py-2.5 text-left font-medium">
                Téléphone
              </th>
              <th scope="col" className="px-4 py-2.5 text-left font-medium">
                Dernière visite
              </th>
              <th scope="col" className="px-4 py-2.5 text-left font-medium">
                Prochain RDV
              </th>
              <th scope="col" className="px-4 py-2.5 text-left font-medium">
                Statut
              </th>
              <th scope="col" className="px-2 py-2.5 text-right font-medium">
                <span className="sr-only">Détail</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {patients.map((p) => (
              <tr key={p.id} className="hover:bg-muted/40 transition-colors">
                <td className="px-4 py-2.5 align-middle">
                  <Link
                    href={`/admin/patients/${p.id}`}
                    className="flex items-center gap-2.5 group"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary-light text-xs font-semibold text-primary">
                      {p.initials}
                    </span>
                    <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                      {p.fullName}
                    </span>
                  </Link>
                </td>
                <td className="px-4 py-2.5 align-middle text-foreground/80 tabular-nums">
                  {p.age} ans
                </td>
                <td className="px-4 py-2.5 align-middle text-foreground/80">
                  {p.conditionLabelFr}
                </td>
                <td className="px-4 py-2.5 align-middle text-muted-foreground whitespace-nowrap">
                  <a
                    href={`tel:${p.phone.replace(/\s/g, "")}`}
                    className="inline-flex items-center gap-1 hover:text-foreground"
                  >
                    <Phone className="h-3 w-3" />
                    {p.phone}
                  </a>
                </td>
                <td className="px-4 py-2.5 align-middle text-muted-foreground whitespace-nowrap">
                  {p.lastVisitAt ? fmtRelativeFr(p.lastVisitAt, TODAY) : "—"}
                </td>
                <td className="px-4 py-2.5 align-middle text-foreground/80 whitespace-nowrap">
                  {p.nextRdvAt ? fmtNumericDateFr(p.nextRdvAt) : "—"}
                </td>
                <td className="px-4 py-2.5 align-middle">
                  <Badge variant={STATUS_VARIANT[p.status]}>{STATUS_LABEL[p.status]}</Badge>
                </td>
                <td className="px-2 py-2.5 text-right align-middle">
                  <Link
                    href={`/admin/patients/${p.id}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                    aria-label={`Voir la fiche de ${p.fullName}`}
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <ul className="md:hidden divide-y divide-border">
        {patients.map((p) => (
          <li key={p.id}>
            <Link
              href={`/admin/patients/${p.id}`}
              className={cn("flex items-start gap-3 px-4 py-3 hover:bg-muted/40 transition-colors")}
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary-light text-xs font-semibold text-primary shrink-0">
                {p.initials}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-medium text-foreground truncate">{p.fullName}</p>
                  <Badge variant={STATUS_VARIANT[p.status]}>{STATUS_LABEL[p.status]}</Badge>
                </div>
                <p className="text-xs text-muted-foreground truncate">
                  {p.age} ans · {p.conditionLabelFr}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Dernière visite : {p.lastVisitAt ? fmtRelativeFr(p.lastVisitAt, TODAY) : "—"}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
