/**
 * AR locale layout.
 *
 * Wraps the entire Arabic tree with dir="rtl" and font-arabic. The root <html>
 * stays at lang="fr" dir="ltr" by default; <LocaleSync> flips those on mount
 * so screen readers and CSS selectors targeting html[dir="rtl"] work.
 *
 * Reuses Station A's Header / Footer / WhatsAppButton with locale="ar".
 */

import type { Metadata, Viewport } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { LocaleSync } from "@/components/i18n/LocaleSync";
import { SITE } from "@/lib/constants";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#1A6B5A",
};

export const metadata: Metadata = {
  title: {
    default: SITE.name,
    template: `%s | ${SITE.shortName} — قسنطينة`,
  },
  description:
    "عيادة طب السكري والطب العام للدكتور إبراهيم شرفية في قسنطينة، الجزائر. السكري، السمنة، الغدة الدرقية، تخطيط القلب، التصوير. احجز موعدًا عبر واتساب.",
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "ar_DZ",
    alternateLocale: ["fr_DZ"],
    url: `${SITE.url}/ar`,
  },
  alternates: {
    canonical: `${SITE.url}/ar`,
    languages: {
      fr: SITE.url,
      ar: `${SITE.url}/ar`,
      "x-default": SITE.url,
    },
  },
};

export default function ArLayout({ children }: { children: React.ReactNode }) {
  return (
    <div dir="rtl" lang="ar" className="font-arabic min-h-screen flex flex-col">
      <LocaleSync locale="ar" />
      <a href="#main" className="skip-link">
        الانتقال إلى المحتوى الرئيسي
      </a>
      <Header locale="ar" />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer locale="ar" />
      <WhatsAppButton locale="ar" />
    </div>
  );
}
