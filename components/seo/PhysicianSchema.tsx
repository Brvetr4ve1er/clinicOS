/**
 * Physician + MedicalBusiness combined JSON-LD for the homepage and About page.
 * Per SPEC §J.3 and Phase 1 spec §6.2.
 */

import { JsonLd } from "./JsonLd";
import {
  SITE,
  DOCTOR,
  CONTACT,
  LOCATION,
  SOCIAL,
} from "@/lib/constants";
import { getSchemaOpeningHours } from "@/lib/utils/hours";

interface PhysicianSchemaProps {
  locale?: "fr" | "ar";
  /** Use About-page profile mode → richer about, image, areaServed */
  rich?: boolean;
}

export function PhysicianSchema({ locale = "fr", rich = false }: PhysicianSchemaProps) {
  const cabinetName =
    locale === "ar" ? DOCTOR.cabinetNameAr : DOCTOR.cabinetNameFr;
  const fullAddress =
    locale === "ar" ? LOCATION.fullAddressAr : LOCATION.fullAddressFr;
  const country = locale === "ar" ? LOCATION.countryAr : LOCATION.country;

  const data = {
    "@context": "https://schema.org",
    "@type": ["Physician", "MedicalBusiness"],
    "@id": `${SITE.url}/#physician`,
    name: SITE.name,
    alternateName: cabinetName,
    description:
      locale === "ar"
        ? "طبيب السكري والطب العام في قسنطينة، الجزائر. متابعة السكري، السمنة، الغدة الدرقية، تخطيط القلب والتصوير."
        : "Médecin diabétologue et généraliste à Constantine, Algérie. Suivi du diabète, obésité, thyroïde, ECG et échographie.",
    url: SITE.url,
    image: `${SITE.url}/images/doctor/portrait.jpg`,
    logo: `${SITE.url}/icons/icon-512.png`,
    telephone: CONTACT.phoneCompact,
    email: CONTACT.emailPrimary,
    priceRange: "$$",
    currenciesAccepted: "DZD",
    paymentAccepted: locale === "ar" ? "نقدًا" : "Espèces",
    address: {
      "@type": "PostalAddress",
      streetAddress: LOCATION.city,
      addressLocality: LOCATION.city,
      addressRegion: LOCATION.region,
      addressCountry: LOCATION.countryCode,
      ...(locale === "ar" && { name: fullAddress }),
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: LOCATION.coordinates.lat,
      longitude: LOCATION.coordinates.lng,
    },
    openingHours: getSchemaOpeningHours(),
    openingHoursSpecification: getSchemaOpeningHours().map((spec) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: spec.split(" ")[0].split(",").map((code) => mapDayCode(code)),
      opens: spec.split(" ")[1]?.split("-")[0],
      closes: spec.split(" ")[1]?.split("-")[1],
    })),
    medicalSpecialty: ["Diabetology", "GeneralPractice", "Nutrition"],
    availableService: [
      {
        "@type": "MedicalProcedure",
        name: locale === "ar" ? "متابعة السكري" : "Suivi du diabète",
      },
      {
        "@type": "MedicalProcedure",
        name: locale === "ar" ? "متابعة السمنة والتغذية" : "Obésité et nutrition",
      },
      {
        "@type": "MedicalProcedure",
        name: locale === "ar" ? "متابعة الغدة الدرقية" : "Suivi de la thyroïde",
      },
      {
        "@type": "MedicalTest",
        name: locale === "ar" ? "تخطيط القلب" : "ECG",
      },
      {
        "@type": "ImagingTest",
        name: locale === "ar" ? "التصوير بالموجات فوق الصوتية" : "Échographie",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(DOCTOR.googleRating),
      reviewCount: String(DOCTOR.googleReviews),
      bestRating: "5",
      worstRating: "1",
    },
    sameAs: [SOCIAL.facebook, LOCATION.googleMapsUrl],
    areaServed: rich
      ? [
          {
            "@type": "City",
            name: "Constantine",
          },
          {
            "@type": "City",
            name: "El Khroub",
          },
          {
            "@type": "AdministrativeArea",
            name: "Wilaya de Constantine",
          },
        ]
      : undefined,
    knowsLanguage: ["fr", "ar"],
    founder: {
      "@type": "Person",
      name: DOCTOR.fullName,
      jobTitle:
        locale === "ar" ? DOCTOR.title.ar : DOCTOR.title.fr,
      worksFor: {
        "@type": "MedicalOrganization",
        name: cabinetName,
        address: {
          "@type": "PostalAddress",
          addressLocality: LOCATION.city,
          addressRegion: LOCATION.region,
          addressCountry: LOCATION.countryCode,
        },
      },
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: CONTACT.phoneCompact,
      email: CONTACT.emailPrimary,
      contactType: locale === "ar" ? "خدمة العملاء" : "customer service",
      availableLanguage: ["French", "Arabic"],
      areaServed: country,
    },
  };

  return <JsonLd data={data} id="physician-schema" />;
}

function mapDayCode(code: string): string {
  const map: Record<string, string> = {
    Mo: "Monday",
    Tu: "Tuesday",
    We: "Wednesday",
    Th: "Thursday",
    Fr: "Friday",
    Sa: "Saturday",
    Su: "Sunday",
  };
  return map[code] ?? code;
}
