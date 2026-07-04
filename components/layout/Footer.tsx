import * as React from "react";
import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";
import {
  SITE,
  DOCTOR,
  CONTACT,
  LOCATION,
  NAV_LINKS,
  SOCIAL,
} from "@/lib/constants";
import { getGroupedHoursSummary } from "@/lib/utils/hours";
import { FacebookIcon, GoogleIcon } from "@/components/ui/icons";
import { LogoMark } from "@/components/brand/LogoMark";
import { cn } from "@/lib/utils";

export interface FooterProps {
  locale?: "fr" | "ar";
}

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
  dir?: "ltr" | "rtl";
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: FooterLink[];
}) {
  return (
    <div className="space-y-4">
      <h2 className="text-eyebrow text-foreground/70">{title}</h2>
      <ul className="space-y-2.5 text-sm">
        {links.map((link) => (
          <li key={link.label + link.href}>
            {link.external ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-primary"
                dir={link.dir}
              >
                {link.label}
              </a>
            ) : (
              <Link
                href={link.href}
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn(
        "grid h-10 w-10 place-items-center rounded-full border border-border/70 text-muted-foreground",
        "transition-all duration-200 hover:border-primary/40 hover:text-primary hover:-translate-y-0.5"
      )}
    >
      {children}
    </a>
  );
}

export function Footer({ locale = "fr" }: FooterProps) {
  const t = (fr: string, ar: string) => (locale === "ar" ? ar : fr);
  const prefix = locale === "ar" ? "/ar" : "";
  const hours = getGroupedHoursSummary(locale);

  const navLinks: FooterLink[] = NAV_LINKS.map((link) => ({
    label: locale === "ar" ? link.labelAr : link.labelFr,
    href: `${prefix}${link.href}`,
  }));

  const legalLinks: FooterLink[] = [
    {
      label: t("Mentions légales", "إشعارات قانونية"),
      href: `${prefix}/mentions-legales`,
    },
    {
      label: t("Confidentialité", "الخصوصية"),
      href: `${prefix}/mentions-legales#confidentialite`,
    },
    {
      label: t("Cookies", "ملفات تعريف الارتباط"),
      href: `${prefix}/mentions-legales#cookies`,
    },
  ];

  const contactLinks: FooterLink[] = [
    {
      label: CONTACT.phone,
      href: `tel:${CONTACT.phoneCompact}`,
      dir: "ltr",
    },
    {
      label: CONTACT.emailPrimary,
      href: `mailto:${CONTACT.emailPrimary}`,
    },
    {
      label: CONTACT.emailSecondary,
      href: `mailto:${CONTACT.emailSecondary}`,
    },
  ];

  return (
    <footer className="relative mt-auto border-t border-border bg-foreground/[0.02]">
      <div className="container py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
          {/* Brand block — big wordmark */}
          <div className="space-y-5">
            <Link
              href={`${prefix}/`}
              aria-label={SITE.name}
              className="group inline-flex items-center gap-3"
            >
              <LogoMark className="h-12 w-12 shrink-0 transition-transform group-hover:scale-105" />
              <span className="font-display text-3xl font-extrabold leading-[0.95] tracking-tighter text-foreground md:text-4xl">
                Omni<span className="text-accent">·</span>Diabétologie
              </span>
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground pretty">
              {locale === "ar" ? SITE.tagline.ar : SITE.tagline.fr}
            </p>
            <div className="flex items-center gap-2 pt-2">
              <SocialIcon
                href={SOCIAL.facebook}
                label="Facebook"
              >
                <FacebookIcon className="h-4 w-4" />
              </SocialIcon>
              <SocialIcon
                href={LOCATION.googleMapsUrl}
                label={t("Google Maps", "خرائط جوجل")}
              >
                <GoogleIcon className="h-4 w-4" />
              </SocialIcon>
            </div>
            <p className="text-xs text-muted-foreground/80">
              {t(
                `${SOCIAL.facebookFollowers.toLocaleString("fr-FR")} abonnés Facebook`,
                `${SOCIAL.facebookFollowers.toLocaleString("ar-DZ")} متابع على فيسبوك`
              )}
            </p>
          </div>

          <FooterColumn title={t("Navigation", "التنقل")} links={navLinks} />
          <FooterColumn title={t("Légal", "قانوني")} links={legalLinks} />

          <div className="space-y-4">
            <h2 className="text-eyebrow text-foreground/70">
              {t("Contact", "اتصل بنا")}
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>
                  {locale === "ar"
                    ? LOCATION.fullAddressAr
                    : LOCATION.fullAddressFr}
                </span>
              </li>
              {contactLinks.map((link) => {
                const Icon = link.href.startsWith("tel:") ? Phone : Mail;
                return (
                  <li
                    key={link.label}
                    className="flex items-start gap-2 text-muted-foreground"
                  >
                    <Icon
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <a
                      href={link.href}
                      dir={link.dir}
                      className="break-all transition-colors hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="pt-2">
              <h3 className="text-eyebrow text-foreground/70">
                {t("Horaires", "ساعات العمل")}
              </h3>
              <dl className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                {hours.map((row) => (
                  <div
                    key={row.label}
                    className="flex justify-between gap-3"
                  >
                    <dt className="truncate">{row.label}</dt>
                    <dd className="text-foreground/80 shrink-0">
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="border-t border-border bg-card/30">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-xs text-muted-foreground md:flex-row">
          <span>{SITE.copyright}</span>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span>
              {locale === "ar"
                ? `${LOCATION.city}، ${LOCATION.region} — ${LOCATION.countryAr}`
                : `${LOCATION.city}, ${LOCATION.region} — ${LOCATION.country}`}
            </span>
            <span aria-hidden="true" className="opacity-40">
              ·
            </span>
            <span>{DOCTOR.fullName}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
