import * as React from "react";
import Link from "next/link";
import * as Lucide from "lucide-react";
import { ChevronRight, Home } from "lucide-react";
import { type Service } from "@/lib/data/services";
import { BgGradient } from "@/components/ui/bg-gradient";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";

export interface ServiceHeroProps {
  service: Service;
  locale?: "fr" | "ar";
}

export function ServiceHero({ service, locale = "fr" }: ServiceHeroProps) {
  const Icon =
    (Lucide as unknown as Record<string, React.FC<{ className?: string }>>)[
      service.icon
    ] ?? Lucide.Activity;

  const title = locale === "ar" ? service.titleAr : service.titleFr;
  const summary = locale === "ar" ? service.summaryAr : service.summaryFr;
  const prefix = locale === "ar" ? "/ar" : "";

  return (
    <section className="relative isolate overflow-hidden pt-28 pb-16 md:pt-36 md:pb-20">
      <BgGradient variant="section" />

      <div className="container relative">
        {/* Breadcrumb chip */}
        <nav
          aria-label={locale === "ar" ? "مسار التنقل" : "Fil d'Ariane"}
          className="mb-8 inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-card/70 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur-sm shadow-soft"
        >
          <Link
            href={`${prefix}/`}
            className="inline-flex items-center gap-1 transition-colors hover:text-primary"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sr-only">
              {locale === "ar" ? "الرئيسية" : "Accueil"}
            </span>
          </Link>
          <ChevronRight
            className="h-3 w-3 opacity-50 rtl:rotate-180"
            aria-hidden="true"
          />
          <Link
            href={`${prefix}/services`}
            className="transition-colors hover:text-primary"
          >
            {locale === "ar" ? "الخدمات" : "Services"}
          </Link>
          <ChevronRight
            className="h-3 w-3 opacity-50 rtl:rotate-180"
            aria-hidden="true"
          />
          <span className="font-medium text-foreground">{title}</span>
        </nav>

        <Reveal>
          <div className="grid items-center gap-8 md:grid-cols-[auto_1fr]">
            <span
              aria-hidden="true"
              className="inline-flex h-20 w-20 items-center justify-center rounded-3xl text-primary shadow-soft md:h-24 md:w-24"
              style={{ background: service.color }}
            >
              <Icon className="h-10 w-10 md:h-12 md:w-12" />
            </span>
            <div className="space-y-4">
              <Eyebrow>
                {locale === "ar" ? "تخصص" : "SPÉCIALITÉ MÉDICALE"}
              </Eyebrow>
              <h1 className="text-display-section balance">{title}</h1>
              <p className="text-subhead max-w-2xl pretty">{summary}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
