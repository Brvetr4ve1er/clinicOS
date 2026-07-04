"use client";

import * as React from "react";
import { ChevronDown, List } from "lucide-react";
import { cn, slugify } from "@/lib/utils";

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface TableOfContentsProps {
  /** Raw MDX source — H2/H3 will be extracted from markdown headings. */
  source: string;
  locale?: "fr" | "ar";
  className?: string;
}

const COPY: Record<"fr" | "ar", { title: string; expand: string }> = {
  fr: { title: "Sommaire", expand: "Afficher le sommaire" },
  ar: { title: "المحتوى", expand: "إظهار المحتوى" },
};

export function TableOfContents({
  source,
  locale = "fr",
  className,
}: TableOfContentsProps) {
  const items = React.useMemo(() => extractHeadings(source), [source]);
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  // Track which heading is in view for active-link styling.
  React.useEffect(() => {
    if (items.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0% -70% 0%", threshold: 0 }
    );
    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav
      aria-label={COPY[locale].title}
      className={cn("text-sm", className)}
    >
      {/* Mobile collapsible header */}
      <button
        type="button"
        onClick={() => setMobileOpen((v) => !v)}
        className="flex w-full items-center justify-between rounded-xl border border-border bg-card px-4 py-3 font-semibold text-foreground transition-colors hover:bg-secondary lg:hidden"
        aria-expanded={mobileOpen}
      >
        <span className="inline-flex items-center gap-2">
          <List className="size-4" aria-hidden="true" />
          {COPY[locale].title}
        </span>
        <ChevronDown
          className={cn(
            "size-4 transition-transform",
            mobileOpen && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      {/* Desktop heading */}
      <div className="hidden lg:block">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {COPY[locale].title}
        </h2>
      </div>

      <ul
        className={cn(
          "mt-3 space-y-2 lg:mt-0",
          !mobileOpen && "hidden lg:block"
        )}
      >
        {items.map((item) => (
          <li key={item.id} className={item.level === 3 ? "ps-4" : ""}>
            <a
              href={`#${item.id}`}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "block border-s-2 py-1.5 ps-3 leading-snug transition-colors",
                activeId === item.id
                  ? "border-primary font-medium text-primary"
                  : "border-transparent text-muted-foreground hover:border-border hover:text-foreground"
              )}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * Parse raw MDX/Markdown and return the H2/H3 headings as TOC items.
 * Code fences are excluded so `## inside code` doesn't pollute the list.
 */
function extractHeadings(source: string): TocItem[] {
  const lines = source.split(/\r?\n/);
  const items: TocItem[] = [];
  let inFence = false;

  for (const line of lines) {
    if (/^```/.test(line.trim())) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const m = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (!m) continue;
    const level = m[1].length === 2 ? 2 : 3;
    const text = m[2].replace(/[*_`]+/g, "").trim();
    if (!text) continue;
    items.push({ id: slugify(text), text, level });
  }

  return items;
}
