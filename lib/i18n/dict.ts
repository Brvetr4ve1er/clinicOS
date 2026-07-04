/**
 * Lightweight i18n dictionary loader (SERVER ONLY).
 * Each locale has flat-key JSON files under /locales/<locale>/.
 * Station D owns the JSON files. Stations A/B/C consume `getDict(locale)`.
 *
 * Primitives (Locale type, isRtl, dir) live in ./locale and are safe for client+server.
 */

import "server-only";

export type { Locale } from "./locale";
export { LOCALES, DEFAULT_LOCALE, isRtl, dir } from "./locale";
import type { Locale } from "./locale";

export type Dict = Record<string, string | Record<string, string>>;

const cache = new Map<Locale, Dict>();

async function loadNamespace(locale: Locale, ns: string): Promise<Dict> {
  try {
    const mod = await import(`@/locales/${locale}/${ns}.json`);
    return mod.default as Dict;
  } catch {
    return {};
  }
}

export async function getDict(locale: Locale): Promise<Dict> {
  if (cache.has(locale)) return cache.get(locale)!;
  const namespaces = ["common", "services", "reservation", "blog", "about"];
  const parts = await Promise.all(namespaces.map((ns) => loadNamespace(locale, ns)));
  const merged: Dict = {};
  for (const part of parts) Object.assign(merged, part);
  cache.set(locale, merged);
  return merged;
}

export function t(dict: Dict, key: string, fallback?: string): string {
  const v = dict[key];
  if (typeof v === "string") return v;
  return fallback ?? key;
}
