"use client";

import * as React from "react";
import { buildReservationWhatsApp } from "@/lib/utils/whatsapp";
import { Events } from "@/lib/utils/analytics";
import { WhatsAppIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export interface WhatsAppButtonProps {
  locale?: "fr" | "ar";
  className?: string;
}

/**
 * Sticky fixed-bottom-right (RTL: left). Pulse-glow animation, opens
 * a basic reservation deep link and emits the sticky_button analytics event.
 */
export function WhatsAppButton({ locale = "fr", className }: WhatsAppButtonProps) {
  const href = React.useMemo(
    () => buildReservationWhatsApp({ firstName: "", locale }),
    [locale]
  );

  const label =
    locale === "ar" ? "تواصل عبر واتساب" : "Discuter sur WhatsApp";

  const handleClick = React.useCallback(() => {
    Events.whatsappClick("sticky_button");
  }, []);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onClick={handleClick}
      className={cn(
        "fixed bottom-6 right-6 z-40 rtl:right-auto rtl:left-6",
        "inline-flex h-14 w-14 md:h-16 md:w-16 items-center justify-center rounded-pill",
        // Verdant: booking action wears the terracotta accent
        "bg-accent text-accent-foreground shadow-accent ring-1 ring-white/30",
        "hover:bg-accent-deep hover:scale-105",
        "transition-all duration-300 animate-pulse-glow",
        "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/40",
        className
      )}
    >
      <WhatsAppIcon className="h-7 w-7 md:h-8 md:w-8" />
      <span className="sr-only">{label}</span>
    </a>
  );
}
