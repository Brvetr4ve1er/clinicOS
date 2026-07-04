"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { buildReservationWhatsApp } from "@/lib/utils/whatsapp";
import { Events } from "@/lib/utils/analytics";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { ShimmerText } from "@/components/ui/shimmer-text";
import { AnnouncementBadge } from "@/components/ui/announcement-badge";
import { BgGradient } from "@/components/ui/bg-gradient";
import { RingArch } from "@/components/ui/ring-arch";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { CountUp } from "@/components/ui/count-up";
import { HeroArt } from "@/components/illustrations/HeroArt";

export interface HeroSectionProps {
  locale?: "fr" | "ar";
}

const COPY = {
  fr: {
    announcement: "Nouveau — Téléconsultation disponible sur WhatsApp",
    eyebrow: "DIABÉTOLOGUE & MÉDECINE GÉNÉRALE — CONSTANTINE",
    headline: {
      part1: "Votre santé entre des mains",
      emph: "expertes",
      and: "et",
      shimmer: "humaines",
    },
    sub: "Diabète, obésité, thyroïde, nutrition et suivi chronique — Dr Brahim Cherfia vous accompagne à chaque étape.",
    primary: "Prendre RDV sur WhatsApp",
    secondary: "Découvrir mes services",
    stats: [
      { end: 10, prefix: "+", suffix: "", strong: "", label: "ans d'expérience" },
      { end: 5, prefix: "", suffix: "★", strong: "", label: "15 avis Google" },
      { end: 0, prefix: "", suffix: "", strong: "IDF / EASD", label: "certifié" },
      { end: 0, prefix: "", suffix: "", strong: "DAR", label: "Diabète & Ramadan" },
    ],
    scrollHint: "Faire défiler",
  },
  ar: {
    announcement: "جديد — استشارة عن بُعد متاحة عبر واتساب",
    eyebrow: "طبيب السكري والطب العام — قسنطينة",
    headline: {
      part1: "صحتك بين أيدٍ",
      emph: "خبيرة",
      and: "و",
      shimmer: "إنسانية",
    },
    sub: "السكري، السمنة، الغدة الدرقية، التغذية والمتابعة المزمنة — يرافقكم الدكتور إبراهيم شرفية في كل خطوة.",
    primary: "احجز موعداً عبر واتساب",
    secondary: "اكتشف خدماتي",
    stats: [
      { end: 10, prefix: "+", suffix: "", strong: "", label: "سنوات خبرة" },
      { end: 5, prefix: "", suffix: "★", strong: "", label: "15 تقييم Google" },
      { end: 0, prefix: "", suffix: "", strong: "IDF / EASD", label: "معتمد" },
      { end: 0, prefix: "", suffix: "", strong: "DAR", label: "السكري ورمضان" },
    ],
    scrollHint: "اسحب للأسفل",
  },
};

export function HeroSection({ locale = "fr" }: HeroSectionProps) {
  const t = COPY[locale];
  const reservationHref = buildReservationWhatsApp({ firstName: "", locale });
  const prefix = locale === "ar" ? "/ar" : "";

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      <BgGradient variant="hero" />
      <RingArch />

      <div className="container relative grid flex-1 items-center gap-10 pb-20 pt-32 md:pt-40 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        {/* Left column — message + CTAs + stats */}
        <Reveal>
          <div className="flex flex-col items-center text-center lg:items-start lg:text-start">
            <AnnouncementBadge href={`${prefix}/reservation`}>
              {t.announcement}
            </AnnouncementBadge>

            <Eyebrow className="mt-6">{t.eyebrow}</Eyebrow>

            <h1 className="text-display balance mt-5 max-w-3xl">
              {t.headline.part1}{" "}
              <span className="serif-em">{t.headline.emph}</span>{" "}
              {t.headline.and}{" "}
              <ShimmerText>{t.headline.shimmer}</ShimmerText>
            </h1>

            <p className="text-subhead mt-5 max-w-xl pretty">{t.sub}</p>

            <div className="mt-8 flex w-full flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Button
                asChild
                variant="whatsapp"
                size="lg"
                className="w-full sm:w-auto"
              >
                <a
                  href={reservationHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => Events.whatsappClick("hero_cta")}
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  {t.primary}
                </a>
              </Button>
              <Button
                asChild
                variant="ghost"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Link href={`${prefix}/#services`}>{t.secondary}</Link>
              </Button>
            </div>

            {/* Animated stat strip — counters tick up on entry */}
            <div
              className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 text-sm text-muted-foreground lg:justify-start"
              aria-label={
                locale === "ar" ? "نقاط ثقة" : "Points de confiance"
              }
            >
              {t.stats.map((stat, i) => (
                <React.Fragment key={stat.label}>
                  <span className="inline-flex flex-col items-center gap-0.5 lg:items-start">
                    <strong className="text-h3 font-bold leading-none text-foreground">
                      {stat.end > 0 ? (
                        <CountUp
                          end={stat.end}
                          prefix={stat.prefix}
                          suffix={stat.suffix}
                          locale={locale}
                        />
                      ) : (
                        stat.strong
                      )}
                    </strong>
                    {stat.label && (
                      <span className="text-xs">{stat.label}</span>
                    )}
                  </span>
                  {i < t.stats.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="h-8 w-px bg-border/70"
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Right column — living hero visual */}
        <Reveal className="w-full">
          <div className="flex justify-center lg:justify-end">
            <HeroArt locale={locale} />
          </div>
        </Reveal>
      </div>

      {/* Scroll indicator */}
      <a
        href="#services"
        aria-label={t.scrollHint}
        className="absolute bottom-6 left-1/2 z-10 inline-flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-border/60 bg-card/70 text-foreground/70 backdrop-blur-sm transition-colors hover:border-primary/30 hover:text-primary motion-safe:animate-bounce"
      >
        <ChevronDown className="h-5 w-5" aria-hidden="true" />
      </a>
    </section>
  );
}
