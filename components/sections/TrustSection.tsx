"use client";

import * as React from "react";
import { DoctorAvatar } from "@/components/doctor/DoctorAvatar";
import { CertificationList } from "@/components/trust/CertificationList";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ShimmerText } from "@/components/ui/shimmer-text";
import { Reveal } from "@/components/ui/reveal";

export interface TrustSectionProps {
  locale?: "fr" | "ar";
}

const COPY = {
  fr: {
    eyebrow: "POURQUOI ME FAIRE CONFIANCE",
    headingStart: "Une médecine",
    shimmer: "humaine",
    headingEnd: ", pas seulement une ordonnance",
    paragraph:
      "Depuis plus de 10 ans, j'accompagne les patients de Constantine dans la gestion du diabète, de l'obésité et des maladies chroniques. Mon approche repose sur l'écoute, l'explication, et un suivi personnalisé dans la durée.",
    quote: "Je ne traite pas un dossier — j'accompagne une personne.",
  },
  ar: {
    eyebrow: "لماذا تثقون بي",
    headingStart: "طب",
    shimmer: "إنساني",
    headingEnd: "، لا مجرد وصفة",
    paragraph:
      "منذ أكثر من 10 سنوات، أرافق مرضى قسنطينة في إدارة السكري والسمنة والأمراض المزمنة. نهجي يقوم على الإصغاء والشرح ومتابعة شخصية على المدى الطويل.",
    quote: "لا أعالج ملفاً — بل أرافق شخصاً.",
  },
};

export function TrustSection({ locale = "fr" }: TrustSectionProps) {
  const t = COPY[locale];

  return (
    <section className="section section-alt">
      <div className="container grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <Reveal>
          <div className="flex justify-center md:justify-start">
            <DoctorAvatar size="xl" rounded="2xl" />
          </div>
        </Reveal>

        <Reveal>
          <div className="space-y-6">
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h2 className="text-display-section balance">
              {t.headingStart}{" "}
              <ShimmerText>{t.shimmer}</ShimmerText>
              {t.headingEnd}
            </h2>
            <p className="text-base leading-relaxed text-foreground/80 pretty">
              {t.paragraph}
            </p>

            <CertificationList locale={locale} />

            <blockquote className="card-soft mt-4 p-5 italic text-foreground/85 md:p-6">
              <span
                aria-hidden="true"
                className="float-start me-2 font-display text-3xl leading-none text-primary"
              >
                «
              </span>
              {t.quote}
              <span aria-hidden="true" className="ms-1 text-primary">
                »
              </span>
              <footer className="mt-3 text-xs not-italic font-medium text-muted-foreground">
                — Dr Brahim Cherfia
              </footer>
            </blockquote>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
