"use client";

import * as React from "react";
import { CheckCircle2, AlertTriangle } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { SeoTable } from "@/components/admin/SeoTable";
import { SeoEditDrawer } from "@/components/admin/SeoEditDrawer";
import { KeywordList } from "@/components/admin/KeywordList";
import { MOCK_SEO_PAGES, SEO_LIMITS } from "@/lib/admin/seo-mock";
import type { SeoPage } from "@/lib/admin/types";

function scoreStatus(title: string, description: string): SeoPage["status"] {
  const tOk =
    title.length >= SEO_LIMITS.titleMin && title.length <= SEO_LIMITS.titleMax;
  const dOk =
    description.length >= SEO_LIMITS.descMin && description.length <= SEO_LIMITS.descMax;
  return tOk && dOk ? "ok" : "improve";
}

export default function SeoPage() {
  const [pages, setPages] = React.useState<SeoPage[]>(MOCK_SEO_PAGES);
  const [openId, setOpenId] = React.useState<string | null>(null);

  const okCount = pages.filter((p) => p.status === "ok").length;
  const improveCount = pages.length - okCount;

  const handleSave = (id: string, title: string, description: string) => {
    setPages((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, title, description, status: scoreStatus(title, description) }
          : p
      )
    );
  };

  const editing = pages.find((p) => p.id === openId) ?? null;

  return (
    <div className="px-4 md:px-6 lg:px-8 pb-12">
      <PageHeader
        eyebrow="Référencement"
        title="SEO"
        description="Titres, méta-descriptions et mots-clés ciblés pour chaque page indexable."
      />

      <div className="mt-6 grid gap-3 sm:grid-cols-3 mb-6">
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
            Pages indexées
          </p>
          <p className="mt-1 font-display text-2xl text-foreground">{pages.length}</p>
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
          <p className="text-xs uppercase tracking-wide text-emerald-800 inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5" />
            OK
          </p>
          <p className="mt-1 font-display text-2xl text-emerald-900">{okCount}</p>
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
          <p className="text-xs uppercase tracking-wide text-amber-800 inline-flex items-center gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5" />
            À améliorer
          </p>
          <p className="mt-1 font-display text-2xl text-amber-900">{improveCount}</p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <SeoTable pages={pages} onEdit={(id) => setOpenId(id)} />
        <KeywordList />
      </div>

      <SeoEditDrawer
        page={editing}
        open={!!openId}
        onOpenChange={(o) => !o && setOpenId(null)}
        onSave={handleSave}
      />
    </div>
  );
}
