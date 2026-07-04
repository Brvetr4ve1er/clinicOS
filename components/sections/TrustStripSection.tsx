import * as React from "react";
import { Clock, Star, Award, MessageCircle, type LucideIcon } from "lucide-react";
import { CountUp } from "@/components/ui/count-up";

export interface TrustStripSectionProps {
  locale?: "fr" | "ar";
}

interface StripItem {
  /** Animated numeric value, or null for a text-only stat. */
  countTo: number | null;
  prefix?: string;
  suffix?: string;
  value?: string;
  label: string;
  icon: LucideIcon;
}

const ITEMS: Record<"fr" | "ar", StripItem[]> = {
  fr: [
    { countTo: 10, prefix: "+", suffix: " ans", label: "D'expérience", icon: Clock },
    { countTo: 5, suffix: " ★", label: "Note Google · 15 avis", icon: Star },
    { countTo: null, value: "IDF / EASD", label: "Certifié", icon: Award },
    { countTo: null, value: "24/7", label: "Suivi WhatsApp", icon: MessageCircle },
  ],
  ar: [
    { countTo: 10, prefix: "+", suffix: " سنوات", label: "خبرة", icon: Clock },
    { countTo: 5, suffix: " ★", label: "تقييم Google · 15 رأياً", icon: Star },
    { countTo: null, value: "IDF / EASD", label: "معتمد", icon: Award },
    { countTo: null, value: "24/7", label: "متابعة عبر واتساب", icon: MessageCircle },
  ],
};

export function TrustStripSection({ locale = "fr" }: TrustStripSectionProps) {
  const items = ITEMS[locale];

  return (
    <section className="border-y border-primary/10 bg-primary/5 py-7 md:py-9">
      <div className="container">
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {items.map((item) => (
            <li
              key={item.label}
              className="flex flex-col items-center gap-1.5 text-center"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                <item.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="font-display text-xl font-bold text-foreground md:text-2xl">
                {item.countTo !== null ? (
                  <CountUp
                    end={item.countTo}
                    prefix={item.prefix}
                    suffix={item.suffix}
                    locale={locale}
                  />
                ) : (
                  item.value
                )}
              </span>
              <span className="text-xs text-muted-foreground md:text-sm">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
