"use client";

import * as React from "react";
import { MapPin, Navigation, ParkingSquare, ExternalLink } from "lucide-react";
import { DOCTOR, LOCATION } from "@/lib/constants";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";

export interface LocationSectionProps {
  locale?: "fr" | "ar";
}

export function LocationSection({ locale = "fr" }: LocationSectionProps) {
  const eyebrow = locale === "ar" ? "كيف تجدوننا" : "VENIR AU CABINET";
  const heading = locale === "ar" ? "موقع العيادة" : "Trouver le cabinet";
  const sub =
    locale === "ar"
      ? "في قلب الخروب، قسنطينة — وصول سهل ومواقف قريبة."
      : "Au cœur d'El Khroub, Constantine — accès facile, parking à proximité.";

  const cabinetName =
    locale === "ar" ? DOCTOR.cabinetNameAr : DOCTOR.cabinetNameFr;
  const address =
    locale === "ar" ? LOCATION.fullAddressAr : LOCATION.fullAddressFr;
  const directionsHint =
    locale === "ar"
      ? "على بُعد 10 دقائق من وسط قسنطينة — مواقف سيارات قريبة"
      : "À 10 minutes du centre de Constantine — Parking disponible à proximité";
  const ctaMaps =
    locale === "ar" ? "افتح في خرائط Google" : "Ouvrir dans Google Maps";

  return (
    <section className="section section-alt">
      <div className="container">
        <Reveal>
          <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
            <Eyebrow align="center">{eyebrow}</Eyebrow>
            <h2 className="text-display-section mt-4 balance">{heading}</h2>
            <p className="text-subhead mt-4 mx-auto max-w-xl pretty">
              {sub}
            </p>
          </div>
        </Reveal>

        <Reveal stagger>
          <div className="grid gap-8 md:grid-cols-2 md:items-stretch">
            <div className="flex flex-col justify-center space-y-5">
              <div className="card-soft p-6 md:p-8">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-1 h-5 w-5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-lg leading-snug text-foreground">
                      {cabinetName}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {address}
                    </p>
                  </div>
                </div>

                <a
                  href={LOCATION.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-accent"
                >
                  {ctaMaps}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <ul className="space-y-3 text-sm text-foreground/85">
                <li className="flex items-start gap-2">
                  <Navigation
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{directionsHint}</span>
                </li>
                <li className="flex items-start gap-2">
                  <ParkingSquare
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>
                    {locale === "ar"
                      ? "وصول سهل بالسيارة أو وسائل النقل العام"
                      : "Accès facile en voiture ou en transports en commun"}
                  </span>
                </li>
              </ul>
            </div>

            <div className="overflow-hidden rounded-card border border-border/60 shadow-soft-lg">
              <iframe
                src={LOCATION.googleMapsEmbedUrl}
                title={
                  locale === "ar"
                    ? `موقع العيادة على الخريطة — ${cabinetName}`
                    : `Carte de localisation du cabinet — ${cabinetName}`
                }
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[320px] w-full md:h-[460px]"
                aria-label={
                  locale === "ar"
                    ? "خريطة العيادة"
                    : "Carte du cabinet médical"
                }
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
