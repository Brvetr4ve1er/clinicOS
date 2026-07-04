"use client";

import * as React from "react";
import { PostCard } from "./PostCard";
import { SearchInput } from "./SearchInput";
import { CategoryFilter, type CategoryValue } from "./CategoryFilter";
import type { PostCategory, PostMeta } from "@/lib/data/posts";

export interface BlogIndexClientProps {
  posts: PostMeta[];
  categories: PostCategory[];
  locale?: "fr" | "ar";
}

const EMPTY_COPY: Record<"fr" | "ar", { title: string; sub: string }> = {
  fr: {
    title: "Aucun article ne correspond à votre recherche.",
    sub: "Essayez avec d'autres mots-clés ou changez de catégorie.",
  },
  ar: {
    title: "لا يوجد مقال يطابق بحثكم.",
    sub: "جرّبوا بكلمات مفتاحية أخرى أو غيّروا التصنيف.",
  },
};

/**
 * Client-side controller for the /blog index. Holds search + category state,
 * filters the server-supplied posts array, and renders the grid.
 */
export function BlogIndexClient({
  posts,
  categories,
  locale = "fr",
}: BlogIndexClientProps) {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<CategoryValue>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = React.useMemo(() => {
    return posts.filter((p) => {
      if (category && p.category !== category) return false;
      if (normalizedQuery.length === 0) return true;
      const haystack = `${p.title} ${p.excerpt}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [posts, category, normalizedQuery]);

  const counts = React.useMemo(() => {
    const out: Partial<Record<"all" | PostCategory, number>> = { all: posts.length };
    for (const c of categories) {
      out[c] = posts.filter((p) => p.category === c).length;
    }
    return out;
  }, [posts, categories]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col items-center gap-5">
        <SearchInput value={query} onValueChange={setQuery} locale={locale} />
        <CategoryFilter
          value={category}
          onValueChange={setCategory}
          categories={categories}
          locale={locale}
          counts={counts}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
          <p className="font-display text-lg text-foreground">
            {EMPTY_COPY[locale].title}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            {EMPTY_COPY[locale].sub}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <PostCard key={post.slug} post={post} locale={locale} />
          ))}
        </div>
      )}
    </div>
  );
}
