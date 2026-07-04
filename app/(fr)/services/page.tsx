import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { SERVICES } from "@/lib/data/services";
import { ServiceCard } from "@/components/service/ServiceCard";

export const metadata: Metadata = {
  title: "Services & Spécialités",
  description:
    "Spécialités du cabinet Dr Cherfia à Constantine : diabète, obésité-nutrition, thyroïde, maladies chroniques, ECG, échographie, suivi médical, pédiatrie.",
  alternates: {
    canonical: `${SITE.url}/services`,
    languages: {
      fr: `${SITE.url}/services`,
      ar: `${SITE.url}/ar/services`,
    },
  },
  openGraph: {
    title: "Services médicaux — Dr Brahim Cherfia, Constantine",
    description:
      "Une prise en charge complète : diabète, obésité, thyroïde, ECG, échographie et suivi chronique.",
    url: `${SITE.url}/services`,
    type: "website",
  },
};

export default function ServicesIndexPage() {
  return (
    <>
      <section className="hero-gradient pattern-overlay relative">
        <div className="container relative z-10 py-16 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
            Spécialités
          </p>
          <h1 className="mt-2 text-display text-white balance max-w-3xl">
            Nos services médicaux
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/85 pretty md:text-lg">
            Une prise en charge complète de votre santé métabolique et de votre suivi général,
            par Dr Brahim Cherfia à Constantine.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <ServiceCard service={service} locale="fr" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
