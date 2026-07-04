/**
 * Type system for the admin dashboard.
 * Phase 1: pure UI over mock data — these contracts are designed so a real backend can be wired later.
 */

import type { ServiceSlug } from "@/lib/constants";

export type RdvStatus = "pending" | "confirmed" | "rescheduled" | "done" | "cancelled";

export type RdvType = "cabinet" | "teleconsultation";

export type PatientCondition =
  | "diabete-t2"
  | "diabete-t1"
  | "obesite"
  | "thyroide"
  | "hypertension"
  | "mixte";

export type PatientStatus = "actif" | "suivi" | "inactif" | "nouveau";

export type Sex = "M" | "F";

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  initials: string;
  age: number;
  sex: Sex;
  phone: string;
  email?: string;
  condition: PatientCondition;
  conditionLabelFr: string;
  status: PatientStatus;
  city: string;
  notes: string;
  createdAt: string; // ISO
  lastVisitAt?: string; // ISO
  nextRdvAt?: string; // ISO
  documents: PatientDocument[];
}

export interface PatientDocument {
  id: string;
  name: string;
  type: "ordonnance" | "bilan" | "compte-rendu" | "ecg" | "echographie" | "autre";
  date: string; // ISO
  sizeKb: number;
}

export interface Rdv {
  id: string;
  patientId: string;
  patientName: string;
  service: ServiceSlug;
  serviceLabelFr: string;
  date: string; // ISO datetime
  durationMin: number;
  type: RdvType;
  status: RdvStatus;
  notes?: string;
  createdAt: string; // ISO
}

export interface SeoPage {
  id: string;
  path: string;
  labelFr: string;
  title: string;
  description: string;
  keywords?: string[];
  /** Computed: based on lengths. */
  status: "ok" | "improve";
}

export type BlogStatus = "draft" | "published";
export type BlogCategory = "Diabète" | "Nutrition" | "Thyroïde" | "Prévention";

export interface BlogDraft {
  id: string;
  title: string;
  slug: string;
  category: BlogCategory;
  excerpt: string;
  coverImage: string;
  body: string; // MDX source
  status: BlogStatus;
  date: string; // ISO
  readingTime: number;
  views: number;
  authorName: string;
}

export interface KpiTrend {
  /** Signed percent vs previous comparable window. */
  deltaPct: number;
  /** Friendly window label, e.g. "vs sem. précédente". */
  label: string;
}

export interface WeeklyStat {
  weekStart: string; // ISO, Monday of the week
  weekLabel: string; // e.g. "S12"
  count: number;
}

export interface ServiceBreakdown {
  service: ServiceSlug;
  labelFr: string;
  share: number; // 0..100
  count: number;
}

export interface FunnelStage {
  key: string;
  labelFr: string;
  count: number;
}

export interface PatientGrowthPoint {
  month: string; // ISO of first of month
  monthLabel: string; // e.g. "Déc."
  total: number;
  new: number;
}

export interface ActivityEvent {
  id: string;
  kind: "rdv_created" | "rdv_confirmed" | "rdv_done" | "rdv_cancelled" | "patient_added" | "article_published";
  message: string;
  date: string; // ISO
  relatedId?: string;
}
