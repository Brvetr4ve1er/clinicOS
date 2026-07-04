"use client";

import * as React from "react";
import { Phone, Mail } from "lucide-react";
import { CONTACT } from "@/lib/constants";
import { getGroupedHoursSummary } from "@/lib/utils/hours";
import { ReservationForm } from "@/components/forms/ReservationForm";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";

export interface ReservationSectionProps {
  locale?: "fr" | "ar";
}

export function ReservationSection({
  locale = "fr",
}: ReservationSectionProps) {
  const hours = getGroupedHoursSummary(locale);

  const eyebrow = locale === "ar" ? "حجز موعد" : "RÉSERVATION";
  const heading =
    locale === "ar" ? "احجز موعداً في دقيقة" : "Prendre rendez-vous en une minute";
  const sub =
    locale === "ar"
      ? "بسيط، سريع، بدون انتظار — رسالة واحدة على واتساب تكفي."
      : "Simple, rapide, sans attente — un message WhatsApp suffit.";

  return (
    <section id="reservation" className="section">
      <div className="container">
        <Reveal>
          <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
            <Eyebrow align="center">{eyebrow}</Eyebrow>
            <h2 className="text-display-section mt-4 balance">{heading}</h2>
            <p className="text-subhead mt-4 mx-auto max-w-xl pretty">{sub}</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="mx-auto max-w-2xl">
            <div className="card-soft card-soft-hover p-6 md:p-8">
              <ReservationForm variant="section" locale={locale} />
            </div>

            <div className="card-soft mt-6 grid gap-6 p-6 md:grid-cols-2 md:p-8">
              <div>
                <h3 className="text-eyebrow text-foreground/70">
                  {locale === "ar" ? "اتصال مباشر" : "Contact direct"}
                </h3>
                <ul className="mt-3 space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <Phone
                      className="h-4 w-4 text-primary"
                      aria-hidden="true"
                    />
                    <a
                      href={`tel:${CONTACT.phoneCompact}`}
                      className="font-medium text-foreground transition-colors hover:text-primary"
                      dir="ltr"
                    >
                      {CONTACT.phone}
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Mail
                      className="h-4 w-4 text-primary"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${CONTACT.emailPrimary}`}
                      className="break-all text-foreground transition-colors hover:text-primary"
                    >
                      {CONTACT.emailPrimary}
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-eyebrow text-foreground/70">
                  {locale === "ar" ? "ساعات العمل" : "Horaires d'ouverture"}
                </h3>
                <dl className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  {hours.map((row) => (
                    <div
                      key={row.label}
                      className="flex justify-between gap-3"
                    >
                      <dt>{row.label}</dt>
                      <dd className="text-foreground/85">{row.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
