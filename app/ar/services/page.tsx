/**
 * Arabic services index. Mirrors (fr)/services/page.tsx — hero strip +
 * ServiceCard grid with locale="ar".
 */

import type { Metadata } from "next";
import { SERVICES } from "@/lib/data/services";
import { ServiceCard } from "@/components/service/ServiceCard";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { buildPageMetadata } from "@/components/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "الخدمات والتخصصات",
  description:
    "تخصصات عيادة د. شرفية في قسنطينة: السكري، السمنة والتغذية، الغدة الدرقية، الأمراض المزمنة، تخطيط القلب، التصوير بالموجات، المتابعة الطبية، طب الأطفال.",
  path: "/services",
  locale: "ar",
});

export default function ArServicesIndexPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "الرئيسية", url: "/ar" },
          { name: "الخدمات", url: "/ar/services" },
        ]}
      />
      <section className="hero-gradient pattern-overlay relative">
        <div className="container relative z-10 py-16 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
            التخصصات
          </p>
          <h1 className="mt-2 text-display text-white balance max-w-3xl">
            خدماتنا الطبية
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/85 pretty md:text-lg">
            رعاية شاملة لصحتك الأيضية ومتابعتك العامة، مع د. إبراهيم شرفية في
            قسنطينة.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <ServiceCard service={service} locale="ar" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
