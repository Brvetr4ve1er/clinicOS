"use client";

type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (command: string, eventName: string, params?: EventParams) => void;
  }
}

export function trackEvent(name: string, params?: EventParams): void {
  if (typeof window === "undefined") return;
  window.gtag?.("event", name, params);
}

export const Events = {
  whatsappClick: (source: string, extra?: EventParams) =>
    trackEvent("whatsapp_click", { source, ...extra }),
  serviceView: (service: string) =>
    trackEvent("service_view", { service }),
  blogRead: (article: string) =>
    trackEvent("blog_read", { article }),
  languageSwitch: (to: "fr" | "ar") =>
    trackEvent("language_switch", { to }),
  reservationStart: () =>
    trackEvent("reservation_start"),
  reservationSubmit: (service?: string) =>
    trackEvent("reservation_submit", { service: service ?? "unspecified" }),
};
