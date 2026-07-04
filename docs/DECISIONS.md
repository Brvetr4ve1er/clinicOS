# Decisions — the "do not litigate again" list

Every locked call across the project. If the user changes their mind, edit the row + bump the row's date. If a fresh agent challenges one of these, point them here.

---

## Product

| Decision | Locked value | Date | Source |
|---|---|---|---|
| Fresh build, not strip-down of prototype | Path A | 2026-05-25 | "nah i want to build a fresh solution. the old context is just for info not a guideline" |
| Number of services | **8** | 2026-05-25 | User Q1 |
| Hero copy | Phase 1 spec headlines | 2026-05-25 | User Q2 |
| Trust numbers | Real only — no inflation | 2026-05-25 | "real numbers yeah" |
| Number of testimonials | **5** | 2026-05-25 | User Q4 |
| Emails | `cherfia.brahim@gmail.com` (primary), `dr.cherfia@gmail.com` (secondary) | 2026-05-25 | User Q5 |
| Legal pages | **Single merged `/mentions-legales`** | 2026-05-25 | "merge" |
| Footer brand | "Omni-Diabétologie" (drop "OmniCare") | 2026-05-25 | "phase 1 spec goes up yeah" |
| Admin scope | agenda / RDV / stats / SEO / blog / patient list | 2026-05-25 | User direct call |
| Backend in Phase 1 | **None.** Booking = WhatsApp deep link | 2026-05-25 | Phase 1 master prompt |
| Auth in Phase 1 | **None.** All admin behind future gate, mock data only | 2026-05-25 | Phase 1 master prompt |
| Languages | French (canonical) + Arabic (RTL mirror at `/ar/*`) | 2026-05-25 | Phase 1 §1 |
| English | **V2 — do not build** | 2026-05-25 | Phase 1 §2.2 |
| Conversion target | Facebook/Google visitor → WhatsApp request in <60s | 2026-05-25 | Phase 1 §1.3 |

---

## Brand & content

| Decision | Locked value | Date |
|---|---|---|
| Hero headline FR | "Votre santé entre des mains expertes et humaines" | 2026-05-25 |
| Hero sub FR | "Diabète, obésité, thyroïde, nutrition et suivi chronique — Dr Brahim Cherfia vous accompagne à chaque étape." | 2026-05-25 |
| Doctor first-person voice | Used in Trust section + About bio | 2026-05-25 |
| Trust quote | "Je ne traite pas un dossier — j'accompagne une personne." | 2026-05-25 |
| Trust stat: experience | "+10 ans d'expérience" | 2026-05-25 |
| Trust stat: rating | "5★ · 15 avis Google" | 2026-05-25 |
| Trust stat: certifications | "IDF / EASD · DAR" | 2026-05-25 |
| Patient-count claims | **Forbidden.** No "5000+ patients", no "12 000 patients", no fabricated numbers | 2026-05-25 |
| Announcement badge copy (FR) | "Nouveau — Téléconsultation disponible sur WhatsApp" → `/reservation` | 2026-05-25 |

---

## Cabinet truth (don't recompute)

| Field | Value |
|---|---|
| Cabinet (FR) | Cabinet de Diabétologie et Médecine Générale Dr CHERFIA B |
| Cabinet (AR) | عيادة الدكتور شرفية إبراهيم للسكري و الفحوصات العامة |
| Brand | Dr Brahim Cherfia — Omni-Diabétologie |
| Address | El Khroub, Constantine, Algérie |
| Coordinates | 36.230384°N, 6.576971°E |
| Google Maps CID | `15537322238424628665` |
| Phone | `+213 562 31 29 35` |
| WhatsApp deep-link format | `213562312935` (no `+`, no spaces) |
| Email primary | `cherfia.brahim@gmail.com` |
| Email secondary | `dr.cherfia@gmail.com` |
| Hours | Mon/Tue/Wed/Sat/Sun 09:00→16:30 · Thu 09:00→13:00 · Fri closed |
| Google rating | 5.0 · 15 reviews |
| Facebook | facebook.com/Dr.B.Cherfia · 12 912 followers |
| Facebook engagement rate | ~4.5% |

All canonical in `lib/constants.ts`. Import from there, never re-type.

---

## Tech stack (locked at Phase 1)

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js 14.2.35 (App Router) | Patched for Dec 2025 advisory |
| TS | Strict, no `any` without comment | |
| Styling | Tailwind 3.4 + CSS variables | Shadcn-style HSL tokens |
| Components | Vendored shadcn primitives + custom | Zero runtime bundle cost |
| Animation | Framer Motion sparingly + CSS keyframes | `prefers-reduced-motion` global |
| Smooth scroll | Lenis | Bypassed under reduced motion |
| Forms | react-hook-form + zod | |
| Blog | MDX via `next-mdx-remote` + `gray-matter` | Build-time only, no runtime fetch |
| Charts | recharts | Admin stats |
| PWA | `@ducanh2912/next-pwa` | App-router compat |
| Analytics | GA4 via `next/script` | Env-gated by `NEXT_PUBLIC_GA4_MEASUREMENT_ID` |
| Sitemap | `next-sitemap` | Postbuild step |
| i18n | Custom JSON dicts + locale-prop section pattern | No `next-intl` or `next-i18next` dep |
| Deploy target | Vercel | `vercel.json` security headers |
| Domain | `drcherfia.dz` placeholder — confirm registration before launch | |

---

## Design system

### Verdant (current — V3 fonts + logo)

- Background ivory `#FBF9F4` with paper noise overlay + primary/accent radial gradients
- Primary evergreen `#15514A` (unchanged since V1)
- Accent terracotta `#C8502C` — **booking CTAs only ("rule of one")**
- **Fonts (V3 swap, 2026-06-05):** **Montserrat** (display — heavy weights 700/800 only, tight tracking) + **Inter** (body — light/regular for calm premium read) + **Space Mono** (eyebrow + tabular metadata) + Noto Naskh Arabic (AR). Replaced Fraunces + Hanken Grotesk after user flagged the serif felt "AI slop". Emphasis spans (`.serif-em`) are now weight+color (Montserrat 800 in primary/accent), NOT italic serif.
- **Logo (V3, 2026-06-05):** custom symbolic mark — glucose curve (horizontal) + leaf-stem (vertical) cross to form the medical cross; terracotta accent dot at the crossing. `components/brand/LogoMark.tsx` + `Logo.tsx`, SVG at `public/icons/logo-mark.svg`. Wired into Header, Footer, admin Sidebar, PWA manifest. No caduceus (cliché).
- Radii: 8 / 12 / 18 / 28 / pill
- Shadows: warm ink-tinted (`rgba(27,35,32,...)`) + terracotta bloom for booking buttons

### Rule of one (mandatory)

Terracotta `--accent` appears on:
- Sticky floating WhatsApp button (bottom-right LTR / bottom-left RTL)
- Hero "Prendre RDV" CTA
- Header "Prendre RDV" CTA
- Mobile nav RDV CTA
- Reservation form submit
- Service detail "Prendre rendez-vous pour [service]"
- Blog article "Vous avez des questions ? Prenez rendez-vous"
- About page CTA

Everywhere else → primary (evergreen) / outline / ghost.

The button system enforces this via the `accent` variant + back-compat `whatsapp` alias.

### What cannot change without re-litigation

- Evergreen primary `#15514A` is locked (V1, DS2, Verdant all keep it)
- Locale-prop pattern on section components (AR mirror depends on it)
- 18px minimum body size for AR

---

## Routing (locked structure)

- French canonical at `/`
- Arabic mirror at `/ar/*`
- Admin at `/admin/*`
- Offline fallback at `/offline`
- Single merged legal page at `/mentions-legales`
- 8 service detail pages at `/services/[slug]` (and `/ar/services/[slug]`)
- Blog at `/blog` + `/blog/[slug]` (+ AR mirrors for FR articles that have AR translations)

---

## What stays out of Phase 1 (V2 backlog)

- Online payment (BaridiMob, Edahabia, CIB)
- Patient accounts / authentication
- File upload system (bilan / analyses)
- Real admin backend (currently mock)
- AI blog automation
- Teleconsultation booking (separate from WhatsApp)
- Home visit booking
- CRM / patient records
- Push notifications (FCM)
- Native iOS/Android apps
- Dark mode
- English language version
