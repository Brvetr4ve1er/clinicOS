/**
 * Generates branded SVG cover backgrounds for blog articles.
 *
 * One-off authoring tool (NOT part of the build). Run with:
 *   node scripts/generate-blog-covers.mjs
 *
 * Output: public/images/blog/<slug>.svg + fallback.svg
 *
 * Design: Verdant language. Evergreen/mint gradients per category, concentric
 * ring-arches (echo of <RingArch>), a large faint medical motif, and the
 * Omni-Diabétologie wordmark. Terracotta is intentionally NEVER used —
 * it is reserved for booking CTAs only.
 */

import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, "..", "public", "images", "blog");

const W = 1200;
const H = 630;

/** Brand palette — evergreen / mint family only. */
const PALETTES = {
  // Diabète — core evergreen
  Diabète: { a: "#0F3D38", b: "#15514A", c: "#2A7D6F", glyph: "#FFFFFF", motif: "drop" },
  // Nutrition — warmer mint-green
  Nutrition: { a: "#16463F", b: "#1E6B57", c: "#3E9476", glyph: "#FFFFFF", motif: "leaf" },
  // Thyroïde — cool teal
  Thyroïde: { a: "#123F40", b: "#1A5D5E", c: "#33888A", glyph: "#FFFFFF", motif: "butterfly" },
  // Prévention — deep evergreen
  Prévention: { a: "#0E3631", b: "#184B43", c: "#2C7565", glyph: "#FFFFFF", motif: "shield" },
};

/** slug -> category (the SVG cover tint follows the article's category). */
const COVERS = [
  // existing 3
  { slug: "diabete-type-2-comprendre-prevenir-controler", category: "Diabète", label: "Diabète de type 2" },
  { slug: "jeune-ramadan-diabete-guide", category: "Diabète", label: "Ramadan & diabète" },
  { slug: "obesite-surpoids-approche-medicale", category: "Nutrition", label: "Obésité & nutrition" },
  // 8 new FR
  { slug: "hba1c-comprendre-votre-objectif", category: "Diabète", label: "HbA1c" },
  { slug: "surveillance-glycemique-guide-pratique", category: "Diabète", label: "Surveillance glycémique" },
  { slug: "pied-diabetique-prevention", category: "Diabète", label: "Pied diabétique" },
  { slug: "alimentation-equilibree-diabete-algerie", category: "Nutrition", label: "Alimentation équilibrée" },
  { slug: "index-glycemique-charge-glycemique", category: "Nutrition", label: "Index glycémique" },
  { slug: "hypothyroidie-hyperthyroidie-comprendre", category: "Thyroïde", label: "Hypo & hyperthyroïdie" },
  { slug: "bilan-thyroidien-tsh-t3-t4", category: "Thyroïde", label: "Bilan thyroïdien" },
  { slug: "risque-cardiovasculaire-diabete", category: "Prévention", label: "Risque cardiovasculaire" },
];

/** Large faint motif paths, drawn centered-right, scaled big. */
function motif(kind, color) {
  const common = `fill="none" stroke="${color}" stroke-opacity="0.16" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"`;
  switch (kind) {
    case "drop": // blood/glucose drop
      return `<path d="M0,-150 C70,-50 120,10 120,70 a120,120 0 1 1 -240,0 C-120,10 -70,-50 0,-150 Z" ${common}/>
              <circle cx="-38" cy="64" r="34" ${common}/>`;
    case "leaf": // nutrition leaf
      return `<path d="M-140,140 C-140,-40 40,-150 150,-150 C150,30 -20,150 -140,140 Z" ${common}/>
              <path d="M-110,120 C-40,40 60,-60 130,-130" ${common}/>`;
    case "butterfly": // thyroid gland silhouette
      return `<path d="M0,-40 C-30,-120 -150,-120 -150,-10 C-150,90 -40,110 0,40 C40,110 150,90 150,-10 C150,-120 30,-120 0,-40 Z" ${common}/>
              <path d="M0,-30 L0,60" ${common}/>`;
    case "shield": // prevention shield + check
      return `<path d="M0,-150 L140,-95 C140,40 70,130 0,160 C-70,130 -140,40 -140,-95 Z" ${common}/>
              <path d="M-55,5 L-15,55 L70,-55" ${common}/>`;
    default:
      return "";
  }
}

function svg({ category, label }) {
  const p = PALETTES[category];
  const gid = `g_${category}`.replace(/[^a-zA-Z0-9_]/g, "");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${p.a}"/>
      <stop offset="0.55" stop-color="${p.b}"/>
      <stop offset="1" stop-color="${p.c}"/>
    </linearGradient>
    <radialGradient id="${gid}_glow" cx="0.82" cy="0.18" r="0.9">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="0.5" stop-color="#FFFFFF" stop-opacity="0.04"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#${gid})"/>
  <rect width="${W}" height="${H}" fill="url(#${gid}_glow)"/>

  <!-- concentric ring-arches (echo of RingArch), top-right -->
  <g transform="translate(${W - 70} ${-40})" fill="none" stroke="#FFFFFF" stroke-opacity="0.10" stroke-width="2">
    <circle r="120"/><circle r="190"/><circle r="270"/><circle r="360"/>
  </g>

  <!-- large faint medical motif, centered-right -->
  <g transform="translate(${W - 300} ${H / 2 + 10}) scale(1.15)">
    ${motif(p.motif, p.glyph)}
  </g>

  <!-- subtle baseline (EKG-style) along the bottom for all covers -->
  <path d="M0,${H - 64} H300 l24,-30 l20,64 l26,-104 l22,74 H560 l24,-44 l20,44 H${W}"
        fill="none" stroke="#FFFFFF" stroke-opacity="0.10" stroke-width="3" stroke-linejoin="round"/>

  <!-- brand wordmark -->
  <g transform="translate(64 ${H - 56})" fill="#FFFFFF">
    <circle cx="10" cy="-6" r="10" fill="#FFFFFF" fill-opacity="0.9"/>
    <text x="32" y="0" font-family="'Space Mono', ui-monospace, monospace" font-size="22" letter-spacing="3" fill-opacity="0.92">OMNI-DIABÉTOLOGIE</text>
  </g>
</svg>
`;
}

function fallbackSvg() {
  return svg({ category: "Diabète", label: "Omni-Diabétologie" });
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  for (const c of COVERS) {
    const file = path.join(OUT_DIR, `${c.slug}.svg`);
    await fs.writeFile(file, svg(c), "utf8");
    console.log("wrote", path.relative(path.join(__dirname, ".."), file));
  }
  const fb = path.join(OUT_DIR, "fallback.svg");
  await fs.writeFile(fb, fallbackSvg(), "utf8");
  console.log("wrote", path.relative(path.join(__dirname, ".."), fb));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
