import * as React from "react";
import { Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TARGET_KEYWORDS } from "@/lib/admin/seo-mock";

export function KeywordList() {
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <div className="flex items-center gap-2 mb-3">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary-light text-primary">
          <Target className="h-4 w-4" />
        </span>
        <div>
          <h2 className="font-display text-base text-foreground leading-tight">
            Mots-clés ciblés
          </h2>
          <p className="text-xs text-muted-foreground">
            Termes prioritaires pour le référencement local
          </p>
        </div>
      </div>

      <ul className="divide-y divide-border/60 -mx-1">
        {TARGET_KEYWORDS.map((k) => (
          <li
            key={k.keyword}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 px-1 py-2"
          >
            <span className="text-sm font-medium text-foreground">{k.keyword}</span>
            <Badge variant="outline" className="self-start sm:self-auto">
              {k.target}
            </Badge>
          </li>
        ))}
      </ul>
    </div>
  );
}
