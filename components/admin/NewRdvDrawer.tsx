"use client";

import * as React from "react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SERVICES_NAV } from "@/lib/constants";
import { CheckCircle2 } from "lucide-react";

export interface NewRdvDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function NewRdvDrawer({ open, onOpenChange }: NewRdvDrawerProps) {
  const [submitted, setSubmitted] = React.useState(false);

  React.useEffect(() => {
    if (!open) setSubmitted(false);
  }, [open]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent size="md">
        <DrawerHeader>
          <DrawerTitle>Nouveau rendez-vous</DrawerTitle>
          <DrawerDescription>
            Planifier une consultation. En mode démo, aucun RDV n'est enregistré.
          </DrawerDescription>
        </DrawerHeader>

        {submitted ? (
          <DrawerBody>
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <span className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-light text-primary">
                <CheckCircle2 className="h-7 w-7" />
              </span>
              <p className="font-display text-lg font-medium tracking-tight text-foreground">RDV créé (démo)</p>
              <p className="mt-1.5 text-sm text-muted-foreground max-w-xs">
                Aucune donnée n'a été enregistrée. Fermez la fenêtre pour revenir à l'agenda.
              </p>
            </div>
          </DrawerBody>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-1 flex-col">
            <DrawerBody>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="rdv-patient">Patient</Label>
                  <Input
                    id="rdv-patient"
                    name="patient"
                    placeholder="Nom du patient"
                    className="mt-1.5"
                  />
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Tapez un nom pour créer la fiche, ou choisissez un patient existant.
                  </p>
                </div>

                <div>
                  <Label htmlFor="rdv-phone">Téléphone</Label>
                  <Input
                    id="rdv-phone"
                    name="phone"
                    type="tel"
                    placeholder="+213 ..."
                    className="mt-1.5"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="rdv-date">Date</Label>
                    <Input id="rdv-date" name="date" type="date" className="mt-1.5" />
                  </div>
                  <div>
                    <Label htmlFor="rdv-time">Heure</Label>
                    <Input id="rdv-time" name="time" type="time" className="mt-1.5" />
                  </div>
                </div>

                <div>
                  <Label htmlFor="rdv-service">Service</Label>
                  <select
                    id="rdv-service"
                    name="service"
                    defaultValue=""
                    className="mt-1.5 flex h-11 w-full rounded-xl border border-border/60 bg-card px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary/30 transition-colors"
                  >
                    <option value="" disabled>
                      Choisir un service
                    </option>
                    {SERVICES_NAV.map((s) => (
                      <option key={s.slug} value={s.slug}>
                        {s.titleFr}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="rdv-type">Type</Label>
                  <select
                    id="rdv-type"
                    name="type"
                    defaultValue="cabinet"
                    className="mt-1.5 flex h-11 w-full rounded-xl border border-border/60 bg-card px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary/30 transition-colors"
                  >
                    <option value="cabinet">Au cabinet</option>
                    <option value="teleconsultation">Téléconsultation</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="rdv-notes">Notes</Label>
                  <Textarea
                    id="rdv-notes"
                    name="notes"
                    placeholder="Premier RDV, prévoir bilans, etc."
                    rows={3}
                    className="mt-1.5"
                  />
                </div>
              </div>
            </DrawerBody>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button variant="ghost" size="sm" type="button">
                  Annuler
                </Button>
              </DrawerClose>
              <Button size="sm" type="submit">
                Créer le RDV
              </Button>
            </DrawerFooter>
          </form>
        )}
      </DrawerContent>
    </Drawer>
  );
}
