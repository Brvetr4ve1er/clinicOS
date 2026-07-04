import { HOURS, type DayKey } from "@/lib/constants";

const DAY_ORDER: DayKey[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

const FR_LABELS: Record<DayKey, string> = {
  monday: "Lundi",
  tuesday: "Mardi",
  wednesday: "Mercredi",
  thursday: "Jeudi",
  friday: "Vendredi",
  saturday: "Samedi",
  sunday: "Dimanche",
};

const AR_LABELS: Record<DayKey, string> = {
  monday: "الإثنين",
  tuesday: "الثلاثاء",
  wednesday: "الأربعاء",
  thursday: "الخميس",
  friday: "الجمعة",
  saturday: "السبت",
  sunday: "الأحد",
};

const SCHEMA_DAY_CODES: Record<DayKey, string> = {
  monday: "Mo",
  tuesday: "Tu",
  wednesday: "We",
  thursday: "Th",
  friday: "Fr",
  saturday: "Sa",
  sunday: "Su",
};

export function isOpenNow(date = new Date()): boolean {
  const day = DAY_ORDER[(date.getDay() + 6) % 7]; // JS Sunday=0 → align to monday-first
  const slot = HOURS[day];
  if (!slot) return false;
  const now = date.getHours() * 60 + date.getMinutes();
  const open = parseHM(slot.open);
  const close = parseHM(slot.close);
  return now >= open && now < close;
}

export function getHoursForDay(day: DayKey, locale: "fr" | "ar" = "fr") {
  const slot = HOURS[day];
  if (!slot) {
    return {
      label: locale === "ar" ? AR_LABELS[day] : FR_LABELS[day],
      hours: locale === "ar" ? "مغلق" : "Fermé",
      isClosed: true,
    };
  }
  const open = locale === "ar" ? toArabicDigits(slot.open) : slot.open;
  const close = locale === "ar" ? toArabicDigits(slot.close) : slot.close;
  return {
    label: locale === "ar" ? AR_LABELS[day] : FR_LABELS[day],
    hours: locale === "ar" ? `${open} → ${close}` : `${open} → ${close}`,
    isClosed: false,
  };
}

export function getAllHours(locale: "fr" | "ar" = "fr") {
  return DAY_ORDER.map((d) => ({ day: d, ...getHoursForDay(d, locale) }));
}

/** Schema.org openingHours format. */
export function getSchemaOpeningHours(): string[] {
  const groups = new Map<string, DayKey[]>();
  for (const day of DAY_ORDER) {
    const slot = HOURS[day];
    if (!slot) continue;
    const key = `${slot.open}-${slot.close}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(day);
  }
  return Array.from(groups.entries()).map(([range, days]) => {
    const codes = days.map((d) => SCHEMA_DAY_CODES[d]).join(",");
    return `${codes} ${range.replace("-", "-")}`;
  });
}

/** Grouped hours summary used in footer/contact blocks. */
export function getGroupedHoursSummary(locale: "fr" | "ar" = "fr") {
  const out: { label: string; hours: string }[] = [];
  // Phase 1 spec layout: Mon-Wed-Sat-Sun group, Thursday alone, Friday closed
  const main = "09:00 → 16:30";
  const thu = "09:00 → 13:00";
  const closed = locale === "ar" ? "مغلق" : "Fermé";

  if (locale === "ar") {
    out.push({ label: "الإثنين، الثلاثاء، الأربعاء، السبت، الأحد", hours: toArabicDigits(main) });
    out.push({ label: "الخميس", hours: toArabicDigits(thu) });
    out.push({ label: "الجمعة", hours: closed });
  } else {
    out.push({ label: "Lun, Mar, Mer, Sam, Dim", hours: main });
    out.push({ label: "Jeudi", hours: thu });
    out.push({ label: "Vendredi", hours: closed });
  }
  return out;
}

function parseHM(s: string): number {
  const [h, m] = s.split(":").map(Number);
  return h * 60 + m;
}

function toArabicDigits(s: string): string {
  const map: Record<string, string> = {
    "0": "٠",
    "1": "١",
    "2": "٢",
    "3": "٣",
    "4": "٤",
    "5": "٥",
    "6": "٦",
    "7": "٧",
    "8": "٨",
    "9": "٩",
  };
  return s.replace(/[0-9]/g, (d) => map[d] ?? d);
}
