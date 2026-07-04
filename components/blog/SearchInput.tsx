"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SearchInputProps {
  /** Controlled value handed up to the parent index page. */
  value: string;
  onValueChange: (next: string) => void;
  locale?: "fr" | "ar";
  className?: string;
  /** Debounce in ms before the parent gets called. Default 200. */
  debounceMs?: number;
}

const PLACEHOLDER: Record<"fr" | "ar", string> = {
  fr: "Rechercher un article…",
  ar: "البحث عن مقال…",
};

const CLEAR_LABEL: Record<"fr" | "ar", string> = {
  fr: "Effacer la recherche",
  ar: "مسح البحث",
};

/**
 * Debounced search input. Maintains its own local string state so typing
 * stays responsive, then pushes the value upward after `debounceMs`.
 */
export function SearchInput({
  value,
  onValueChange,
  locale = "fr",
  className,
  debounceMs = 200,
}: SearchInputProps) {
  const [local, setLocal] = React.useState(value);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sync down when parent resets (e.g., category change).
  React.useEffect(() => {
    setLocal(value);
  }, [value]);

  React.useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value;
    setLocal(next);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => onValueChange(next), debounceMs);
  };

  const handleClear = () => {
    setLocal("");
    if (timer.current) clearTimeout(timer.current);
    onValueChange("");
  };

  return (
    <div className={cn("relative w-full max-w-xl", className)}>
      <Search
        className="pointer-events-none absolute start-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <input
        type="search"
        role="searchbox"
        value={local}
        onChange={handleChange}
        placeholder={PLACEHOLDER[locale]}
        aria-label={PLACEHOLDER[locale]}
        className={cn(
          "h-12 w-full rounded-full border border-input bg-card ps-11 pe-10 text-sm",
          "placeholder:text-muted-foreground/60 shadow-sm",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          "transition-shadow"
        )}
      />
      {local.length > 0 && (
        <button
          type="button"
          onClick={handleClear}
          aria-label={CLEAR_LABEL[locale]}
          className="absolute end-3 top-1/2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <X className="size-3.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
