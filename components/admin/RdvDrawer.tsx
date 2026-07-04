"use client";

import * as React from "react";
import Link from "next/link";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
} from "./Drawer";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { RdvStatusBadge } from "./RdvStatusBadge";
import type { Rdv, RdvStatus } from "@/lib/admin/types";
import { CalendarCheck, CalendarX, RotateCcw, Check, Phone, MapPin, Video, Clock, User, FileText } from "lucide-react";
import { fmtLongDateFr, fmtTime } from "@/lib/admin/format";
import { TODAY } from "@/lib/admin/mock";
import { CONTACT } from "@/lib/constants";

export interface RdvDrawerProps {
  rdv: Rdv | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Mock status change handler — caller updates local state. */
  onStatusChange?: (id: string, next: RdvStatus) => void;
}

export function RdvDrawer({ rdv, open, onOpenChange, onStatusChange }: RdvDrawerProps) {
  if (!rdv) return null;

  const handleChange = (next: RdvStatus) => {
    onStatusChange?.(rdv.id, next);
  };

  const isPast = new Date(rdv.date) < TODAY;

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent size="md">
        <DrawerHeader>
          <div className="flex items-center gap-2">
            <RdvStatusBadge status={rdv.status} />
            <span className="text-xs text-muted-foreground tabular-nums">#{rdv.id}</span>
          </div>
          <DrawerTitle>{rdv.patientName}</DrawerTitle>
          <DrawerDescription>{rdv.serviceLabelFr}</DrawerDescription>
        </DrawerHeader>

        <DrawerBody>
          {/* Schedule */}
          <div className="rounded-2xl border border-border/60 bg-surface-alt/60 p-4">
            <p className="text-[11px] uppercase tracking-[0.18em] font-medium text-muted-foreground">
              Rendez-vous
            </p>
            <p className="mt-1 font-display text-lg leading-tight font-medium tracking-tight text-foreground">
              {fmtLongDateFr(rdv.date)}
            </p>
            <p className="mt-1 text-sm text-muted-foreground inline-flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Clock className="h-3.5 w-3.5" /> {fmtTime(rdv.date)} · durée {rdv.durationMin} min
              </span>
              <span aria-hidden="true" className="opacity-40">·</span>
              {rdv.type === "teleconsultation" ? (
                <span className="inline-flex items-center gap-1">
                  <Video className="h-3.5 w-3.5" /> Téléconsultation
                </span>
              ) : (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" /> Au cabinet
                </span>
              )}
            </p>
          </div>

          {/* Patient */}
          <div className="mt-4">
            <p className="text-[11px] uppercase tracking-[0.18em] font-medium text-muted-foreground mb-2">
              Patient
            </p>
            <div className="space-y-2">
              <Link
                href={`/admin/patients/${rdv.patientId}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-accent transition-colors"
              >
                <User className="h-4 w-4" />
                Voir la fiche patient →
              </Link>
              <p className="text-sm text-muted-foreground inline-flex items-center gap-2">
                <Phone className="h-3.5 w-3.5" />
                <a
                  href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                  className="hover:text-foreground tabular-nums"
                >
                  {CONTACT.phone}
                </a>
              </p>
            </div>
          </div>

          {/* Notes */}
          {rdv.notes ? (
            <div className="mt-4">
              <p className="text-[11px] uppercase tracking-[0.18em] font-medium text-muted-foreground mb-2">
                Notes
              </p>
              <p className="rounded-2xl border border-border/60 bg-card p-3 text-sm text-foreground/85 leading-relaxed inline-flex items-start gap-2">
                <FileText className="h-3.5 w-3.5 mt-0.5 text-muted-foreground shrink-0" />
                {rdv.notes}
              </p>
            </div>
          ) : null}

          <Separator className="my-5" />

          {/* Status flow */}
          <p className="text-[11px] uppercase tracking-[0.18em] font-medium text-muted-foreground mb-2">
            Actions
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={rdv.status === "confirmed" || isPast}
              onClick={() => handleChange("confirmed")}
            >
              <CalendarCheck className="h-4 w-4" />
              Confirmer
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={rdv.status === "rescheduled"}
              onClick={() => handleChange("rescheduled")}
            >
              <RotateCcw className="h-4 w-4" />
              Reporter
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={rdv.status === "done"}
              onClick={() => handleChange("done")}
            >
              <Check className="h-4 w-4" />
              Terminer
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={rdv.status === "cancelled"}
              onClick={() => handleChange("cancelled")}
              className="text-rose-700 hover:bg-rose-50 hover:border-rose-200"
            >
              <CalendarX className="h-4 w-4" />
              Annuler
            </Button>
          </div>
        </DrawerBody>

        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="ghost" size="sm">
              Fermer
            </Button>
          </DrawerClose>
          <Button asChild size="sm">
            <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>
              <Phone className="h-4 w-4" />
              Appeler patient
            </a>
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
