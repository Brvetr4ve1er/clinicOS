/**
 * Arabic service-detail page. Mirrors (fr)/services/[slug] by reusing
 * Station A's ServiceHero + ServiceBody with locale="ar". Station B owns data.
 */

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceHero } from "@/components/service/ServiceHero";
import { ServiceBody } from "@/components/service/ServiceBody";
import { ServiceSchema } from "@/components/seo/ServiceSchema";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { buildPageMetadata } from "@/components/seo/metadata";
import { SERVICES, getServiceBySlug } from "@/lib/data/services";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) {
    return { title: "الخدمة غير موجودة" };
  }
  return buildPageMetadata({
    title: `${service.titleAr} — د. شرفية، قسنطينة`,
    description: service.summaryAr,
    path: `/services/${service.slug}`,
    locale: "ar",
    keywords: [service.titleAr, "قسنطينة", "د. شرفية", "السكري"],
  });
}

export default function ArServiceDetailPage({ params }: PageProps) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  return (
    <>
      <ServiceSchema service={service} locale="ar" />
      <BreadcrumbSchema
        items={[
          { name: "الرئيسية", url: "/ar" },
          { name: "الخدمات", url: "/ar/services" },
          { name: service.titleAr, url: `/ar/services/${service.slug}` },
        ]}
      />
      <ServiceHero service={service} locale="ar" />
      <ServiceBody service={service} locale="ar" />
    </>
  );
}
