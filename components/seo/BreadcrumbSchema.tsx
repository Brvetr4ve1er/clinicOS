/**
 * Universal breadcrumb JSON-LD.
 * Pass an array of {name, url} items in display order (home first).
 */

import { JsonLd } from "./JsonLd";
import { SITE } from "@/lib/constants";

export interface BreadcrumbItem {
  name: string;
  /** Absolute or root-relative URL. If root-relative, SITE.url is prepended. */
  url: string;
}

interface BreadcrumbSchemaProps {
  items: BreadcrumbItem[];
}

export function BreadcrumbSchema({ items }: BreadcrumbSchemaProps) {
  if (!items.length) return null;

  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE.url}${item.url}`,
    })),
  };

  return <JsonLd data={data} id="breadcrumb-schema" />;
}
