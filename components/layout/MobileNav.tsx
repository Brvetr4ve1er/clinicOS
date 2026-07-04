"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS, CONTACT } from "@/lib/constants";
import { buildReservationWhatsApp } from "@/lib/utils/whatsapp";
import { Events } from "@/lib/utils/analytics";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { WhatsAppIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export interface MobileNavProps {
  locale?: "fr" | "ar";
}

/** Drawer slide-over for mobile/tablet navigation. */
export function MobileNav({ locale = "fr" }: MobileNavProps) {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = React.useState(false);

  // Close on route change
  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const prefix = locale === "ar" ? "/ar" : "";
  const t = (fr: string, ar: string) => (locale === "ar" ? ar : fr);

  const reservationHref = buildReservationWhatsApp({ firstName: "", locale });

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-full",
            "text-foreground hover:bg-foreground/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
          )}
          aria-label={t("Ouvrir le menu", "فتح القائمة")}
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content
          className={cn(
            "fixed inset-y-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col",
            "right-4 rtl:right-auto rtl:left-4",
            "card-soft shadow-soft-lg outline-none overflow-hidden",
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right",
            "rtl:data-[state=closed]:slide-out-to-left rtl:data-[state=open]:slide-in-from-left"
          )}
        >
          <Dialog.Title className="sr-only">
            {t("Menu de navigation", "قائمة التنقل")}
          </Dialog.Title>
          <Dialog.Description className="sr-only">
            {t(
              "Navigation principale du site",
              "التنقل الرئيسي في الموقع"
            )}
          </Dialog.Description>

          <div className="flex items-center justify-between border-b border-border/60 p-4">
            <Link
              href={`${prefix}/`}
              className="font-display text-lg font-semibold leading-none text-foreground"
              onClick={() => setOpen(false)}
            >
              Omni-Diabétologie
              <span className="text-primary">.</span>
            </Link>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label={t("Fermer le menu", "إغلاق القائمة")}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground hover:bg-foreground/[0.04]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => {
                const href = `${prefix}${link.href}`;
                const linkHref: string = link.href;
                const active =
                  pathname === href ||
                  (linkHref !== "/" && pathname.startsWith(href));
                return (
                  <li key={link.key}>
                    <Link
                      href={href}
                      className={cn(
                        "block rounded-2xl px-4 py-3 text-base font-medium transition-colors",
                        active
                          ? "bg-primary-light text-primary"
                          : "text-foreground hover:bg-foreground/[0.04]"
                      )}
                    >
                      {locale === "ar" ? link.labelAr : link.labelFr}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="space-y-3 border-t border-border/60 bg-card/60 p-4">
            <Button asChild variant="whatsapp" size="lg" className="w-full">
              <a
                href={reservationHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => Events.whatsappClick("mobile_nav")}
              >
                <WhatsAppIcon className="h-5 w-5" />
                {t("Prendre rendez-vous", "احجز موعداً")}
              </a>
            </Button>
            <a
              href={`tel:${CONTACT.phoneCompact}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border/70 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span dir="ltr">{CONTACT.phone}</span>
            </a>
            <div className="flex items-center justify-center pt-1">
              <LanguageSwitcher locale={locale} />
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
