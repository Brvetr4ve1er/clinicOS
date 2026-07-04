"use client";

import * as React from "react";
import Link from "next/link";
import * as Lucide from "lucide-react";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/data/services";
import { BentoCard } from "@/components/ui/bento-card";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export interface ServicesSectionProps {
  locale?: "fr" | "ar";
}

export function ServicesSection({ locale = "fr" }: ServicesSectionProps) {
  const prefix = locale === "ar" ? "/ar" : "";

  const eyebrow =
    locale === "ar" ? "تخصصاتنا" : "NOS SPÉCIALITÉS MÉDICALES";
  const heading =
    locale === "ar"
      ? "رعاية شاملة لصحتكم"
      : "Nos spécialités, votre tranquillité";
  const sub =
    locale === "ar"
      ? "تكفل شامل بصحتكم الأيضية وبمتابعتكم العامة"
      : "Une prise en charge complète de votre santé métabolique et de votre suivi général.";
  const cta = locale === "ar" ? "كل الخدمات" : "Voir tous les services";

  return (
    <section id="services" className="section">
      <div className="container">
        <Reveal>
          <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
            <Eyebrow align="center">{eyebrow}</Eyebrow>
            <h2 className="text-display-section mt-4 balance">{heading}</h2>
            <p className="text-subhead mt-4 mx-auto max-w-2xl pretty">
              {sub}
            </p>
          </div>
        </Reveal>

        <Reveal stagger>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service, i) => {
              const Icon =
                (Lucide as unknown as Record<
                  string,
                  React.FC<{ className?: string }>
                >)[service.icon] ?? Lucide.Activity;
              const title =
                locale === "ar" ? service.titleAr : service.titleFr;
              const summary =
                locale === "ar" ? service.summaryAr : service.summaryFr;
              // Flagship card spans 2 columns on lg+
              const isFlagship = service.slug === "diabete";
              return (
                <BentoCard
                  key={service.slug}
                  title={title}
                  description={summary}
                  icon={<Icon className="h-5 w-5" />}
                  tint={service.color}
                  href={`${prefix}/services/${service.slug}`}
                  locale={locale}
                  className={cn(isFlagship && "lg:col-span-2")}
                />
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 text-center">
          <Link
            href={`${prefix}/services`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-accent"
          >
            {cta}
            <ArrowRight
              className="h-4 w-4 rtl:rotate-180"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
