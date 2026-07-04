/**
 * Locale primitives — safe for client AND server.
 * No filesystem, no server-only imports — use this in any component.
 */

export type Locale = "fr" | "ar";
export const LOCALES: Locale[] = ["fr", "ar"];
export const DEFAULT_LOCALE: Locale = "fr";

export function isRtl(locale: Locale): boolean {
  return locale === "ar";
}

export function dir(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}
