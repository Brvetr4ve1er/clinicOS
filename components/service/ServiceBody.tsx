import * as React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import {
  getServiceBySlug,
  type Service,
} from "@/lib/data/services";
import { TESTIMONIALS } from "@/lib/data/testimonials";
import { buildServiceInquiryWhatsApp } from "@/lib/utils/whatsapp";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { ServiceCard } from "@/components/service/ServiceCard";
import { TestimonialCard } from "@/components/testimonial/TestimonialCard";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";

export interface ServiceBodyProps {
  service: Service;
  locale?: "fr" | "ar";
}

export function ServiceBody({ service, locale = "fr" }: ServiceBodyProps) {
  const whatIsIt = locale === "ar" ? service.whatIsItAr : service.whatIsItFr;
  const whenToConsult =
    locale === "ar" ? service.whenToConsultAr : service.whenToConsultFr;
  const approach =
    locale === "ar" ? service.ourApproachAr : service.ourApproachFr;
  const title = locale === "ar" ? service.titleAr : service.titleFr;
  const inquiryHref = buildServiceInquiryWhatsApp(service.slug, locale);

  const related = service.relatedSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is Service => Boolean(s));

  const testimonial =
    TESTIMONIALS[service.relatedTestimonialIndex] ?? TESTIMONIALS[0];

  const prefix = locale === "ar" ? "/ar" : "";

  return (
    <>
      {/* Qu'est-ce que c'est */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="grid gap-12 md:grid-cols-2 md:items-start md:gap-14">
              <div>
                <Eyebrow>
                  {locale === "ar" ? "نظرة عامة" : "VUE D'ENSEMBLE"}
                </Eyebrow>
                <h2 className="text-display-section mt-4 balance">
                  {locale === "ar" ? "ما هذا؟" : "Qu'est-ce que c'est ?"}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-foreground/85 pretty">
                  {whatIsIt}
                </p>
              </div>
              <aside className="card-soft bg-primary-light/60 p-6 md:p-8">
                <p className="font-display text-xl leading-snug text-primary md:text-2xl">
                  {locale === "ar"
                    ? "كل استشارة هي لقاء — وقت للفهم والاستماع والشرح."
                    : "Chaque consultation est une rencontre — du temps pour comprendre, écouter, expliquer."}
                </p>
                <p className="mt-4 text-sm font-medium text-primary/80">
                  — Dr Brahim Cherfia
                </p>
              </aside>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Quand consulter */}
      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <div className="mx-auto mb-10 max-w-3xl text-center md:mb-12">
              <Eyebrow align="center">
                {locale === "ar"
                  ? "الأعراض والمواقف"
                  : "SYMPTÔMES & SITUATIONS"}
              </Eyebrow>
              <h2 className="text-display-section mt-4 balance">
                {locale === "ar"
                  ? "متى يجب الاستشارة؟"
                  : "Quand consulter ?"}
              </h2>
            </div>
          </Reveal>
          <Reveal stagger>
            <ul className="mx-auto grid max-w-3xl gap-3 md:grid-cols-2">
              {whenToConsult.map((item) => (
                <li
                  key={item}
                  className="card-soft flex items-start gap-3 p-4"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-foreground/85">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Notre approche */}
      <section className="section">
        <div className="container mx-auto max-w-3xl">
          <Reveal>
            <Eyebrow>{locale === "ar" ? "نهجنا" : "NOTRE APPROCHE"}</Eyebrow>
            <h2 className="text-display-section mt-4 balance">
              {locale === "ar"
                ? "كيف أرافقكم في هذه المتابعة"
                : "Comment je vous accompagne"}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground/85 pretty">
              {approach.split(/\n\n+/).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA block */}
      <section className="section section-alt">
        <div className="container mx-auto max-w-2xl text-center">
          <Reveal>
            <Eyebrow align="center">
              {locale === "ar" ? "احجز الآن" : "PRENDRE RENDEZ-VOUS"}
            </Eyebrow>
            <h2 className="text-display-section mt-4 balance">
              {locale === "ar"
                ? `هل تريد حجز استشارة لـ "${title}"؟`
                : `Vous souhaitez consulter pour "${title}" ?`}
            </h2>
            <p className="text-subhead mt-4 pretty">
              {locale === "ar"
                ? "أرسلوا رسالة على واتساب وسنرتب موعداً سريعاً."
                : "Envoyez un message sur WhatsApp — nous fixons un créneau rapidement."}
            </p>
            <div className="mt-8">
              <Button asChild variant="whatsapp" size="lg">
                <a
                  href={inquiryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  {locale === "ar"
                    ? `حجز استشارة لـ ${title}`
                    : `Prendre rendez-vous pour ${title}`}
                  <ArrowRight
                    className="h-4 w-4 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </a>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services connexes */}
      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <Reveal>
              <div className="mb-10 md:mb-12">
                <Eyebrow>
                  {locale === "ar" ? "خدمات ذات صلة" : "EXPLORER PLUS"}
                </Eyebrow>
                <h2 className="text-display-section mt-4 balance">
                  {locale === "ar"
                    ? "خدمات ذات صلة"
                    : "Services connexes"}
                </h2>
                <p className="text-subhead mt-4 max-w-2xl pretty">
                  {locale === "ar"
                    ? "تخصصات أخرى قد تهمكم"
                    : "D'autres spécialités susceptibles de vous intéresser."}
                </p>
              </div>
            </Reveal>
            <Reveal stagger>
              <div className="grid gap-4 md:grid-cols-3">
                {related.map((s) => (
                  <ServiceCard key={s.slug} service={s} locale={locale} />
                ))}
              </div>
            </Reveal>
            <div className="mt-10 text-center">
              <Link
                href={`${prefix}/services`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-accent"
              >
                {locale === "ar" ? "كل الخدمات" : "Tous les services"}
                <ArrowRight
                  className="h-4 w-4 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Témoignage */}
      {testimonial && (
        <section className="section section-alt">
          <div className="container mx-auto max-w-2xl">
            <Reveal>
              <div className="mb-8 text-center">
                <Eyebrow align="center">
                  {locale === "ar" ? "شهادة مريض" : "TÉMOIGNAGE PATIENT"}
                </Eyebrow>
              </div>
              <TestimonialCard testimonial={testimonial} locale={locale} />
            </Reveal>
          </div>
        </section>
      )}
    </>
  );
}
