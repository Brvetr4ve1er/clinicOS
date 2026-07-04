"use client";

import * as React from "react";
import { ExternalLink } from "lucide-react";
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
import { Badge } from "@/components/ui/badge";
import type { SeoPage } from "@/lib/admin/types";
import { SEO_LIMITS } from "@/lib/admin/seo-mock";
import { cn } from "@/lib/utils";

export interface SeoEditDrawerProps {
  page: SeoPage | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave?: (id: string, title: string, description: string) => void;
}

function CharCounter({
  value,
  min,
  max,
}: {
  value: string;
  min: number;
  max: number;
}) {
  const len = value.length;
  const status: "low" | "ok" | "high" =
    len < min ? "low" : len > max ? "high" : "ok";
  return (
    <div className="flex items-center justify-between gap-2 mt-1.5">
      <p
        className={cn(
          "text-[11px] tabular-nums",
          status === "ok" && "text-emerald-700",
          status === "low" && "text-amber-700",
          status === "high" && "text-rose-700"
        )}
      >
        {len} / {max} caractères ·{" "}
        {status === "ok"
          ? "Longueur idéale"
          : status === "low"
          ? `Trop court (min ${min})`
          : `Trop long (max ${max})`}
      </p>
      <div className="h-1.5 w-24 rounded-full bg-muted overflow-hidden">
        <div
          className={cn(
            "h-full transition-all",
            status === "ok" && "bg-emerald-500",
            status === "low" && "bg-amber-500",
            status === "high" && "bg-rose-500"
          )}
          style={{ width: `${Math.min(100, (len / max) * 100)}%` }}
        />
      </div>
    </div>
  );
}

export function SeoEditDrawer({ page, open, onOpenChange, onSave }: SeoEditDrawerProps) {
  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");

  React.useEffect(() => {
    if (page) {
      setTitle(page.title);
      setDescription(page.description);
    }
  }, [page]);

  if (!page) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave?.(page.id, title, description);
    onOpenChange(false);
  };

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent size="lg">
        <DrawerHeader>
          <div className="flex items-center gap-2">
            <Badge variant={page.status === "ok" ? "success" : "warning"}>
              {page.status === "ok" ? "OK" : "À améliorer"}
            </Badge>
            <span className="text-xs text-muted-foreground inline-flex items-center gap-1">
              <ExternalLink className="h-3 w-3" />
              {page.path}
            </span>
          </div>
          <DrawerTitle>Métadonnées — {page.labelFr}</DrawerTitle>
          <DrawerDescription>
            Optimiser le titre et la description pour un meilleur référencement.
          </DrawerDescription>
        </DrawerHeader>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col">
          <DrawerBody>
            <div className="space-y-5">
              <div>
                <Label htmlFor="seo-title">Title (balise &lt;title&gt;)</Label>
                <Input
                  id="seo-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1.5"
                />
                <CharCounter
                  value={title}
                  min={SEO_LIMITS.titleMin}
                  max={SEO_LIMITS.titleMax}
                />
              </div>

              <div>
                <Label htmlFor="seo-desc">Meta description</Label>
                <Textarea
                  id="seo-desc"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="mt-1.5"
                />
                <CharCounter
                  value={description}
                  min={SEO_LIMITS.descMin}
                  max={SEO_LIMITS.descMax}
                />
              </div>

              {page.keywords && page.keywords.length > 0 ? (
                <div>
                  <p className="text-[11px] uppercase tracking-wider font-medium text-muted-foreground mb-2">
                    Mots-clés ciblés
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {page.keywords.map((k) => (
                      <Badge key={k} variant="soft">
                        {k}
                      </Badge>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* SERP preview */}
              <div>
                <p className="text-[11px] uppercase tracking-wider font-medium text-muted-foreground mb-2">
                  Aperçu Google
                </p>
                <div className="rounded-xl border border-border bg-card p-4">
                  <p className="text-[11px] text-emerald-700 truncate">
                    drcherfia.dz{page.path === "/" ? "" : page.path}
                  </p>
                  <p className="mt-1 text-base text-[#1a0dab] hover:underline cursor-pointer truncate">
                    {title || page.title}
                  </p>
                  <p className="mt-0.5 text-xs text-foreground/70 leading-relaxed line-clamp-3">
                    {description || page.description}
                  </p>
                </div>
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
              Enregistrer
            </Button>
          </DrawerFooter>
        </form>
      </DrawerContent>
    </Drawer>
  );
}
