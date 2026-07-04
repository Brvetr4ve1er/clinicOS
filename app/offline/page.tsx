/**
 * PWA offline fallback page.
 * Plain server-rendered, no client deps, no PWA tricks. Bilingual.
 * Linked from next.config.mjs withPWA fallbacks.document = "/offline".
 */

import type { Metadata } from "next";
import { CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Pas de connexion · لا يوجد اتصال",
  description:
    "Vous êtes hors ligne. Appelez le cabinet du Dr Cherfia pour toute urgence.",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <main
      id="main"
      className="min-h-[100svh] flex items-center justify-center bg-background px-6 py-12"
    >
      <div className="w-full max-w-xl text-center">
        {/* Wifi-off glyph (inline SVG to stay client-free) */}
        <div
          className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-primary-light text-primary"
          aria-hidden="true"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="2" y1="2" x2="22" y2="22" />
            <path d="M8.5 16.5a5 5 0 0 1 7 0" />
            <path d="M2 8.82a15 15 0 0 1 4.17-2.65" />
            <path d="M10.66 5c4.01-.36 8.14.9 11.34 3.76" />
            <path d="M16.85 11.25a10 10 0 0 1 2.22 1.68" />
            <path d="M5 13a10 10 0 0 1 5.17-2.69" />
            <line x1="12" y1="20" x2="12.01" y2="20" />
          </svg>
        </div>

        <h1 className="text-h1 font-display text-foreground mb-2">
          Pas de connexion
        </h1>
        <p
          dir="rtl"
          lang="ar"
          className="text-h2 font-display text-foreground mb-6"
          style={{ fontFamily: "var(--font-noto-arabic), system-ui, sans-serif" }}
        >
          لا يوجد اتصال بالإنترنت
        </p>

        <p className="text-base text-muted-foreground mb-2 leading-relaxed">
          Vous êtes hors ligne. Vérifiez votre connexion ou appelez le cabinet
          directement pour toute urgence.
        </p>
        <p
          dir="rtl"
          lang="ar"
          className="text-base text-muted-foreground mb-8 leading-relaxed"
          style={{ fontFamily: "var(--font-noto-arabic), system-ui, sans-serif" }}
        >
          أنت غير متصل بالإنترنت. تحقق من اتصالك أو اتصل بالعيادة مباشرة.
        </p>

        {/* Primary CTA — phone */}
        <a
          href={`tel:${CONTACT.phoneCompact}`}
          className="inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-2xl bg-primary px-8 py-5 text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span>{CONTACT.phone}</span>
        </a>

        <p className="mt-3 text-sm text-muted-foreground">
          Appelez le cabinet ·{" "}
          <span
            dir="rtl"
            lang="ar"
            style={{
              fontFamily: "var(--font-noto-arabic), system-ui, sans-serif",
            }}
          >
            اتصل بالعيادة
          </span>
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Retour à l'accueil
          </a>
          <a
            href="/ar"
            dir="rtl"
            lang="ar"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            style={{
              fontFamily: "var(--font-noto-arabic), system-ui, sans-serif",
            }}
          >
            العودة إلى الرئيسية
          </a>
        </div>
      </div>
    </main>
  );
}
