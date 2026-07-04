"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  CalendarPlus,
  Calendar,
  Pencil,
  Save,
  FileText,
  Download,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { RdvStatusBadge } from "./RdvStatusBadge";
import type { Patient, Rdv } from "@/lib/admin/types";
import { TODAY } from "@/lib/admin/mock";
import { fmtDateTimeFr, fmtNumericDateFr, fmtRelativeFr } from "@/lib/admin/format";

const DOC_LABELS: Record<string, string> = {
  ordonnance: "Ordonnance",
  bilan: "Bilan biologique",
  "compte-rendu": "Compte-rendu",
  ecg: "ECG",
  echographie: "Échographie",
  autre: "Autre document",
};

export interface PatientProfileProps {
  patient: Patient;
  rdvs: Rdv[];
}

export function PatientProfile({ patient, rdvs }: PatientProfileProps) {
  const [notes, setNotes] = React.useState(patient.notes);
  const [saved, setSaved] = React.useState(false);

  const handleSaveNotes = () => {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2000);
  };

  const upcoming = rdvs.filter((r) => new Date(r.date) > TODAY);
  const past = rdvs.filter((r) => new Date(r.date) <= TODAY);

  return (
    <div className="px-4 md:px-6 lg:px-8 pb-12">
      {/* Sticky header */}
      <div className="sticky top-14 z-20 -mx-4 md:-mx-6 lg:-mx-8 border-b border-border bg-background/85 px-4 md:px-6 lg:px-8 py-3 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-3 justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <Button asChild variant="ghost" size="sm">
              <Link href="/admin/patients">
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Patients</span>
              </Link>
            </Button>
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary-light text-sm font-semibold text-primary shrink-0">
                {patient.initials}
              </span>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                  Fiche patient · #{patient.id}
                </p>
                <p className="font-display text-base md:text-lg text-foreground leading-tight truncate">
                  {patient.fullName}
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Button asChild variant="outline" size="sm">
              <a href={`tel:${patient.phone.replace(/\s/g, "")}`}>
                <Phone className="h-4 w-4" /> Appeler
              </a>
            </Button>
            <Button size="sm">
              <CalendarPlus className="h-4 w-4" /> Nouveau RDV
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[320px_1fr]">
        {/* Contact panel */}
        <aside className="space-y-4">
          <section className="rounded-2xl border border-border bg-card p-4">
            <h2 className="text-[11px] uppercase tracking-wider font-medium text-muted-foreground mb-3">
              Coordonnées
            </h2>
            <dl className="space-y-2 text-sm">
              <Row label="Téléphone" icon={Phone}>
                <a href={`tel:${patient.phone.replace(/\s/g, "")}`} className="hover:text-primary">
                  {patient.phone}
                </a>
              </Row>
              {patient.email ? (
                <Row label="Email" icon={Mail}>
                  <a
                    href={`mailto:${patient.email}`}
                    className="hover:text-primary truncate"
                  >
                    {patient.email}
                  </a>
                </Row>
              ) : null}
              <Row label="Ville" icon={MapPin}>
                {patient.city}
              </Row>
            </dl>
          </section>

          <section className="rounded-2xl border border-border bg-card p-4">
            <h2 className="text-[11px] uppercase tracking-wider font-medium text-muted-foreground mb-3">
              Informations
            </h2>
            <dl className="space-y-2 text-sm">
              <Row label="Âge">
                <span className="tabular-nums">{patient.age} ans</span>
              </Row>
              <Row label="Sexe">{patient.sex === "F" ? "Femme" : "Homme"}</Row>
              <Row label="Condition">
                <Badge variant="soft">{patient.conditionLabelFr}</Badge>
              </Row>
              <Row label="Première visite">
                {fmtRelativeFr(patient.createdAt, TODAY)}
              </Row>
              {patient.lastVisitAt ? (
                <Row label="Dernière visite">
                  {fmtRelativeFr(patient.lastVisitAt, TODAY)}
                </Row>
              ) : null}
              {patient.nextRdvAt ? (
                <Row label="Prochain RDV">
                  <span className="text-primary font-medium">
                    {fmtNumericDateFr(patient.nextRdvAt)}
                  </span>
                </Row>
              ) : null}
            </dl>
          </section>

          {/* Documents */}
          <section className="rounded-2xl border border-border bg-card p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-[11px] uppercase tracking-wider font-medium text-muted-foreground">
                Documents
              </h2>
              <span className="text-[11px] text-muted-foreground">
                {patient.documents.length}
              </span>
            </div>
            {patient.documents.length === 0 ? (
              <p className="text-xs text-muted-foreground">Aucun document attaché.</p>
            ) : (
              <ul className="space-y-1.5">
                {patient.documents.map((doc) => (
                  <li
                    key={doc.id}
                    className="flex items-start gap-2 rounded-lg border border-border/60 p-2"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary-light text-primary shrink-0">
                      <FileText className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-foreground truncate">{doc.name}</p>
                      <p className="text-[10px] text-muted-foreground">
                        {DOC_LABELS[doc.type] ?? doc.type} · {fmtNumericDateFr(doc.date)} ·{" "}
                        {Math.round(doc.sizeKb)} Ko
                      </p>
                    </div>
                    <button
                      type="button"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground shrink-0"
                      aria-label={`Télécharger ${doc.name}`}
                    >
                      <Download className="h-3 w-3" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </aside>

        {/* Main */}
        <section className="space-y-4">
          {/* Notes */}
          <div className="rounded-2xl border border-border bg-card p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-base text-foreground">Notes</h2>
              <Button size="sm" variant="outline" onClick={handleSaveNotes}>
                {saved ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Enregistré
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    Enregistrer
                  </>
                )}
              </Button>
            </div>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={5}
              placeholder="Observations, antécédents, recommandations…"
              className="font-mono text-[13px]"
            />
          </div>

          {/* Upcoming */}
          {upcoming.length > 0 ? (
            <div className="rounded-2xl border border-border bg-card p-4">
              <h2 className="font-display text-base text-foreground mb-3">
                Prochains RDV
              </h2>
              <ul className="space-y-2">
                {upcoming.map((r) => (
                  <RdvRow key={r.id} rdv={r} />
                ))}
              </ul>
            </div>
          ) : null}

          {/* History */}
          <div className="rounded-2xl border border-border bg-card p-4">
            <h2 className="font-display text-base text-foreground mb-3 inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary" />
              Historique
            </h2>
            {past.length === 0 ? (
              <p className="text-sm text-muted-foreground">Aucune visite enregistrée.</p>
            ) : (
              <ol className="relative ml-3 border-l border-border pl-5 space-y-3">
                {past.map((r) => (
                  <li key={r.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -left-[26px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-card",
                        r.status === "done" && "bg-primary",
                        r.status === "cancelled" && "bg-rose-500",
                        r.status === "confirmed" && "bg-primary",
                        r.status === "pending" && "bg-amber-500",
                        r.status === "rescheduled" && "bg-sky-500"
                      )}
                    />
                    <div className="rounded-lg border border-border/60 p-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium text-foreground">
                          {fmtDateTimeFr(r.date)}
                        </p>
                        <RdvStatusBadge status={r.status} size="sm" />
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{r.serviceLabelFr}</p>
                      {r.notes ? (
                        <p className="mt-1.5 text-xs text-foreground/80 italic border-l-2 border-border pl-2">
                          {r.notes}
                        </p>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>

          {/* Edit (placeholder) */}
          <div className="rounded-2xl border border-dashed border-border bg-surface-alt p-4 text-center">
            <p className="text-xs text-muted-foreground">
              Mode démo — la modification de la fiche n'enregistre pas de données réelles.
            </p>
            <Button variant="ghost" size="sm" className="mt-2">
              <Pencil className="h-4 w-4" />
              Modifier la fiche
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}

function Row({
  label,
  icon: Icon,
  children,
}: {
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
        {Icon ? <Icon className="h-3 w-3" /> : null}
        {label}
      </dt>
      <dd className="text-sm text-foreground truncate min-w-0 text-right">{children}</dd>
    </div>
  );
}

function RdvRow({ rdv }: { rdv: Rdv }) {
  return (
    <li className="flex items-center justify-between gap-2 rounded-lg border border-border/60 p-2.5">
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{fmtDateTimeFr(rdv.date)}</p>
        <p className="text-xs text-muted-foreground truncate">{rdv.serviceLabelFr}</p>
      </div>
      <RdvStatusBadge status={rdv.status} size="sm" />
    </li>
  );
}
