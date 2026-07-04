/**
 * Date/time formatters specific to admin context.
 * Keeps the admin tone separate from public-facing formatters in lib/utils.ts.
 */

const FR_MONTHS_SHORT = [
  "janv.",
  "févr.",
  "mars",
  "avr.",
  "mai",
  "juin",
  "juil.",
  "août",
  "sept.",
  "oct.",
  "nov.",
  "déc.",
];

const FR_MONTHS_LONG = [
  "janvier",
  "février",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "août",
  "septembre",
  "octobre",
  "novembre",
  "décembre",
];

const FR_DAYS_SHORT = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];
const FR_DAYS_LONG = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];

function pad(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

function toDate(input: Date | string): Date {
  return typeof input === "string" ? new Date(input) : input;
}

/** "lun. 13 mai" */
export function fmtShortDateFr(input: Date | string): string {
  const d = toDate(input);
  return `${FR_DAYS_SHORT[d.getDay()]} ${d.getDate()} ${FR_MONTHS_SHORT[d.getMonth()]}`;
}

/** "lundi 13 mai 2026" */
export function fmtLongDateFr(input: Date | string): string {
  const d = toDate(input);
  return `${FR_DAYS_LONG[d.getDay()]} ${d.getDate()} ${FR_MONTHS_LONG[d.getMonth()]} ${d.getFullYear()}`;
}

/** "13 mai" */
export function fmtDayMonthFr(input: Date | string): string {
  const d = toDate(input);
  return `${d.getDate()} ${FR_MONTHS_SHORT[d.getMonth()]}`;
}

/** "13/05/2026" */
export function fmtNumericDateFr(input: Date | string): string {
  const d = toDate(input);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
}

/** "09:30" */
export function fmtTime(input: Date | string): string {
  const d = toDate(input);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** "lun. 13 mai · 09:30" */
export function fmtDateTimeFr(input: Date | string): string {
  return `${fmtShortDateFr(input)} · ${fmtTime(input)}`;
}

/** Relative time in French: "à l'instant", "il y a 5 min", "il y a 2 h", "il y a 3 j", or short date. */
export function fmtRelativeFr(input: Date | string, base = new Date()): string {
  const d = toDate(input);
  const diffSec = Math.round((base.getTime() - d.getTime()) / 1000);
  const abs = Math.abs(diffSec);
  const future = diffSec < 0;

  if (abs < 45) return "à l'instant";
  if (abs < 60 * 60) {
    const m = Math.round(abs / 60);
    return future ? `dans ${m} min` : `il y a ${m} min`;
  }
  if (abs < 60 * 60 * 24) {
    const h = Math.round(abs / 3600);
    return future ? `dans ${h} h` : `il y a ${h} h`;
  }
  if (abs < 60 * 60 * 24 * 7) {
    const days = Math.round(abs / (3600 * 24));
    return future ? `dans ${days} j` : `il y a ${days} j`;
  }
  return fmtShortDateFr(d);
}

/** Compact integer formatter — "1 234" with non-breaking space. */
export function fmtInt(n: number): string {
  return n.toLocaleString("fr-FR").replace(/ /g, " ");
}

/** Signed percent — "+12 %", "−4 %". */
export function fmtPctSigned(n: number): string {
  const rounded = Math.round(n);
  if (rounded === 0) return "0 %";
  const sign = rounded > 0 ? "+" : "−";
  return `${sign}${Math.abs(rounded)} %`;
}

/** "12 %" */
export function fmtPct(n: number): string {
  return `${Math.round(n)} %`;
}
