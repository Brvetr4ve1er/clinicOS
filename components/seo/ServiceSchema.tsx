/**
 * Service page JSON-LD: MedicalCondition + MedicalTherapy + nested provider.
 * Provider references the Physician schema via @id from the homepage when on a service page.
 */

import { JsonLd } from "./JsonLd";
import { SITE, DOCTOR, CONTACT, LOCATION } from "@/lib/constants";

interface ServiceLike {
  slug: string;
  titleFr: string;
  titleAr: string;
  summaryFr: string;
  summaryAr: string;
  whatIsItFr?: string;
  whatIsItAr?: string;
}

interface ServiceSchemaProps {
  service: ServiceLike;
  locale?: "fr" | "ar";
}

export function ServiceSchema({ service, locale = "fr" }: ServiceSchemaProps) {
  const localePrefix = locale === "ar" ? "/ar" : "";
  const pageUrl = `${SITE.url}${localePrefix}/services/${service.slug}`;
  const title = locale === "ar" ? service.titleAr : service.titleFr;
  const summary = locale === "ar" ? service.summaryAr : service.summaryFr;
  const description =
    (locale === "ar" ? service.whatIsItAr : service.whatIsItFr) ?? summary;

  const physicianRef = {
    "@type": ["Physician", "MedicalBusiness"],
    "@id": `${SITE.url}/#physician`,
    name: SITE.name,
    telephone: CONTACT.phoneCompact,
    email: CONTACT.emailPrimary,
    url: SITE.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: LOCATION.city,
      addressRegion: LOCATION.region,
      addressCountry: LOCATION.countryCode,
    },
  };

  // MedicalCondition + MedicalTherapy graph
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalCondition",
        "@id": `${pageUrl}#condition`,
        name: title,
        description: summary,
        url: pageUrl,
        possibleTreatment: {
          "@type": "MedicalTherapy",
          name: title,
          description,
          provider: physicianRef,
        },
      },
      {
        "@type": "MedicalTherapy",
        "@id": `${pageUrl}#therapy`,
        name: title,
        description,
        url: pageUrl,
        provider: physicianRef,
        availableService: {
          "@type": "MedicalProcedure",
          name: title,
        },
      },
      {
        "@type": "WebPage",
        "@id": pageUrl,
        url: pageUrl,
        name: title,
        description: summary,
        inLanguage: locale === "ar" ? "ar-DZ" : "fr-DZ",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE.url}/#website`,
          name: SITE.name,
          url: SITE.url,
        },
        about: {
          "@id": `${pageUrl}#condition`,
        },
        author: {
          "@type": "Person",
          name: DOCTOR.fullName,
        },
      },
    ],
  };

  return <JsonLd data={data} id={`service-schema-${service.slug}`} />;
}
