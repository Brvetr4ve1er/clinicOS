import * as React from "react";
import * as Lucide from "lucide-react";
import { type Service } from "@/lib/data/services";
import { BentoCard } from "@/components/ui/bento-card";

export interface ServiceCardProps {
  service: Service;
  locale?: "fr" | "ar";
  className?: string;
}

export function ServiceCard({
  service,
  locale = "fr",
  className,
}: ServiceCardProps) {
  const Icon =
    (Lucide as unknown as Record<string, React.FC<{ className?: string }>>)[
      service.icon
    ] ?? Lucide.Activity;

  const title = locale === "ar" ? service.titleAr : service.titleFr;
  const summary = locale === "ar" ? service.summaryAr : service.summaryFr;
  const prefix = locale === "ar" ? "/ar" : "";

  return (
    <BentoCard
      title={title}
      description={summary}
      icon={<Icon className="h-5 w-5" />}
      tint={service.color}
      href={`${prefix}/services/${service.slug}`}
      locale={locale}
      className={className}
    />
  );
}
