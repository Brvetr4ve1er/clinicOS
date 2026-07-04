"use client";

import * as React from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/admin/PageHeader";
import { BlogTable } from "@/components/admin/BlogTable";
import { MOCK_BLOG_DRAFTS, BLOG_CATEGORIES } from "@/lib/admin/blog-mock";
import type { BlogCategory, BlogStatus } from "@/lib/admin/types";

type Filter = "all" | BlogStatus | BlogCategory;

export default function AdminBlogPage() {
  const [filter, setFilter] = React.useState<Filter>("all");
  const [query, setQuery] = React.useState("");

  const filtered = MOCK_BLOG_DRAFTS.filter((d) => {
    const q = query.trim().toLowerCase();
    if (q && !d.title.toLowerCase().includes(q) && !d.excerpt.toLowerCase().includes(q)) {
      return false;
    }
    if (filter === "all") return true;
    if (filter === "draft" || filter === "published") return d.status === filter;
    return d.category === filter;
  });

  const published = MOCK_BLOG_DRAFTS.filter((d) => d.status === "published").length;
  const drafts = MOCK_BLOG_DRAFTS.length - published;

  return (
    <div className="px-4 md:px-6 lg:px-8 pb-12">
      <PageHeader
        eyebrow="Éducation santé"
        title="Articles"
        description={`${published} publié${published > 1 ? "s" : ""} · ${drafts} brouillon${drafts > 1 ? "s" : ""}`}
        actions={
          <Button asChild size="sm">
            <Link href="/admin/blog/new">
              <Plus className="h-4 w-4" />
              Nouvel article
            </Link>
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
            placeholder="Rechercher par titre ou résumé…"
            className="h-10 w-full rounded-lg border border-input bg-card pl-9 pr-3 text-sm placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Rechercher"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { key: "all", label: "Tous" },
              { key: "published", label: "Publiés" },
              { key: "draft", label: "Brouillons" },
              ...BLOG_CATEGORIES.map((c) => ({ key: c as Filter, label: c })),
            ] as Array<{ key: Filter; label: string }>
          ).map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                filter === f.key
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
              aria-pressed={filter === f.key}
            >
              {f.label}
            </button>
          ))}
        </div>

        <BlogTable drafts={filtered} />
      </div>
    </div>
  );
}
