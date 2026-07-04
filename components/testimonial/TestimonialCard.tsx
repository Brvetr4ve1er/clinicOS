import * as React from "react";
import { Star, Quote } from "lucide-react";
import { GoogleIcon } from "@/components/ui/icons";
import { type Testimonial } from "@/lib/data/testimonials";
import { cn } from "@/lib/utils";

export interface TestimonialCardProps {
  testimonial: Testimonial;
  locale?: "fr" | "ar";
  className?: string;
}

export function TestimonialCard({
  testimonial,
  locale = "fr",
  className,
}: TestimonialCardProps) {
  const name = locale === "ar" ? testimonial.nameAr : testimonial.nameFr;
  const content = locale === "ar" ? testimonial.contentAr : testimonial.contentFr;

  return (
    <figure
      className={cn(
        "relative flex h-full flex-col gap-4 rounded-2xl bg-card p-6 shadow-sm ring-1 ring-border/60",
        "transition-shadow hover:shadow-md",
        className
      )}
    >
      <Quote
        aria-hidden="true"
        className="absolute right-4 top-4 h-8 w-8 rotate-180 text-primary/15 rtl:left-4 rtl:right-auto rtl:rotate-0"
      />

      <div
        className="flex items-center gap-0.5 text-amber-500"
        aria-label={locale === "ar" ? "5 من 5 نجوم" : "Note : 5 sur 5"}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
        ))}
      </div>

      <blockquote className="flex-1 text-sm leading-relaxed text-foreground/85 pretty">
        “{content}”
      </blockquote>

      <figcaption className="flex items-center justify-between gap-2 border-t border-border pt-3">
        <div>
          <p className="text-sm font-semibold text-foreground">{name}</p>
          <p className="text-xs text-muted-foreground">
            {locale === "ar" ? "مريض" : "Patient"}
          </p>
        </div>
        <div
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2 py-1 text-xs text-muted-foreground"
          title={locale === "ar" ? "تقييم Google" : "Avis Google"}
        >
          <GoogleIcon className="h-3.5 w-3.5" />
          <span>Google</span>
        </div>
      </figcaption>
    </figure>
  );
}
