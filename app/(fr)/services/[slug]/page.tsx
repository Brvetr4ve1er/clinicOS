import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE } from "@/lib/constants";
import { SERVICES, getServiceBySlug } from "@/lib/data/services";
import { ServiceHero } from "@/components/service/ServiceHero";
import { ServiceBody } from "@/components/service/ServiceBody";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) {
    return { title: "Service introuvable" };
  }
  const title = `${service.titleFr} — Constantine`;
  const description = service.summaryFr.slice(0, 158);
  return {
    title,
    description,
    alternates: {
      canonical: `${SITE.url}/services/${service.slug}`,
      languages: {
        fr: `${SITE.url}/services/${service.slug}`,
        ar: `${SITE.url}/ar/services/${service.slug}`,
      },
    },
    openGraph: {
      title: `${service.titleFr} — Dr Cherfia, Constantine`,
      description,
      url: `${SITE.url}/services/${service.slug}`,
      type: "article",
    },
  };
}

export default function ServiceDetailPage({ params }: PageProps) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();
  return (
    <>
      <ServiceHero service={service} locale="fr" />
      <ServiceBody service={service} locale="fr" />
    </>
  );
}
