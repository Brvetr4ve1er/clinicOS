# Omni-Diabétologie — Dr Brahim Cherfia

A fast, bilingual (French + Arabic RTL), mobile-first clinic platform for **Dr Brahim Cherfia**, diabetologist in El Khroub, Constantine, Algeria. Static + PWA, with a WhatsApp-driven reservation flow and a mock-data admin dashboard.

> **Conversion goal:** turn a Facebook / Google visitor into a WhatsApp reservation in under 60 seconds.

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14.2 (App Router, SSG) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS + CSS-variable design tokens |
| Design system | **Verdant** — evergreen `#15514A` + terracotta `#C8502C` (booking CTAs only) |
| Fonts | Montserrat (display) · Inter (body) · Space Mono (labels) · Noto Naskh Arabic |
| Motion | Framer Motion + Lenis smooth scroll (respects `prefers-reduced-motion`) |
| Forms | react-hook-form + zod |
| Blog | MDX (`next-mdx-remote` + `gray-matter`), build-time |
| Charts | Recharts (admin) |
| PWA | `@ducanh2912/next-pwa` |
| Analytics | GA4 (env-gated) |
| i18n | Custom JSON dicts + a `locale` prop on section components |

**No backend in Phase 1** — the reservation flow ends in a `wa.me` deep link; admin pages run on mock data, wired so a real backend can plug in later.

---

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # 80 static pages + sitemap
```

Copy `.env.example` → `.env.local` and set values as needed (all optional for local dev):

```
NEXT_PUBLIC_SITE_URL=https://www.drcherfia.dz
NEXT_PUBLIC_GA4_MEASUREMENT_ID=
NEXT_PUBLIC_WHATSAPP_PHONE=213562312935
```

---

## Routes

- **FR (canonical):** `/` · `/services` · `/services/[slug]` · `/a-propos` · `/reservation` · `/blog` · `/blog/[slug]` · `/mentions-legales`
- **AR (RTL mirror):** `/ar/*`
- **Admin (mock):** `/admin` · `/admin/{agenda,rdv,stats,seo,blog,patients}`
- **PWA:** `/offline`

---

## Project layout

```
app/            routes (fr / ar / admin) + root layout + globals.css
components/     ui primitives, sections, layout, admin, blog, seo, illustrations, brand
lib/            constants (cabinet truth), data, utils, i18n, hooks, admin mock
content/blog/   MDX articles (fr / ar)
locales/        JSON UI dictionaries (fr / ar)
docs/           architecture, design system, decisions, session log, audits
public/         icons, manifest, blog covers, OG
```

Cabinet facts (phone, hours, address, emails) live in **`lib/constants.ts`** — the single source of truth. Never hardcode them elsewhere.

---

## Documentation

See [`docs/`](docs/) — architecture, the Verdant design system, locked decisions, the full session log, and the translation audit.

---

## Status

Phase 1 storefront + admin shell are complete and build clean. In progress: a `/conditions` and `/ressources` content hub (dataset + illustrations already committed; routes pending) and the remaining blog articles. See [`docs/OPEN-QUESTIONS.md`](docs/OPEN-QUESTIONS.md).
