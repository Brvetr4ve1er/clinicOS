"use client";

import * as React from "react";
import { Pencil, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { SeoPage } from "@/lib/admin/types";

export interface SeoTableProps {
  pages: SeoPage[];
  onEdit?: (id: string) => void;
}

export function SeoTable({ pages, onEdit }: SeoTableProps) {
  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden">
      <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full divide-y divide-border text-sm">
          <thead className="bg-surface-alt text-[11px] uppercase tracking-wider text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-2.5 text-left font-medium">
                Page
              </th>
              <th scope="col" className="px-4 py-2.5 text-left font-medium">
                Titre · Description
              </th>
              <th scope="col" className="px-4 py-2.5 text-left font-medium">
                Statut
              </th>
              <th scope="col" className="px-2 py-2.5 text-right font-medium">
                <span className="sr-only">Modifier</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {pages.map((p) => (
              <tr
                key={p.id}
                onClick={() => onEdit?.(p.id)}
                className="cursor-pointer hover:bg-muted/40 transition-colors"
              >
                <td className="px-4 py-3 align-top">
                  <p className="font-medium text-foreground">{p.labelFr}</p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground inline-flex items-center gap-1">
                    <ExternalLink className="h-3 w-3" />
                    {p.path}
                  </p>
                </td>
                <td className="px-4 py-3 align-top max-w-md">
                  <p className="text-foreground/90 text-sm truncate" title={p.title}>
                    {p.title}
                  </p>
                  <p
                    className="mt-0.5 text-[11px] text-muted-foreground line-clamp-2"
                    title={p.description}
                  >
                    {p.description}
                  </p>
                  <p className="mt-1 text-[10px] text-muted-foreground tabular-nums">
                    Titre {p.title.length} car · Description {p.description.length} car
                  </p>
                </td>
                <td className="px-4 py-3 align-top">
                  <Badge variant={p.status === "ok" ? "success" : "warning"}>
                    {p.status === "ok" ? "OK" : "À améliorer"}
                  </Badge>
                </td>
                <td className="px-2 py-3 text-right align-top">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEdit?.(p.id);
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                    aria-label={`Modifier ${p.labelFr}`}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <ul className="md:hidden divide-y divide-border">
        {pages.map((p) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => onEdit?.(p.id)}
              className={cn(
                "w-full text-left px-4 py-3 hover:bg-muted/40 transition-colors"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="font-medium text-foreground truncate">{p.labelFr}</p>
                <Badge variant={p.status === "ok" ? "success" : "warning"}>
                  {p.status === "ok" ? "OK" : "À améliorer"}
                </Badge>
              </div>
              <p className="text-[11px] text-muted-foreground truncate">{p.path}</p>
              <p className="mt-1 text-sm text-foreground/90 line-clamp-2">{p.title}</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground line-clamp-2">
                {p.description}
              </p>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
