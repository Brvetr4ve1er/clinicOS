import * as React from "react";
import Link from "next/link";
import { DoctorAvatar } from "@/components/doctor/DoctorAvatar";
import { Card } from "@/components/ui/card";
import { DOCTOR, LOCATION } from "@/lib/constants";

export interface AuthorBioProps {
  locale?: "fr" | "ar";
  className?: string;
}

const COPY = {
  fr: {
    name: DOCTOR.fullName,
    role: `${DOCTOR.title.fr} — ${LOCATION.region}`,
    bio: "Plus de 10 ans d'expérience en diabétologie et médecine générale à Constantine. Certifications IDF/EASD et DAR. J'accompagne mes patients dans la durée, avec une approche centrée sur l'écoute et l'éducation thérapeutique.",
    aboutLink: "En savoir plus",
    aboutHref: "/a-propos",
  },
  ar: {
    name: "د. إبراهيم شرفية",
    role: `${DOCTOR.title.ar} — قسنطينة`,
    bio: "أكثر من 10 سنوات من الخبرة في طب السكري والطب العام في قسنطينة. شهادات IDF/EASD وDAR. أرافق مرضاي على المدى الطويل، بمقاربة محورها الإصغاء والتثقيف العلاجي.",
    aboutLink: "اعرف أكثر",
    aboutHref: "/ar/a-propos",
  },
} as const;

export function AuthorBio({ locale = "fr", className }: AuthorBioProps) {
  const c = COPY[locale];

  return (
    <Card
      className={`flex flex-col items-start gap-5 p-6 sm:flex-row sm:items-center sm:gap-6 ${className ?? ""}`}
    >
      <DoctorAvatar size="md" />
      <div className="flex-1 space-y-2">
        <div>
          <h3 className="font-display text-lg font-semibold leading-tight text-foreground">
            {c.name}
          </h3>
          <p className="text-sm text-muted-foreground">{c.role}</p>
        </div>
        <p className="text-sm text-foreground/80 leading-relaxed">{c.bio}</p>
        <Link
          href={c.aboutHref}
          className="inline-block text-sm font-semibold text-primary transition-colors hover:text-accent"
        >
          {c.aboutLink} →
        </Link>
      </div>
    </Card>
  );
}
