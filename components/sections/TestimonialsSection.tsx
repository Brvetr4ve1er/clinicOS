"use client";

import * as React from "react";
import { ExternalLink } from "lucide-react";
import { LOCATION } from "@/lib/constants";
import { TESTIMONIALS } from "@/lib/data/testimonials";
import { TestimonialCard } from "@/components/testimonial/TestimonialCard";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { MarqueeRow } from "@/components/ui/marquee-row";
import { Reveal } from "@/components/ui/reveal";

export interface TestimonialsSectionProps {
  locale?: "fr" | "ar";
}

export function TestimonialsSection({
  locale = "fr",
}: TestimonialsSectionProps) {
  const eyebrow =
    locale === "ar" ? "آراء Google موثّقة" : "AVIS GOOGLE VÉRIFIÉS";
  const heading =
    locale === "ar" ? "ماذا يقول مرضانا" : "Ce que disent nos patients";
  const sub =
    locale === "ar"
      ? "آراء موثّقة عبر Google Business"
      : "Des retours authentiques, vérifiés sur Google Business.";
  const cta =
    locale === "ar" ? "كل آراء Google" : "Voir tous les avis Google";

  // Row 1 — first 3 testimonials, normal left scroll
  const row1 = TESTIMONIALS.slice(0, 3);
  // Row 2 — last 2 testimonials, reversed
  const row2 = TESTIMONIALS.slice(3);

  return (
    <section className="section section-alt overflow-hidden">
      <div className="container">
        <Reveal>
          <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
            <Eyebrow align="center">{eyebrow}</Eyebrow>
            <h2 className="text-display-section mt-4 balance">{heading}</h2>
            <p className="text-subhead mt-4 mx-auto max-w-xl pretty">{sub}</p>
          </div>
        </Reveal>

        <div className="space-y-4">
          <MarqueeRow speed="slow" pauseOnHover>
            {row1.map((t, i) => (
              <div key={`row1-${i}`} className="w-80 shrink-0">
                <TestimonialCard testimonial={t} locale={locale} />
              </div>
            ))}
          </MarqueeRow>
          <MarqueeRow reverse speed="slow" pauseOnHover>
            {row2.map((t, i) => (
              <div key={`row2-${i}`} className="w-80 shrink-0">
                <TestimonialCard testimonial={t} locale={locale} />
              </div>
            ))}
          </MarqueeRow>
        </div>

        <div className="mt-10 text-center">
          <Button asChild variant="outline" size="md">
            <a
              href={LOCATION.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {cta}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
