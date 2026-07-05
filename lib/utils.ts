import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Prefix an app-absolute path (e.g. "/images/blog/foo.svg") with basePath so
 * it resolves under GitHub Pages subpath deploys (/clinicOS/...).
 *
 * Reads NEXT_PUBLIC_BASE_PATH at build time. Returns the input unchanged on
 * root deploys (Vercel/root domain) and safely no-ops on absolute URLs.
 *
 * Only needed for raw <img src>, <link href>, CSS url(), and fetch() —
 * Next handles <Link>, next/image, and next/font automatically.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(path: string): string {
  if (!path) return path;
  if (/^(https?:)?\/\//.test(path)) return path;    // absolute URL untouched
  if (path.startsWith("data:") || path.startsWith("mailto:") || path.startsWith("tel:")) return path;
  if (!BASE_PATH) return path;
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${p}`;
}

export function formatDateFr(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export function formatDateAr(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("ar-DZ", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export function readingTime(text: string, wpm = 200): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / wpm));
}

export function slugify(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
