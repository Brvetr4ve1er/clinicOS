"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { NAV_LINKS, CONTACT, SITE } from "@/lib/constants";
import { buildReservationWhatsApp } from "@/lib/utils/whatsapp";
import { Events } from "@/lib/utils/analytics";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { NavPill } from "@/components/ui/nav-pill";
import { LogoMark } from "@/components/brand/LogoMark";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { MobileNav } from "@/components/layout/MobileNav";
import { cn } from "@/lib/utils";

export interface HeaderProps {
  locale?: "fr" | "ar";
}

/**
 * Top bar — floating glass pill (NavPill), centered, max-w-6xl.
 * Scroll listener with 50px threshold flips `scrolled` to harden the pill.
 */
export function Header({ locale = "fr" }: HeaderProps) {
  const pathname = usePathname() ?? "/";
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const prefix = locale === "ar" ? "/ar" : "";
  const t = (fr: string, ar: string) => (locale === "ar" ? ar : fr);
  const reservationHref = buildReservationWhatsApp({ firstName: "", locale });

  return (
    <header className="sticky top-4 z-30 w-full px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl xl:max-w-6xl">
        <NavPill scrolled={scrolled}>
          <Link
            href={`${prefix}/`}
            aria-label={SITE.name}
            className="group inline-flex shrink-0 items-center gap-2.5"
          >
            <LogoMark className="h-9 w-9 transition-transform group-hover:scale-105" />
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-[15px] font-bold tracking-tight text-foreground">
                Omni<span className="text-accent">·</span>Diabétologie
              </span>
              <span className="mt-0.5 font-mono text-[9px] tracking-[0.16em] text-muted-foreground">
                {locale === "ar" ? "طب السكري · قسنطينة" : "DIABÉTOLOGIE · CONSTANTINE"}
              </span>
            </span>
          </Link>

          <nav
            aria-label={t("Navigation principale", "التنقل الرئيسي")}
            className="hidden lg:block"
          >
            <ul className="flex items-center gap-0.5">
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
                        "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                        active
                          ? "bg-primary-light text-primary"
                          : "text-foreground/75 hover:text-foreground hover:bg-foreground/[0.04]"
                      )}
                    >
                      {locale === "ar" ? link.labelAr : link.labelFr}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${CONTACT.phoneCompact}`}
              className="hidden xl:inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-foreground/75 hover:text-foreground hover:bg-foreground/[0.04]"
              aria-label={t("Appeler le cabinet", "اتصل بالعيادة")}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span dir="ltr">{CONTACT.phone}</span>
            </a>

            <LanguageSwitcher locale={locale} className="hidden md:inline-flex" />

            <Button
              asChild
              variant="whatsapp"
              size="sm"
              className="hidden md:inline-flex"
            >
              <a
                href={reservationHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => Events.whatsappClick("header_cta")}
              >
                <WhatsAppIcon className="h-4 w-4" />
                {t("Prendre rendez-vous", "احجز موعداً")}
              </a>
            </Button>

            <MobileNav locale={locale} />
          </div>
        </NavPill>
      </div>
    </header>
  );
}
