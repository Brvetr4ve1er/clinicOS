import * as React from "react";
import Link from "next/link";
import { Eye, Pencil } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { BlogDraft } from "@/lib/admin/types";
import { fmtNumericDateFr, fmtInt } from "@/lib/admin/format";

export interface BlogTableProps {
  drafts: BlogDraft[];
}

export function BlogTable({ drafts }: BlogTableProps) {
  if (drafts.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-card/50 p-8 text-center">
        <p className="text-sm font-medium text-foreground">Aucun article</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Créez votre premier article via « Nouvel article ».
        </p>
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
                Article
              </th>
              <th scope="col" className="px-4 py-2.5 text-left font-medium">
                Catégorie
              </th>
              <th scope="col" className="px-4 py-2.5 text-left font-medium">
                Statut
              </th>
              <th scope="col" className="px-4 py-2.5 text-left font-medium">
                Date
              </th>
              <th scope="col" className="px-4 py-2.5 text-right font-medium">
                Vues
              </th>
              <th scope="col" className="px-2 py-2.5 text-right font-medium">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {drafts.map((d) => (
              <tr key={d.id} className="hover:bg-muted/40 transition-colors">
                <td className="px-4 py-3 align-top">
                  <Link
                    href={`/admin/blog/${d.slug}`}
                    className="font-medium text-foreground hover:text-primary transition-colors"
                  >
                    {d.title}
                  </Link>
                  <p className="mt-0.5 text-[11px] text-muted-foreground line-clamp-1">
                    {d.excerpt}
                  </p>
                </td>
                <td className="px-4 py-3 align-top">
                  <Badge variant="outline">{d.category}</Badge>
                </td>
                <td className="px-4 py-3 align-top">
                  <Badge variant={d.status === "published" ? "success" : "warning"}>
                    {d.status === "published" ? "Publié" : "Brouillon"}
                  </Badge>
                </td>
                <td className="px-4 py-3 align-top text-muted-foreground whitespace-nowrap">
                  {fmtNumericDateFr(d.date)}
                </td>
                <td className="px-4 py-3 align-top text-right text-muted-foreground tabular-nums">
                  {fmtInt(d.views)}
                </td>
                <td className="px-2 py-3 text-right align-top">
                  <Link
                    href={`/admin/blog/${d.slug}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                    aria-label={`Modifier ${d.title}`}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <ul className="md:hidden divide-y divide-border">
        {drafts.map((d) => (
          <li key={d.id}>
            <Link
              href={`/admin/blog/${d.slug}`}
              className={cn("block px-4 py-3 hover:bg-muted/40 transition-colors")}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="font-medium text-foreground line-clamp-2">{d.title}</p>
                <Badge variant={d.status === "published" ? "success" : "warning"}>
                  {d.status === "published" ? "Publié" : "Brouillon"}
                </Badge>
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground line-clamp-2">{d.excerpt}</p>
              <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                <Badge variant="outline">{d.category}</Badge>
                <span className="inline-flex items-center gap-1">
                  <Eye className="h-3 w-3" />
                  {fmtInt(d.views)}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
