"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import type { PostCategory } from "@/lib/data/posts";

/** `null` represents the "All" pseudo-category. */
export type CategoryValue = PostCategory | null;

export interface CategoryFilterProps {
  value: CategoryValue;
  onValueChange: (next: CategoryValue) => void;
  categories: PostCategory[];
  locale?: "fr" | "ar";
  className?: string;
  /** Optional counts shown next to each chip. */
  counts?: Partial<Record<"all" | PostCategory, number>>;
}

const ALL_LABEL: Record<"fr" | "ar", string> = {
  fr: "Tous",
  ar: "الكل",
};

/** Display labels for AR — FR uses the raw category name (already French). */
const AR_CATEGORY_LABELS: Record<PostCategory, string> = {
  Diabète: "السكري",
  Nutrition: "التغذية",
  Thyroïde: "الغدة الدرقية",
  Prévention: "الوقاية",
};

export function CategoryFilter({
  value,
  onValueChange,
  categories,
  locale = "fr",
  className,
  counts,
}: CategoryFilterProps) {
  const renderLabel = (c: PostCategory) =>
    locale === "ar" ? AR_CATEGORY_LABELS[c] : c;

  return (
    <div
      role="tablist"
      aria-label={locale === "ar" ? "تصنيفات" : "Catégories"}
      className={cn(
        "flex flex-wrap items-center gap-2",
        className
      )}
    >
      <FilterChip
        active={value === null}
        onClick={() => onValueChange(null)}
        count={counts?.all}
      >
        {ALL_LABEL[locale]}
      </FilterChip>

      {categories.map((c) => (
        <FilterChip
          key={c}
          active={value === c}
          onClick={() => onValueChange(c)}
          count={counts?.[c]}
        >
          {renderLabel(c)}
        </FilterChip>
      ))}
    </div>
  );
}

interface FilterChipProps {
  active: boolean;
  onClick: () => void;
  count?: number;
  children: React.ReactNode;
}

function FilterChip({ active, onClick, count, children }: FilterChipProps) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-foreground hover:border-primary/30 hover:bg-secondary"
      )}
    >
      <span>{children}</span>
      {typeof count === "number" && (
        <span
          className={cn(
            "rounded-full px-1.5 text-xs",
            active ? "bg-white/20" : "bg-muted text-muted-foreground"
          )}
        >
          {count}
        </span>
      )}
    </button>
  );
}
