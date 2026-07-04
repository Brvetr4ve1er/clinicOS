import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustStripSection } from "@/components/sections/TrustStripSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ReservationSection } from "@/components/sections/ReservationSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { BlogTeaser } from "@/components/blog/BlogTeaser";

export const metadata: Metadata = {
  title: "Diabétologue & Médecine Générale à Constantine",
  description:
    "Cabinet du Dr Brahim Cherfia à Constantine : diabète, obésité, thyroïde, ECG, échographie. +10 ans d'expérience, 5★ Google. Prenez RDV sur WhatsApp.",
  alternates: {
    canonical: `${SITE.url}/`,
    languages: {
      fr: `${SITE.url}/`,
      ar: `${SITE.url}/ar`,
    },
  },
  openGraph: {
    title: "Dr Brahim Cherfia — Diabétologue à Constantine",
    description:
      "Diabète, obésité, thyroïde, suivi chronique. Prenez rendez-vous sur WhatsApp.",
    url: `${SITE.url}/`,
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection locale="fr" />
      <TrustStripSection locale="fr" />
      <ServicesSection locale="fr" />
      <TrustSection locale="fr" />
      <TestimonialsSection locale="fr" />
      <ReservationSection locale="fr" />
      <LocationSection locale="fr" />
      <BlogTeaser locale="fr" />
    </>
  );
}
