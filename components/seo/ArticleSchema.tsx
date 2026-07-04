/**
 * Article JSON-LD: BlogPosting.
 * Renders schema for a published article with Dr Cherfia as author.
 */

import { JsonLd } from "./JsonLd";
import { SITE, DOCTOR, LOCATION } from "@/lib/constants";

interface PostLike {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category?: string;
  readingTime?: number;
  coverImage?: string;
  locale?: "fr" | "ar";
  /** Optional — defaults to `date` when absent. */
  updatedAt?: string;
  /** Optional — joined into `keywords` if present. */
  tags?: string[];
}

interface ArticleSchemaProps {
  post: PostLike;
  locale?: "fr" | "ar";
}

export function ArticleSchema({ post, locale: localeProp }: ArticleSchemaProps) {
  const locale = localeProp ?? post.locale ?? "fr";
  const localePrefix = locale === "ar" ? "/ar" : "";
  const url = `${SITE.url}${localePrefix}/blog/${post.slug}`;
  const image = post.coverImage
    ? post.coverImage.startsWith("http")
      ? post.coverImage
      : `${SITE.url}${post.coverImage}`
    : `${SITE.url}/images/og/og-default.jpg`;

  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    headline: post.title,
    description: post.excerpt,
    url,
    image: {
      "@type": "ImageObject",
      url: image,
      width: 1200,
      height: 630,
    },
    datePublished: post.date,
    dateModified: post.updatedAt ?? post.date,
    inLanguage: locale === "ar" ? "ar-DZ" : "fr-DZ",
    articleSection: post.category,
    keywords: post.tags?.join(", "),
    timeRequired: post.readingTime ? `PT${post.readingTime}M` : undefined,
    author: {
      "@type": "Person",
      "@id": `${SITE.url}/#doctor`,
      name: DOCTOR.fullName,
      jobTitle: locale === "ar" ? DOCTOR.title.ar : DOCTOR.title.fr,
      url: `${SITE.url}${localePrefix}/a-propos`,
      worksFor: {
        "@type": "MedicalOrganization",
        name: SITE.name,
        address: {
          "@type": "PostalAddress",
          addressLocality: LOCATION.city,
          addressRegion: LOCATION.region,
          addressCountry: LOCATION.countryCode,
        },
      },
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE.url}/icons/icon-512.png`,
        width: 512,
        height: 512,
      },
    },
  };

  return <JsonLd data={data} id={`article-schema-${post.slug}`} />;
}
