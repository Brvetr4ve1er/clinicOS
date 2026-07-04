"use client";

import * as React from "react";
import Link from "next/link";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Menu, Search, Bell, ChevronDown, LogOut, ExternalLink, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { DOCTOR } from "@/lib/constants";

export interface TopbarProps {
  onOpenMobileSidebar: () => void;
}

export function Topbar({ onOpenMobileSidebar }: TopbarProps) {
  const [query, setQuery] = React.useState("");

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border/60 bg-card/90 backdrop-blur-md px-3 md:px-6">
      {/* Mobile menu */}
      <button
        type="button"
        onClick={onOpenMobileSidebar}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors md:hidden"
        aria-label="Ouvrir le menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Search */}
      <div className="relative flex-1 max-w-md">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher patient, RDV…"
          className="h-9 w-full rounded-xl border border-border/60 bg-background/60 pl-9 pr-3 text-sm placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary/30 transition-colors"
          aria-label="Rechercher"
        />
      </div>

      <div className="flex items-center gap-1.5 ms-auto">
        {/* Notifications */}
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button
              type="button"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary ring-2 ring-card" />
            </button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content
              align="end"
              sideOffset={8}
              className={cn(
                "z-50 w-72 rounded-2xl border border-border/60 bg-card p-2 shadow-soft-lg",
                "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
              )}
            >
              <div className="flex items-center justify-between px-2 py-1.5 text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
                <span>Notifications</span>
                <span className="rounded-full bg-primary-light px-2 py-0.5 text-[10px] text-primary normal-case tracking-normal">
                  3 nouvelles
                </span>
              </div>
              <NotificationItem
                title="3 RDV en attente de confirmation"
                meta="Aujourd'hui"
                href="/admin/rdv?status=pending"
              />
              <NotificationItem
                title="Nouveau message via WhatsApp"
                meta="Il y a 1 h"
                href="/admin/rdv"
              />
              <NotificationItem
                title="Article publié — Diabète type 2"
                meta="Il y a 3 j"
                href="/admin/blog"
              />
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>

        {/* Avatar dropdown */}
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full p-0.5 pr-2 hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Compte"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-xs font-semibold text-primary-foreground">
                BC
              </span>
              <span className="hidden text-xs font-medium leading-tight md:flex flex-col items-start">
                <span className="text-foreground">{DOCTOR.fullName}</span>
                <span className="text-[10px] text-muted-foreground">Administrateur</span>
              </span>
              <ChevronDown className="hidden h-3.5 w-3.5 text-muted-foreground md:block" />
            </button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content
              align="end"
              sideOffset={8}
              className={cn(
                "z-50 w-56 rounded-2xl border border-border/60 bg-card p-1.5 shadow-soft-lg",
                "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
              )}
            >
              <div className="px-2 py-1.5">
                <p className="text-xs font-medium text-foreground">{DOCTOR.fullName}</p>
                <p className="text-[11px] text-muted-foreground truncate">
                  cherfia.brahim@gmail.com
                </p>
              </div>
              <DropdownMenu.Separator className="my-1 h-px bg-border/60" />
              <MenuLink href="/admin/patients" icon={<User className="h-3.5 w-3.5" />}>
                Mon compte
              </MenuLink>
              <MenuLink href="/" icon={<ExternalLink className="h-3.5 w-3.5" />}>
                Voir le site
              </MenuLink>
              <DropdownMenu.Separator className="my-1 h-px bg-border/60" />
              <MenuLink href="/admin" icon={<LogOut className="h-3.5 w-3.5" />} muted>
                Déconnexion
              </MenuLink>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </div>
    </header>
  );
}

function NotificationItem({ title, meta, href }: { title: string; meta: string; href: string }) {
  return (
    <DropdownMenu.Item asChild>
      <Link
        href={href}
        className="block rounded-xl px-2.5 py-2 text-sm hover:bg-secondary focus:bg-secondary focus:outline-none transition-colors"
      >
        <p className="font-medium text-foreground leading-tight">{title}</p>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{meta}</p>
      </Link>
    </DropdownMenu.Item>
  );
}

function MenuLink({
  href,
  icon,
  children,
  muted,
}: {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  muted?: boolean;
}) {
  return (
    <DropdownMenu.Item asChild>
      <Link
        href={href}
        className={cn(
          "flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-medium transition-colors",
          muted ? "text-muted-foreground" : "text-foreground",
          "hover:bg-secondary focus:bg-secondary focus:outline-none"
        )}
      >
        {icon}
        {children}
      </Link>
    </DropdownMenu.Item>
  );
}
