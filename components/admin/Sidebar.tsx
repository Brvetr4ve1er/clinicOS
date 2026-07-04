"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Calendar,
  CalendarCheck,
  Users,
  BarChart3,
  Globe,
  FileText,
  ChevronLeft,
  X,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/brand/LogoMark";

export interface SidebarProps {
  /** Whether the rail is collapsed to icon-only width. */
  collapsed: boolean;
  /** Mobile drawer open state. */
  mobileOpen: boolean;
  /** Toggle the collapsed state on desktop/tablet. */
  onToggleCollapsed: () => void;
  /** Close the mobile drawer. */
  onCloseMobile: () => void;
}

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  /** Match a route family — exact match for "/admin", startsWith for others. */
  match: "exact" | "prefix";
}

const NAV_ITEMS: NavItem[] = [
  { label: "Tableau de bord", href: "/admin", icon: LayoutDashboard, match: "exact" },
  { label: "Agenda", href: "/admin/agenda", icon: Calendar, match: "prefix" },
  { label: "Rendez-vous", href: "/admin/rdv", icon: CalendarCheck, match: "prefix" },
  { label: "Patients", href: "/admin/patients", icon: Users, match: "prefix" },
  { label: "Statistiques", href: "/admin/stats", icon: BarChart3, match: "prefix" },
  { label: "SEO", href: "/admin/seo", icon: Globe, match: "prefix" },
  { label: "Articles", href: "/admin/blog", icon: FileText, match: "prefix" },
];

function isActive(pathname: string, item: NavItem): boolean {
  if (item.match === "exact") return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export function Sidebar({ collapsed, mobileOpen, onToggleCollapsed, onCloseMobile }: SidebarProps) {
  const pathname = usePathname() ?? "/admin";

  return (
    <>
      {/* Mobile backdrop */}
      <div
        aria-hidden="true"
        onClick={onCloseMobile}
        className={cn(
          "fixed inset-0 z-40 bg-foreground/40 backdrop-blur-sm md:hidden transition-opacity",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      />

      <aside
        aria-label="Navigation principale"
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-border/60 bg-card transition-[width,transform] duration-200",
          // Width on desktop/tablet
          collapsed ? "md:w-16" : "md:w-60",
          // Mobile: slide-in drawer w-72
          "w-72 -translate-x-full md:translate-x-0",
          mobileOpen && "translate-x-0 shadow-soft-lg"
        )}
      >
        {/* Brand */}
        <div
          className={cn(
            "flex items-center gap-2.5 border-b border-border/60 px-5",
            collapsed ? "md:justify-center md:px-2" : "",
            "h-14 shrink-0"
          )}
        >
          <Link
            href="/admin"
            className="flex items-center gap-2.5 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl"
            aria-label="Tableau de bord Omni-Diabétologie"
          >
            <LogoMark className="h-9 w-9 shrink-0" />
            <span
              className={cn(
                "flex flex-col leading-tight min-w-0 transition-opacity",
                collapsed ? "md:hidden" : ""
              )}
            >
              <span className="font-display text-base font-bold tracking-tight truncate text-foreground">
                Omni<span className="text-accent">·</span>Diabétologie
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Espace cabinet
              </span>
            </span>
          </Link>

          {/* Mobile close */}
          <button
            type="button"
            onClick={onCloseMobile}
            className="ms-auto inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors md:hidden"
            aria-label="Fermer le menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto p-3">
          <ul className="flex flex-col gap-0.5">
            {NAV_ITEMS.map((item) => {
              const active = isActive(pathname, item);
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onCloseMobile}
                    className={cn(
                      "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                      active
                        ? "bg-primary-light text-primary font-medium"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                      collapsed && "md:justify-center md:px-0"
                    )}
                    aria-current={active ? "page" : undefined}
                    title={collapsed ? item.label : undefined}
                  >
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-primary"
                      />
                    )}
                    <Icon className={cn("h-4 w-4 shrink-0", active ? "text-primary" : "")} />
                    <span className={cn("flex-1 truncate", collapsed ? "md:hidden" : "")}>
                      {item.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Public site link */}
        <div className="border-t border-border/60 p-3">
          <Link
            href="/"
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2 text-xs text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors",
              collapsed && "md:justify-center md:px-0"
            )}
            title={collapsed ? "Voir le site" : undefined}
          >
            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            <span className={cn("truncate", collapsed ? "md:hidden" : "")}>Voir le site</span>
          </Link>
        </div>

        {/* Collapse toggle — desktop/tablet only */}
        <div className="hidden border-t border-border/60 p-2 md:block">
          <button
            type="button"
            onClick={onToggleCollapsed}
            className={cn(
              "flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors",
              collapsed && "justify-center px-0"
            )}
            aria-label={collapsed ? "Étendre la barre latérale" : "Réduire la barre latérale"}
          >
            <ChevronLeft
              className={cn("h-4 w-4 shrink-0 transition-transform", collapsed && "rotate-180")}
            />
            <span className={cn("text-xs", collapsed ? "hidden" : "")}>Réduire</span>
          </button>
        </div>
      </aside>
    </>
  );
}
