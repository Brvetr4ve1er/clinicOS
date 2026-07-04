/**
 * Admin-side blog drafts. Independent from Station B's public posts —
 * this is the editor surface for the doctor to manage articles.
 */

import type { BlogDraft } from "./types";

export const MOCK_BLOG_DRAFTS: BlogDraft[] = [
  {
    id: "blog-001",
    title: "Diabète type 2 : comprendre, prévenir, contrôler",
    slug: "diabete-type-2-comprendre-prevenir-controler",
    category: "Diabète",
    excerpt:
      "Le diabète de type 2 reste le plus fréquent en Algérie. Comprendre ses mécanismes, ses facteurs de risque et ses objectifs glycémiques est la première étape vers un contrôle durable.",
    coverImage: "/images/blog/diabete-type-2.jpg",
    body: `## Qu'est-ce que le diabète de type 2 ?

Le diabète de type 2 est une maladie chronique caractérisée par une résistance progressive de l'organisme à l'insuline, accompagnée d'un dysfonctionnement des cellules bêta du pancréas. Contrairement au type 1, il apparaît généralement à l'âge adulte et évolue silencieusement pendant des années.

## Les facteurs de risque en Algérie

L'urbanisation rapide, la sédentarité et les changements alimentaires expliquent la progression du diabète en Algérie. Les facteurs principaux :

- Antécédents familiaux
- Surpoids ou obésité abdominale
- Sédentarité prolongée
- Hypertension artérielle
- Dyslipidémie

## Objectifs glycémiques

L'objectif d'HbA1c se situe généralement entre 6,5 % et 7 %, à individualiser selon l'âge, les comorbidités et le risque d'hypoglycémie.

## Changements de mode de vie

Une activité physique régulière (30 min/jour), une alimentation équilibrée pauvre en sucres rapides, et une perte de poids modérée (5–10 %) suffisent souvent à améliorer significativement l'équilibre glycémique.

## Quand consulter ?

Toute soif intense, polyurie, fatigue persistante ou flou visuel inexpliqué doit motiver une glycémie à jeun.`,
    status: "published",
    date: "2026-05-22",
    readingTime: 6,
    views: 1240,
    authorName: "Dr Brahim Cherfia",
  },
  {
    id: "blog-002",
    title: "Jeûne du Ramadan & diabète : guide pratique",
    slug: "jeune-ramadan-diabete-guide",
    category: "Diabète",
    excerpt:
      "Le jeûne du Ramadan demande une préparation médicale rigoureuse pour les patients diabétiques. Recommandations IDF-DAR, adaptation des traitements et signes d'alerte.",
    coverImage: "/images/blog/ramadan-diabete.jpg",
    body: `## Le jeûne et le diabète

Pour un patient diabétique, jeûner pendant le Ramadan implique des modifications physiologiques importantes : variations glycémiques, déshydratation, fatigue. Une consultation pré-Ramadan est essentielle.

## Recommandations IDF-DAR

L'International Diabetes Federation et la Diabetes and Ramadan Alliance recommandent une stratification du risque en quatre catégories : très élevé, élevé, modéré, faible.

## Stratification du risque

Sont à risque très élevé : diabète mal contrôlé, hypoglycémies fréquentes, insuffisance rénale, grossesse. Ces patients ne devraient pas jeûner.

## Adaptation des traitements

- Metformine : maintenir, répartir matin (Iftar) et soir (S'hour)
- Sulfonylurées : réduire la dose, surveiller hypoglycémies
- Insuline : adaptation individualisée

## Signes d'alerte

Hypoglycémie (< 0,70 g/L) ou hyperglycémie (> 3 g/L) imposent la rupture immédiate du jeûne.`,
    status: "published",
    date: "2026-04-10",
    readingTime: 8,
    views: 2106,
    authorName: "Dr Brahim Cherfia",
  },
  {
    id: "blog-003",
    title: "Obésité et surpoids : l'approche médicale",
    slug: "obesite-surpoids-approche-medicale",
    category: "Nutrition",
    excerpt:
      "L'obésité n'est pas une question de volonté. C'est une maladie chronique, métabolique, qui demande un accompagnement médical structuré.",
    coverImage: "/images/blog/obesite.jpg",
    body: `## L'obésité n'est pas une question de volonté

La science médicale est claire : l'obésité résulte d'une interaction complexe entre génétique, environnement, hormones et comportement. La réduire à un manque de volonté est inexact et culpabilisant.

## L'IMC en contexte algérien

L'IMC reste un outil de dépistage, à interpréter avec le tour de taille pour évaluer l'obésité abdominale, plus fréquente dans la population algérienne.

## L'approche métabolique

Bilan complet : glycémie, HbA1c, bilan lipidique, fonction hépatique, vitamine D. Recherche d'apnées du sommeil. Évaluation cardio-vasculaire.

## Quand consulter un médecin ?

Dès que l'IMC dépasse 25 avec un tour de taille élevé (> 94 cm homme, > 80 cm femme), ou en présence de comorbidités.`,
    status: "published",
    date: "2026-03-15",
    readingTime: 5,
    views: 890,
    authorName: "Dr Brahim Cherfia",
  },
  {
    id: "blog-004",
    title: "Dépistage de la thyroïde : pourquoi et quand ?",
    slug: "depistage-thyroide-pourquoi-quand",
    category: "Thyroïde",
    excerpt:
      "Fatigue inexpliquée, prise de poids, frilosité ? La thyroïde mérite parfois un bilan simple. Quand le demander et comment l'interpréter.",
    coverImage: "/images/blog/thyroide.jpg",
    body: `## Pourquoi dépister la thyroïde ?

Brouillon en cours de rédaction. Couvre les symptômes d'hypothyroïdie et d'hyperthyroïdie, l'intérêt du TSH, et la place de l'échographie thyroïdienne.`,
    status: "draft",
    date: "2026-05-18",
    readingTime: 4,
    views: 0,
    authorName: "Dr Brahim Cherfia",
  },
  {
    id: "blog-005",
    title: "Hypertension artérielle : les bons réflexes",
    slug: "hypertension-arterielle-bons-reflexes",
    category: "Prévention",
    excerpt:
      "Mesurer correctement sa tension, adapter son alimentation, comprendre les traitements : les fondamentaux pour vivre avec une HTA.",
    coverImage: "/images/blog/hypertension.jpg",
    body: `## Les bons réflexes face à l'HTA

Brouillon en cours. Aborde la prise correcte de la tension, la diététique méditerranéenne, les classes de médicaments.`,
    status: "draft",
    date: "2026-05-20",
    readingTime: 5,
    views: 0,
    authorName: "Dr Brahim Cherfia",
  },
];

export function getBlogDraftBySlug(slug: string): BlogDraft | undefined {
  return MOCK_BLOG_DRAFTS.find((b) => b.slug === slug);
}

export const BLOG_CATEGORIES: BlogDraft["category"][] = ["Diabète", "Nutrition", "Thyroïde", "Prévention"];
