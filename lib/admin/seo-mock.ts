/**
 * Mock SEO records — one entry per indexable page.
 * Sources: SPEC §I keyword targets + main FR routes.
 */

import { SERVICES_NAV } from "@/lib/constants";
import type { SeoPage } from "./types";

const TITLE_MIN = 35;
const TITLE_MAX = 60;
const DESC_MIN = 110;
const DESC_MAX = 160;

function scoreStatus(title: string, description: string): "ok" | "improve" {
  const tOk = title.length >= TITLE_MIN && title.length <= TITLE_MAX;
  const dOk = description.length >= DESC_MIN && description.length <= DESC_MAX;
  return tOk && dOk ? "ok" : "improve";
}

const SERVICE_META: Record<
  (typeof SERVICES_NAV)[number]["slug"],
  { title: string; description: string; keywords: string[] }
> = {
  diabete: {
    title: "Diabète & glycémie — Dr Cherfia, Constantine",
    description:
      "Prise en charge du diabète type 1 et 2 à Constantine : bilan glycémique, équilibre du traitement, suivi personnalisé par le Dr Brahim Cherfia.",
    keywords: ["suivi diabète type 2", "médecin diabétologue Constantine"],
  },
  "obesite-nutrition": {
    title: "Obésité & nutrition — Dr Cherfia, Constantine",
    description:
      "Approche médicale de l'obésité et du surpoids : bilan métabolique, plan nutritionnel adapté, suivi régulier en cabinet à Constantine.",
    keywords: ["obésité médecin Constantine"],
  },
  thyroide: {
    title: "Thyroïde — Diagnostic et suivi à Constantine",
    description:
      "Bilan thyroïdien complet, diagnostic des dysthyroïdies (hypo, hyper) et suivi personnalisé au cabinet du Dr Cherfia, Constantine.",
    keywords: ["thyroïde Constantine"],
  },
  "maladies-chroniques": {
    title: "Maladies chroniques — Suivi médical Constantine",
    description:
      "Suivi global des maladies chroniques : diabète, hypertension, dyslipidémie. Coordination des examens et prévention au quotidien à Constantine.",
    keywords: ["maladies chroniques Constantine"],
  },
  ecg: {
    title: "ECG Constantine — Électrocardiogramme en cabinet",
    description:
      "ECG réalisé sur place à Constantine pour dépistage et suivi cardio-vasculaire. Interprétation immédiate par le Dr Brahim Cherfia.",
    keywords: ["ECG Constantine"],
  },
  echographie: {
    title: "Échographie Constantine — Cabinet Dr Cherfia",
    description:
      "Échographie thyroïdienne et abdominale en cabinet à Constantine. Diagnostic rapide, explication claire, rapport remis le jour même.",
    keywords: ["échographie Constantine"],
  },
  "suivi-medical": {
    title: "Suivi médical général — Dr Cherfia, Constantine",
    description:
      "Médecine générale et suivi chronique pour adultes à Constantine : bilans, prévention, coordination des soins par le Dr Brahim Cherfia.",
    keywords: ["médecin généraliste Constantine"],
  },
  "consultation-enfants": {
    title: "Consultation enfants — Pédiatrie générale Constantine",
    description:
      "Consultation pédiatrique générale et suivi du diabète infantile au cabinet Dr Cherfia à Constantine. Approche douce et patiente.",
    keywords: ["consultation enfants Constantine"],
  },
};

const _raw: Array<Omit<SeoPage, "status">> = [
  {
    id: "seo-home",
    path: "/",
    labelFr: "Accueil",
    title: "Dr Brahim Cherfia — Diabétologue à Constantine",
    description:
      "Cabinet de diabétologie et médecine générale du Dr Brahim Cherfia à Constantine. Diabète, obésité, thyroïde, ECG, échographie. RDV WhatsApp.",
    keywords: [
      "médecin diabétologue Constantine",
      "cabinet diabète Constantine",
      "diabétologue Constantine Algérie",
    ],
  },
  {
    id: "seo-about",
    path: "/a-propos",
    labelFr: "À propos",
    title: "À propos — Dr Brahim Cherfia, Diabétologue Constantine",
    description:
      "Découvrez le parcours, les certifications et la philosophie de soin du Dr Brahim Cherfia, diabétologue à Constantine depuis plus de 10 ans.",
    keywords: ["Dr Cherfia diabétologue", "parcours médecin Constantine"],
  },
  {
    id: "seo-reservation",
    path: "/reservation",
    labelFr: "Prendre rendez-vous",
    title: "Prendre rendez-vous — Dr Cherfia Constantine",
    description:
      "Réservez votre consultation au cabinet du Dr Brahim Cherfia à Constantine. Prise de RDV simple et rapide via WhatsApp.",
    keywords: ["rendez-vous diabétologue Constantine"],
  },
  {
    id: "seo-blog",
    path: "/blog",
    labelFr: "Blog — Index",
    title: "Blog Éducation Santé — Diabète, nutrition, prévention",
    description:
      "Articles d'éducation santé par le Dr Brahim Cherfia : diabète, nutrition, thyroïde, prévention. Conseils clairs pour mieux vivre au quotidien.",
    keywords: ["blog diabète", "éducation santé Algérie"],
  },
  {
    id: "seo-blog-1",
    path: "/blog/diabete-type-2-comprendre-prevenir-controler",
    labelFr: "Article — Diabète type 2",
    title: "Diabète type 2 : comprendre, prévenir, contrôler",
    description:
      "Tout savoir sur le diabète de type 2 : causes, facteurs de risque en Algérie, objectifs glycémiques, mode de vie, prise en charge.",
    keywords: ["suivi diabète type 2", "diabète type 2 Algérie"],
  },
  {
    id: "seo-blog-2",
    path: "/blog/jeune-ramadan-diabete-guide",
    labelFr: "Article — Ramadan & diabète",
    title: "Jeûne du Ramadan & diabète : guide pratique",
    description:
      "Recommandations IDF-DAR pour jeûner avec un diabète : stratification du risque, adaptation des traitements, signes d'alerte.",
    keywords: ["diabète Ramadan jeûne", "jeûne diabétique"],
  },
  {
    id: "seo-blog-3",
    path: "/blog/obesite-surpoids-approche-medicale",
    labelFr: "Article — Obésité",
    title: "Obésité et surpoids : l'approche médicale",
    description:
      "L'obésité n'est pas une question de volonté. Comprendre l'IMC, l'approche métabolique, et quand consulter un médecin à Constantine.",
    keywords: ["obésité médecin Constantine"],
  },
  ...SERVICES_NAV.map((s) => ({
    id: `seo-svc-${s.slug}`,
    path: `/services/${s.slug}`,
    labelFr: `Service — ${s.titleFr}`,
    title: SERVICE_META[s.slug].title,
    description: SERVICE_META[s.slug].description,
    keywords: SERVICE_META[s.slug].keywords,
  })),
];

export const MOCK_SEO_PAGES: SeoPage[] = _raw.map((p) => ({
  ...p,
  status: scoreStatus(p.title, p.description),
}));

export const SEO_LIMITS = {
  titleMin: TITLE_MIN,
  titleMax: TITLE_MAX,
  descMin: DESC_MIN,
  descMax: DESC_MAX,
};

export const TARGET_KEYWORDS: Array<{ keyword: string; target: string }> = [
  { keyword: "médecin diabétologue Constantine", target: "Accueil" },
  { keyword: "cabinet diabète Constantine", target: "Accueil" },
  { keyword: "diabétologue Constantine Algérie", target: "Accueil" },
  { keyword: "ECG Constantine", target: "/services/ecg" },
  { keyword: "échographie Constantine", target: "/services/echographie" },
  { keyword: "diabète Ramadan jeûne", target: "Article — Ramadan & diabète" },
  { keyword: "obésité médecin Constantine", target: "/services/obesite-nutrition" },
  { keyword: "suivi diabète type 2", target: "Article — Diabète type 2" },
];
