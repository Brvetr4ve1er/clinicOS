import * as React from "react";
import {
  Award,
  GraduationCap,
  Globe2,
  Moon,
  Stethoscope,
  HeartPulse,
  type LucideIcon,
} from "lucide-react";
import { CERTIFICATIONS } from "@/lib/data/certifications";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

export interface CertificationListProps {
  locale?: "fr" | "ar";
  variant?: "inline" | "timeline";
  className?: string;
}

/** Per-credential icon — picks a glyph that matches the kind of training. */
const CERT_ICON: Record<string, LucideIcon> = {
  "jms-malek-2024": GraduationCap,
  "idf-easd-2023-2025": Globe2,
  "dar-2023": Moon,
  "medecine-generale-fc": Stethoscope,
  "ecg-echo-fc": HeartPulse,
};

/**
 * Inline: dense list with small bullets — used in TrustSection.
 * Timeline: a real credentials story — vertical evergreen line, per-cert dot
 * with a matching icon, a year badge, and a staggered reveal. Used on About.
 */
export function CertificationList({
  locale = "fr",
  variant = "inline",
  className,
}: CertificationListProps) {
  if (variant === "timeline") {
    return (
      <Reveal
        stagger
        as="ol"
        className={cn("relative space-y-7 ps-10", className)}
      >
        {/* the evergreen spine — fades out at both ends */}
        <span
          aria-hidden="true"
          className="absolute inset-y-1 start-[14px] w-[2px] rounded-full"
          style={{
            background:
              "linear-gradient(to bottom, transparent, hsl(var(--primary) / 0.35) 12%, hsl(var(--primary) / 0.35) 88%, transparent)",
          }}
        />
        {CERTIFICATIONS.map((cert) => {
          const Icon = CERT_ICON[cert.id] ?? Award;
          const description =
            locale === "ar" ? cert.descriptionAr : cert.descriptionFr;
          return (
            <li key={cert.id} className="relative">
              {/* node — icon dot sitting on the spine */}
              <span
                aria-hidden="true"
                className="absolute -start-10 top-0 inline-flex h-[30px] w-[30px] items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground shadow-soft"
              >
                <Icon className="h-[15px] w-[15px]" strokeWidth={2} />
              </span>

              {/* year badge */}
              <span className="inline-flex items-center rounded-pill bg-primary-light px-2.5 py-0.5 font-mono text-[0.7rem] font-medium uppercase tracking-wide text-primary-deep">
                {cert.year}
              </span>

              <h3 className="text-h3 mt-2 text-foreground">
                {locale === "ar" ? cert.titleAr : cert.titleFr}
              </h3>
              <p className="mt-1 text-sm font-medium text-primary/80">
                {cert.issuer}
              </p>
              {description && (
                <p className="mt-2 text-sm leading-relaxed text-foreground/75 pretty">
                  {description}
                </p>
              )}
            </li>
          );
        })}
      </Reveal>
    );
  }

  return (
    <ul className={cn("space-y-3", className)}>
      {CERTIFICATIONS.map((cert) => {
        const Icon = CERT_ICON[cert.id] ?? Award;
        return (
          <li key={cert.id} className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-light text-primary">
              <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div className="text-sm">
              <p className="font-medium text-foreground">
                {locale === "ar" ? cert.titleAr : cert.titleFr}
              </p>
              <p className="text-xs text-muted-foreground">
                {cert.issuer}
                {cert.year ? <> · {cert.year}</> : null}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
