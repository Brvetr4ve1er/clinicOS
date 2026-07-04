"use client";

/**
 * Tiny client component that syncs <html lang> and <html dir> with the active locale.
 *
 * The root layout (HEAD CHEF) renders <html lang="fr" dir="ltr">. For the AR tree,
 * we keep the server-rendered wrapper at dir="rtl" via the layout div, and this
 * component flips the root <html> attrs on mount so screen readers and CSS that
 * targets html[dir="rtl"] (e.g. globals.css → body font-arabic) work correctly.
 *
 * On unmount (route change back to FR), restores the FR defaults.
 */

import { useEffect } from "react";
import type { Locale } from "@/lib/i18n/locale";
import { isRtl } from "@/lib/i18n/locale";

interface LocaleSyncProps {
  locale: Locale;
}

export function LocaleSync({ locale }: LocaleSyncProps) {
  useEffect(() => {
    if (typeof document === "undefined") return;
    const html = document.documentElement;
    const prevLang = html.lang;
    const prevDir = html.dir;

    html.lang = locale;
    html.dir = isRtl(locale) ? "rtl" : "ltr";

    return () => {
      html.lang = prevLang || "fr";
      html.dir = prevDir || "ltr";
    };
  }, [locale]);

  return null;
}
