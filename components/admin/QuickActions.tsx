import * as React from "react";
import Link from "next/link";
import { CalendarPlus, UserPlus, FilePlus2, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const ACTIONS = [
  {
    label: "Nouveau RDV",
    description: "Planifier une consultation",
    href: "/admin/rdv?new=1",
    icon: CalendarPlus,
    tone: "primary",
  },
  {
    label: "Nouveau patient",
    description: "Créer une fiche patient",
    href: "/admin/patients?new=1",
    icon: UserPlus,
    tone: "sky",
  },
  {
    label: "Nouvel article",
    description: "Rédiger un brouillon",
    href: "/admin/blog/new",
    icon: FilePlus2,
    tone: "violet",
  },
] as const;

const TONE: Record<(typeof ACTIONS)[number]["tone"], string> = {
  primary: "bg-primary-light text-primary",
  sky: "bg-sky-50 text-sky-700",
  violet: "bg-violet-50 text-violet-700",
};

export function QuickActions({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-3 sm:grid-cols-3", className)}>
      {ACTIONS.map((a) => {
        const Icon = a.icon;
        return (
          <Link
            key={a.href}
            href={a.href}
            className="card-soft card-soft-hover group relative flex items-center gap-3 p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span
              className={cn(
                "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
                TONE[a.tone]
              )}
            >
              <Icon className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium text-foreground">{a.label}</span>
              <span className="block text-[11px] text-muted-foreground truncate">
                {a.description}
              </span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
          </Link>
        );
      })}
    </div>
  );
}
