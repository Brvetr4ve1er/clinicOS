/**
 * Arabic homepage. Mirrors (fr)/page.tsx by composing the same Station A
 * section components with locale="ar".
 */

import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustStripSection } from "@/components/sections/TrustStripSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ReservationSection } from "@/components/sections/ReservationSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { BlogTeaser } from "@/components/sections/BlogTeaser";
import { PhysicianSchema } from "@/components/seo/PhysicianSchema";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { buildHomeMetadata } from "@/components/seo/metadata";

export const metadata: Metadata = buildHomeMetadata("ar");

export default function ArHomePage() {
  return (
    <>
      <PhysicianSchema locale="ar" />
      <BreadcrumbSchema
        items={[{ name: "الرئيسية", url: "/ar" }]}
      />
      <HeroSection locale="ar" />
      <TrustStripSection locale="ar" />
      <ServicesSection locale="ar" />
      <TrustSection locale="ar" />
      <TestimonialsSection locale="ar" />
      <ReservationSection locale="ar" />
      <LocationSection locale="ar" />
      <BlogTeaser locale="ar" />
    </>
  );
}
