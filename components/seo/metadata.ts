/**
 * Metadata factory for Next App Router.
 * Builds full Metadata objects with proper alternates, OG, robots.
 * Use from any page's generateMetadata or top-level metadata export.
 */

import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

export type Locale = "fr" | "ar";

export interface BuildMetadataInput {
  /** Page title — auto-templated with site short name */
  title: string;
  /** Meta description — keep under 160 chars */
  description: string;
  /** Path WITHOUT locale prefix, e.g. "/services/diabete" or "/" */
  path: string;
  /** Locale of THIS page */
  locale: Locale;
  /** Absolute or root-relative OG image URL */
  ogImage?: string;
  /** Disable indexing for this page */
  noIndex?: boolean;
  /** Optional keywords array */
  keywords?: string[];
  /** Article-specific data for blog posts */
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    author?: string;
    tags?: string[];
  };
}

const DEFAULT_OG = "/images/og/og-default.jpg";

function trimPath(p: string): string {
  if (!p) return "/";
  if (p === "/") return "/";
  return p.endsWith("/") ? p.slice(0, -1) : p;
}

function buildLocaleUrl(locale: Locale, path: string): string {
  const normalized = trimPath(path);
  // FR is canonical at root. AR is under /ar prefix.
  const prefix = locale === "ar" ? "/ar" : "";
  if (normalized === "/") return `${SITE.url}${prefix || "/"}`.replace(/\/$/, locale === "ar" ? "" : "/");
  return `${SITE.url}${prefix}${normalized}`;
}

/**
 * Returns a Next Metadata object with alternates.languages,
 * openGraph, twitter, and robots defaults pre-filled.
 */
export function buildPageMetadata(input: BuildMetadataInput): Metadata {
  const {
    title,
    description,
    path,
    locale,
    ogImage,
    noIndex = false,
    keywords,
    article,
  } = input;

  const normalized = trimPath(path);
  const frUrl = buildLocaleUrl("fr", normalized);
  const arUrl = buildLocaleUrl("ar", normalized);
  const canonical = locale === "ar" ? arUrl : frUrl;
  const ogLocale = locale === "ar" ? "ar_DZ" : "fr_DZ";
  const altLocale = locale === "ar" ? "fr_DZ" : "ar_DZ";

  const image = ogImage ?? DEFAULT_OG;
  const absoluteImage = image.startsWith("http") ? image : `${SITE.url}${image}`;

  const metadata: Metadata = {
    title,
    description,
    keywords,
    alternates: {
      canonical,
      languages: {
        fr: frUrl,
        ar: arUrl,
        "x-default": frUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE.name,
      locale: ogLocale,
      alternateLocale: [altLocale],
      type: article ? "article" : "website",
      images: [
        {
          url: absoluteImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      ...(article && {
        publishedTime: article.publishedTime,
        modifiedTime: article.modifiedTime,
        authors: article.author ? [article.author] : undefined,
        tags: article.tags,
      }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  };

  return metadata;
}

/**
 * Convenience helper for the homepage of either locale.
 */
export function buildHomeMetadata(locale: Locale): Metadata {
  if (locale === "ar") {
    return buildPageMetadata({
      title: "د. إبراهيم شرفية — طبيب السكري في قسنطينة",
      description:
        "عيادة طب السكري والطب العام للدكتور إبراهيم شرفية في قسنطينة، الجزائر. السكري، السمنة، الغدة الدرقية، تخطيط القلب، التصوير. احجز موعدًا عبر واتساب.",
      path: "/",
      locale: "ar",
      keywords: [
        "طبيب السكري قسنطينة",
        "عيادة السكري قسنطينة",
        "طبيب عام قسنطينة",
        "تخطيط القلب قسنطينة",
        "تصوير قسنطينة",
      ],
    });
  }
  return buildPageMetadata({
    title: "Médecin diabétologue à Constantine — Dr Brahim Cherfia",
    description:
      "Cabinet de Diabétologie et Médecine Générale du Dr Brahim Cherfia à Constantine, Algérie. Diabète, obésité, thyroïde, ECG, échographie. Prenez rendez-vous sur WhatsApp.",
    path: "/",
    locale: "fr",
    keywords: [
      "médecin diabétologue Constantine",
      "cabinet diabète Constantine",
      "diabétologue Constantine Algérie",
      "médecin généraliste Constantine",
      "ECG Constantine",
      "échographie Constantine",
    ],
  });
}
