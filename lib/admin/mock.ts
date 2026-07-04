/**
 * Deterministic mock data for the admin dashboard.
 *
 * Important: this module is imported by both server and client components.
 * All randomness is seeded so server and client produce identical output.
 * Dates use a frozen "today" reference rather than `new Date()` so SSR and CSR agree.
 */

import { SERVICES_NAV, type ServiceSlug } from "@/lib/constants";
import type {
  ActivityEvent,
  FunnelStage,
  Patient,
  PatientCondition,
  PatientDocument,
  PatientGrowthPoint,
  Rdv,
  RdvStatus,
  RdvType,
  ServiceBreakdown,
  WeeklyStat,
} from "./types";

// ---------- Seeded PRNG ----------
// Mulberry32: tiny, fast, deterministic.
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rng = mulberry32(20260525);
const rand = () => rng();
const randInt = (min: number, max: number) => Math.floor(rand() * (max - min + 1)) + min;
const pick = <T>(arr: readonly T[]): T => arr[Math.floor(rand() * arr.length)];
const sample = <T>(arr: readonly T[], n: number): T[] => {
  const copy = [...arr];
  const out: T[] = [];
  for (let i = 0; i < n && copy.length > 0; i++) {
    const idx = Math.floor(rand() * copy.length);
    out.push(copy.splice(idx, 1)[0]);
  }
  return out;
};

// ---------- Frozen reference date ----------
// Today (Mon 25 May 2026) per CLAUDE.md context. Hard-coded so SSR and client agree.
export const TODAY = new Date(2026, 4, 25, 10, 0, 0, 0); // month is 0-indexed: 4 = May

function addDays(d: Date, days: number): Date {
  const out = new Date(d);
  out.setDate(out.getDate() + days);
  return out;
}

function startOfDay(d: Date): Date {
  const out = new Date(d);
  out.setHours(0, 0, 0, 0);
  return out;
}

function startOfWeekMonday(d: Date): Date {
  const out = startOfDay(d);
  const jsDay = out.getDay(); // 0..6, Sunday=0
  const offset = (jsDay + 6) % 7; // Monday=0
  out.setDate(out.getDate() - offset);
  return out;
}

function setTime(d: Date, hours: number, minutes: number): Date {
  const out = new Date(d);
  out.setHours(hours, minutes, 0, 0);
  return out;
}

// ---------- Names ----------
const FIRST_NAMES_M = [
  "Karim", "Ahmed", "Nassim", "Yacine", "Mohamed", "Khaled", "Rachid",
  "Salim", "Hicham", "Omar", "Mehdi", "Sofiane", "Bilal", "Adel", "Youcef",
];

const FIRST_NAMES_F = [
  "Fatima", "Samira", "Amel", "Souad", "Leila", "Nadia", "Hanan",
  "Karima", "Yasmine", "Lila", "Houda", "Imane", "Salima", "Wafa", "Aïcha",
];

const LAST_NAMES = [
  "Boudjelal", "Lakhdar", "Khaldi", "Saïdi", "Hamza", "Rabhi", "Mahmoudi",
  "Touati", "Amrani", "Belhadj", "Benkacem", "Cherif", "Dahmani", "Fellah",
  "Guellal", "Haddad", "Idriss", "Larbi", "Meziane", "Ouali",
];

const CITIES = [
  "Constantine", "El Khroub", "Ain Smara", "Ali Mendjeli", "Hamma Bouziane",
  "Didouche Mourad", "Ouled Rahmoune", "Massinissa",
];

// ---------- Conditions ----------
const CONDITIONS: PatientCondition[] = [
  "diabete-t2", "diabete-t2", "diabete-t2", // weight T2 higher
  "diabete-t1",
  "obesite", "obesite",
  "thyroide",
  "hypertension",
  "mixte",
];

export const CONDITION_LABELS_FR: Record<PatientCondition, string> = {
  "diabete-t2": "Diabète type 2",
  "diabete-t1": "Diabète type 1",
  obesite: "Obésité",
  thyroide: "Thyroïde",
  hypertension: "Hypertension",
  mixte: "Suivi mixte",
};

const STATUS_BY_AGE_AND_LASTVISIT = (lastVisitDaysAgo: number | null) => {
  if (lastVisitDaysAgo === null) return "nouveau";
  if (lastVisitDaysAgo <= 30) return "actif";
  if (lastVisitDaysAgo <= 120) return "suivi";
  return "inactif";
};

// ---------- Service mapping ----------
const SERVICE_LABEL_BY_SLUG: Record<ServiceSlug, string> = SERVICES_NAV.reduce(
  (acc, s) => ({ ...acc, [s.slug]: s.titleFr }),
  {} as Record<ServiceSlug, string>
);

// Pseudo-mapping condition → preferred services (so RDVs feel coherent).
const SERVICES_FOR_CONDITION: Record<PatientCondition, ServiceSlug[]> = {
  "diabete-t2": ["diabete", "suivi-medical", "ecg"],
  "diabete-t1": ["diabete", "suivi-medical"],
  obesite: ["obesite-nutrition", "suivi-medical"],
  thyroide: ["thyroide", "echographie"],
  hypertension: ["ecg", "suivi-medical"],
  mixte: ["suivi-medical", "diabete", "ecg", "echographie"],
};

// ---------- Patient generation ----------
const PATIENT_COUNT = 30;

function generatePatient(idx: number): Patient {
  const sex = rand() > 0.5 ? "M" : "F";
  const first = pick(sex === "M" ? FIRST_NAMES_M : FIRST_NAMES_F);
  const last = pick(LAST_NAMES);
  const fullName = `${first} ${last.charAt(0)}.`;
  const initials = `${first[0]}${last[0]}`.toUpperCase();
  const age = randInt(28, 78);
  const condition = pick(CONDITIONS);

  // Phone: +213 6XX XX XX XX
  const phone = `+213 ${randInt(5, 7)}${randInt(10, 99)} ${randInt(10, 99)} ${randInt(10, 99)} ${randInt(10, 99)}`;

  // Created somewhere in last 18 months
  const createdAt = addDays(TODAY, -randInt(7, 540));
  // Last visit: 60% have one, 40% new patients
  const hasVisited = rand() > 0.2;
  const lastVisitDaysAgo = hasVisited ? randInt(2, 200) : null;
  const lastVisitAt = lastVisitDaysAgo === null ? undefined : addDays(TODAY, -lastVisitDaysAgo).toISOString();
  const status = STATUS_BY_AGE_AND_LASTVISIT(lastVisitDaysAgo);

  const city = pick(CITIES);

  return {
    id: `p-${(idx + 1).toString().padStart(3, "0")}`,
    firstName: first,
    lastName: `${last.charAt(0)}.`,
    fullName,
    initials,
    age,
    sex,
    phone,
    email: rand() > 0.4 ? `${first.toLowerCase()}.${last.toLowerCase()}@example.dz` : undefined,
    condition,
    conditionLabelFr: CONDITION_LABELS_FR[condition],
    status,
    city,
    notes:
      rand() > 0.6
        ? `Patient ${age > 60 ? "âgé" : "adulte"}, ${CONDITION_LABELS_FR[condition].toLowerCase()}. Suivi régulier au cabinet.`
        : "",
    createdAt: createdAt.toISOString(),
    lastVisitAt,
    documents: generateDocuments(condition),
  };
}

function generateDocuments(condition: PatientCondition): PatientDocument[] {
  const count = randInt(0, 4);
  const out: PatientDocument[] = [];
  for (let i = 0; i < count; i++) {
    const types: Array<PatientDocument["type"]> =
      condition === "thyroide"
        ? ["bilan", "echographie", "ordonnance"]
        : condition === "hypertension"
        ? ["ecg", "bilan", "ordonnance"]
        : ["ordonnance", "bilan", "compte-rendu"];
    const type = pick(types);
    out.push({
      id: `doc-${randInt(1000, 9999)}-${i}`,
      name:
        type === "ordonnance"
          ? `Ordonnance ${randInt(1, 12)}/2026`
          : type === "bilan"
          ? `Bilan biologique ${randInt(1, 12)}/2026`
          : type === "ecg"
          ? `ECG du ${randInt(1, 28)}/${randInt(1, 12)}/2026`
          : type === "echographie"
          ? `Échographie thyroïdienne ${randInt(1, 12)}/2026`
          : `Compte-rendu consultation`,
      type,
      date: addDays(TODAY, -randInt(15, 300)).toISOString(),
      sizeKb: randInt(120, 2400),
    });
  }
  return out;
}

// Generate patients
const _patients: Patient[] = Array.from({ length: PATIENT_COUNT }, (_, i) => generatePatient(i));

// ---------- RDV generation ----------
const RDV_COUNT = 80;

const STATUS_FOR_TIME = (rdvDate: Date): RdvStatus => {
  const diffDays = (rdvDate.getTime() - TODAY.getTime()) / (1000 * 60 * 60 * 24);
  if (diffDays < -1) {
    // past
    const r = rand();
    if (r < 0.75) return "done";
    if (r < 0.92) return "cancelled";
    return "rescheduled";
  }
  if (diffDays < 0.5) {
    // today
    return rand() > 0.4 ? "confirmed" : "pending";
  }
  if (diffDays < 7) {
    const r = rand();
    if (r < 0.55) return "confirmed";
    if (r < 0.9) return "pending";
    return "rescheduled";
  }
  // far future
  const r = rand();
  if (r < 0.3) return "confirmed";
  if (r < 0.85) return "pending";
  return "rescheduled";
};

const SLOT_HOURS = [9, 9, 10, 10, 11, 11, 13, 14, 14, 15, 15, 16];
const SLOT_MIN = [0, 30, 0, 30, 0, 30, 30, 0, 30, 0, 30, 0];

function pickSlot(): { h: number; m: number } {
  const idx = randInt(0, SLOT_HOURS.length - 1);
  return { h: SLOT_HOURS[idx], m: SLOT_MIN[idx] };
}

function isOpenDay(d: Date): boolean {
  return d.getDay() !== 5; // skip Friday
}

function generateRdv(idx: number, patient: Patient): Rdv {
  // Distribution: 70% past (-84..-1 days), 30% future (1..28 days)
  let date: Date;
  do {
    const past = rand() < 0.7;
    const offsetDays = past ? -randInt(1, 84) : randInt(0, 28);
    const day = addDays(TODAY, offsetDays);
    const slot = pickSlot();
    date = setTime(day, slot.h, slot.m);
  } while (!isOpenDay(date));

  const serviceCandidates = SERVICES_FOR_CONDITION[patient.condition];
  const service = pick(serviceCandidates);
  const type: RdvType = rand() > 0.85 ? "teleconsultation" : "cabinet";
  const status = STATUS_FOR_TIME(date);
  const durationMin = pick([30, 30, 30, 45, 45, 60]);

  // Created 1..30 days before the date (clamped to past)
  const createdLag = randInt(1, 30);
  const createdAt = addDays(date, -createdLag);
  const createdAtFinal = createdAt > TODAY ? addDays(TODAY, -randInt(0, 3)) : createdAt;

  return {
    id: `r-${(idx + 1).toString().padStart(3, "0")}`,
    patientId: patient.id,
    patientName: patient.fullName,
    service,
    serviceLabelFr: SERVICE_LABEL_BY_SLUG[service],
    date: date.toISOString(),
    durationMin,
    type,
    status,
    notes: rand() > 0.7 ? "Premier rendez-vous · prévoir ordonnances précédentes" : undefined,
    createdAt: createdAtFinal.toISOString(),
  };
}

const _rdvs: Rdv[] = [];
for (let i = 0; i < RDV_COUNT; i++) {
  // Bias toward patients with their condition
  const patient = _patients[Math.floor(rand() * _patients.length)];
  _rdvs.push(generateRdv(i, patient));
}

// Sort RDVs by date ascending
_rdvs.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

// ---------- Backfill: lastVisitAt + nextRdvAt + status ----------
for (const p of _patients) {
  const pastDone = _rdvs.filter(
    (r) => r.patientId === p.id && r.status === "done" && new Date(r.date) <= TODAY
  );
  if (pastDone.length > 0) {
    const latest = pastDone[pastDone.length - 1];
    p.lastVisitAt = latest.date;
  }

  const upcoming = _rdvs.find(
    (r) =>
      r.patientId === p.id &&
      (r.status === "confirmed" || r.status === "pending" || r.status === "rescheduled") &&
      new Date(r.date) > TODAY
  );
  if (upcoming) p.nextRdvAt = upcoming.date;

  // Refresh status with backfilled lastVisitAt
  if (p.lastVisitAt) {
    const daysAgo = Math.floor(
      (TODAY.getTime() - new Date(p.lastVisitAt).getTime()) / (1000 * 60 * 60 * 24)
    );
    p.status = STATUS_BY_AGE_AND_LASTVISIT(daysAgo);
  } else if (!p.nextRdvAt) {
    p.status = "nouveau";
  }
}

// ---------- Exports ----------
export const MOCK_PATIENTS: Patient[] = _patients;
export const MOCK_RDVS: Rdv[] = _rdvs;

export function getPatientById(id: string): Patient | undefined {
  return MOCK_PATIENTS.find((p) => p.id === id);
}

export function getRdvById(id: string): Rdv | undefined {
  return MOCK_RDVS.find((r) => r.id === id);
}

export function getRdvsForPatient(patientId: string): Rdv[] {
  return MOCK_RDVS.filter((r) => r.patientId === patientId).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getUpcomingRdvs(limit?: number): Rdv[] {
  const upcoming = MOCK_RDVS.filter(
    (r) => new Date(r.date) > TODAY && (r.status === "confirmed" || r.status === "pending" || r.status === "rescheduled")
  );
  return typeof limit === "number" ? upcoming.slice(0, limit) : upcoming;
}

// ---------- Stats derivation ----------

const FR_MONTHS_SHORT = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

export function getWeeklyRdvCounts(): WeeklyStat[] {
  const out: WeeklyStat[] = [];
  const currentMonday = startOfWeekMonday(TODAY);
  for (let i = 11; i >= 0; i--) {
    const monday = addDays(currentMonday, -i * 7);
    const sunday = addDays(monday, 7);
    const count = MOCK_RDVS.filter((r) => {
      const d = new Date(r.date);
      return d >= monday && d < sunday;
    }).length;
    // Friendly label: S<weekNum>
    const weekNum = getISOWeek(monday);
    out.push({
      weekStart: monday.toISOString(),
      weekLabel: `S${weekNum}`,
      count,
    });
  }
  return out;
}

function getISOWeek(d: Date): number {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  date.setUTCDate(date.getUTCDate() + 4 - (date.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  return Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

export function getServiceBreakdown(): ServiceBreakdown[] {
  const counts = new Map<ServiceSlug, number>();
  for (const s of SERVICES_NAV) counts.set(s.slug, 0);
  for (const r of MOCK_RDVS) {
    counts.set(r.service, (counts.get(r.service) ?? 0) + 1);
  }
  const total = MOCK_RDVS.length || 1;
  return SERVICES_NAV.map((s) => {
    const count = counts.get(s.slug) ?? 0;
    return {
      service: s.slug,
      labelFr: s.titleFr,
      count,
      share: Math.round((count / total) * 100),
    };
  });
}

export function getConversionFunnel(): FunnelStage[] {
  // Mock funnel, sized realistically vs RDV volume.
  const visits = 1240;
  const formStarted = 280;
  const formCompleted = 140;
  const waSent = 96;
  return [
    { key: "visits", labelFr: "Visites du site", count: visits },
    { key: "form_started", labelFr: "Formulaire ouvert", count: formStarted },
    { key: "form_completed", labelFr: "Formulaire complété", count: formCompleted },
    { key: "wa_sent", labelFr: "WhatsApp envoyé", count: waSent },
  ];
}

export function getPatientGrowth(): PatientGrowthPoint[] {
  // 6 months trailing; cumulative + new per month.
  const out: PatientGrowthPoint[] = [];
  const base = 184; // starting total 6 months back
  let total = base;
  for (let i = 5; i >= 0; i--) {
    const month = new Date(TODAY.getFullYear(), TODAY.getMonth() - i, 1);
    const newCount = randInt(6, 18);
    total += newCount;
    out.push({
      month: month.toISOString(),
      monthLabel: FR_MONTHS_SHORT[month.getMonth()],
      total,
      new: newCount,
    });
  }
  return out;
}

export function getKpis() {
  const monday = startOfWeekMonday(TODAY);
  const nextMonday = addDays(monday, 7);
  const rdvThisWeek = MOCK_RDVS.filter((r) => {
    const d = new Date(r.date);
    return d >= monday && d < nextMonday;
  }).length;

  const lastMonday = addDays(monday, -7);
  const rdvLastWeek = MOCK_RDVS.filter((r) => {
    const d = new Date(r.date);
    return d >= lastMonday && d < monday;
  }).length;

  const newPatients30d = MOCK_PATIENTS.filter((p) => {
    const created = new Date(p.createdAt);
    const daysAgo = (TODAY.getTime() - created.getTime()) / (1000 * 60 * 60 * 24);
    return daysAgo <= 30;
  }).length;
  const newPatientsPrev30d = MOCK_PATIENTS.filter((p) => {
    const created = new Date(p.createdAt);
    const daysAgo = (TODAY.getTime() - created.getTime()) / (1000 * 60 * 60 * 24);
    return daysAgo > 30 && daysAgo <= 60;
  }).length;

  const allEligible = MOCK_RDVS.filter((r) => r.status !== "pending");
  const confirmed = MOCK_RDVS.filter((r) => r.status === "confirmed" || r.status === "done").length;
  const confirmationRate = allEligible.length === 0 ? 0 : (confirmed / allEligible.length) * 100;

  const safeDelta = (curr: number, prev: number) => {
    if (prev === 0) return curr > 0 ? 100 : 0;
    return ((curr - prev) / prev) * 100;
  };

  return {
    rdvThisWeek: {
      value: rdvThisWeek,
      deltaPct: safeDelta(rdvThisWeek, rdvLastWeek),
      label: "vs sem. précédente",
    },
    newPatients30d: {
      value: newPatients30d,
      deltaPct: safeDelta(newPatients30d, newPatientsPrev30d),
      label: "vs 30 j précédents",
    },
    confirmationRate: {
      value: Math.round(confirmationRate),
      deltaPct: 4,
      label: "vs sem. précédente",
    },
    googleRating: {
      value: 5.0,
      reviews: 15,
    },
  };
}

// ---------- Activity feed ----------
export function getActivityFeed(limit = 8): ActivityEvent[] {
  const events: ActivityEvent[] = [];
  const recent = [..._rdvs]
    .filter((r) => new Date(r.createdAt) <= TODAY)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 12);

  for (const r of recent) {
    let kind: ActivityEvent["kind"] = "rdv_created";
    let message = `Nouveau RDV — ${r.patientName} · ${r.serviceLabelFr}`;
    if (r.status === "confirmed") {
      kind = "rdv_confirmed";
      message = `RDV confirmé — ${r.patientName}`;
    } else if (r.status === "done") {
      kind = "rdv_done";
      message = `Consultation terminée — ${r.patientName}`;
    } else if (r.status === "cancelled") {
      kind = "rdv_cancelled";
      message = `RDV annulé — ${r.patientName}`;
    }
    events.push({
      id: `evt-${r.id}`,
      kind,
      message,
      date: r.createdAt,
      relatedId: r.id,
    });
  }

  // Sprinkle in a couple of "patient_added" events
  const recentPatients = [..._patients]
    .filter((p) => new Date(p.createdAt) <= TODAY)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4);
  for (const p of recentPatients) {
    events.push({
      id: `evt-pat-${p.id}`,
      kind: "patient_added",
      message: `Nouveau patient ajouté — ${p.fullName}`,
      date: p.createdAt,
      relatedId: p.id,
    });
  }

  events.push({
    id: "evt-art-001",
    kind: "article_published",
    message: "Article publié — « Diabète type 2 : comprendre, prévenir, contrôler »",
    date: addDays(TODAY, -3).toISOString(),
  });

  return events.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, limit);
}
