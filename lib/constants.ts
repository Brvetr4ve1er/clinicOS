/**
 * Single source of truth for cabinet data — verified per Phase 1 spec §1.2.
 * Every component, schema-org block, footer, and contact CTA reads from here.
 */

export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.drcherfia.dz",
  name: "Dr Brahim Cherfia — Omni-Diabétologie",
  shortName: "Dr Cherfia",
  brand: "Omni-Diabétologie",
  tagline: {
    fr: "Votre santé, notre priorité.",
    ar: "صحتك، أولويتنا.",
  },
  copyright: "© 2026 Dr Brahim Cherfia — Omni-Diabétologie",
} as const;

export const DOCTOR = {
  fullName: "Dr Brahim Cherfia",
  title: {
    fr: "Diabétologue & Médecine Générale",
    ar: "طبيب السكري والطب العام",
  },
  cabinetNameFr:
    "Cabinet de Diabétologie et Médecine Générale Dr CHERFIA B",
  cabinetNameAr:
    "عيادة الدكتور شرفية إبراهيم للسكري و الفحوصات العامة",
  experienceYears: 10,
  googleReviews: 15,
  googleRating: 5,
} as const;

export const CONTACT = {
  phone: "+213 562 31 29 35",
  phoneCompact: "+213562312935",
  phoneWhatsApp: "213562312935", // wa.me format — no + no spaces
  emailPrimary: "cherfia.brahim@gmail.com",
  emailSecondary: "dr.cherfia@gmail.com",
} as const;

export const LOCATION = {
  city: "El Khroub",
  region: "Constantine",
  country: "Algérie",
  countryAr: "الجزائر",
  countryCode: "DZ",
  fullAddressFr: "El Khroub, Constantine, Algérie",
  fullAddressAr: "الخروب، قسنطينة، الجزائر",
  coordinates: {
    lat: 36.230384,
    lng: 6.576971,
  },
  googleMapsCid: "15537322238424628665",
  googleMapsUrl: "https://maps.google.com/?cid=15537322238424628665",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=36.230384,6.576971&z=15&output=embed",
} as const;

export const SOCIAL = {
  facebook: "https://www.facebook.com/Dr.B.Cherfia",
  facebookFollowers: 12912,
} as const;

export type DayKey =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export const HOURS: Record<DayKey, { open: string; close: string } | null> = {
  monday:    { open: "09:00", close: "16:30" },
  tuesday:   { open: "09:00", close: "16:30" },
  wednesday: { open: "09:00", close: "16:30" },
  thursday:  { open: "09:00", close: "13:00" },
  friday:    null, // closed
  saturday:  { open: "09:00", close: "16:30" },
  sunday:    { open: "09:00", close: "16:30" },
};

export const NAV_LINKS = [
  { key: "services",   href: "/services",    labelFr: "Services",    labelAr: "الخدمات" },
  // V3 pending — data (lib/data/conditions.ts) + illustrations exist, routes not built yet.
  // Re-enable once app/(fr)/conditions/** and app/(fr)/ressources/** ship.
  // { key: "conditions", href: "/conditions",  labelFr: "Conditions",  labelAr: "الحالات" },
  // { key: "ressources", href: "/ressources",  labelFr: "Ressources",  labelAr: "موارد" },
  { key: "about",      href: "/a-propos",    labelFr: "À propos",    labelAr: "نبذة عنا" },
  { key: "blog",       href: "/blog",        labelFr: "Blog",        labelAr: "المدونة" },
  { key: "contact",    href: "/reservation", labelFr: "Contact",     labelAr: "اتصل بنا" },
] as const;

export const SERVICES_NAV = [
  { slug: "diabete",              titleFr: "Diabète & Glycémie",      titleAr: "السكري ونسبة الجلوكوز" },
  { slug: "obesite-nutrition",    titleFr: "Obésité & Nutrition",     titleAr: "السمنة والتغذية" },
  { slug: "thyroide",             titleFr: "Thyroïde",                titleAr: "الغدة الدرقية" },
  { slug: "maladies-chroniques",  titleFr: "Maladies chroniques",     titleAr: "الأمراض المزمنة" },
  { slug: "ecg",                  titleFr: "ECG & Cardiologie",       titleAr: "تخطيط القلب" },
  { slug: "echographie",          titleFr: "Échographie",             titleAr: "التصوير بالموجات" },
  { slug: "suivi-medical",        titleFr: "Suivi médical général",   titleAr: "المتابعة الطبية" },
  { slug: "consultation-enfants", titleFr: "Pédiatrie générale",      titleAr: "طب الأطفال" },
] as const;

export type ServiceSlug = (typeof SERVICES_NAV)[number]["slug"];
