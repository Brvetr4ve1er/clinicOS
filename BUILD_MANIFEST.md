# BUILD MANIFEST — Omni-Diabétologie (Phase 1)

**Status:** Foundation laid by head chef. Four stations dispatched in parallel.
**Read this before writing any code.**

---

## 1. The product

A static, mobile-first PWA for **Dr Brahim Cherfia — Omni-Diabétologie**, diabetologist in El Khroub, Constantine. Bilingual French (default) + Arabic (RTL).

**Conversion goal:** Facebook/Google visitor → WhatsApp reservation in under 60 seconds.
**No backend in Phase 1.** All forms terminate in a `wa.me` deep link.

---

## 2. Verified cabinet data (single source: [lib/constants.ts](lib/constants.ts))

| Field | Value |
|---|---|
| Phone / WhatsApp | `+213 562 31 29 35` |
| Email primary | `cherfia.brahim@gmail.com` |
| Email secondary | `dr.cherfia@gmail.com` |
| Address | El Khroub, Constantine, Algérie |
| Coordinates | 36.230384°N, 6.576971°E |
| Hours Mon/Tue/Wed/Sat/Sun | 09:00 → 16:30 |
| Hours Thu | 09:00 → 13:00 |
| Friday | Closed |
| Google rating | 5.0 (15 reviews) |
| Facebook | facebook.com/Dr.B.Cherfia (12 912 followers) |

**Never hardcode these in pages.** Always import from `@/lib/constants`.

---

## 3. Tech stack (locked)

- Next.js 14.2 App Router · TS strict
- Tailwind 3.4 · shadcn/ui primitives (already scaffolded under [components/ui/](components/ui/))
- Framer Motion (sparingly — hero entrance, section reveal, RDV form transitions)
- react-hook-form + zod
- next-mdx-remote + gray-matter for blog
- next-sitemap for SEO
- @ducanh2912/next-pwa for PWA
- recharts for admin stats
- Custom i18n via JSON dicts in [locales/](locales/) — loaded by [lib/i18n/dict.ts](lib/i18n/dict.ts)
- @next/third-parties for GA4

---

## 4. Routing structure (locked)

```
app/
├── layout.tsx              [HEAD CHEF]   root — fonts, body, skip-link, metadata
├── globals.css             [HEAD CHEF]   design tokens
│
├── (fr)/                   route group — does NOT add URL segment
│   ├── layout.tsx          [STATION A]   FR header + footer + sticky WhatsApp
│   ├── page.tsx            [STATION A]   →  /
│   ├── services/
│   │   ├── page.tsx        [STATION A]   →  /services
│   │   └── [slug]/page.tsx [STATION A]   →  /services/diabete etc.
│   ├── a-propos/page.tsx   [STATION A]   →  /a-propos
│   ├── reservation/page.tsx[STATION A]   →  /reservation
│   ├── mentions-legales/page.tsx [STATION A]
│   └── blog/
│       ├── page.tsx        [STATION B]   →  /blog
│       └── [slug]/page.tsx [STATION B]   →  /blog/[slug]
│
├── ar/                     URL segment "/ar"
│   ├── layout.tsx          [STATION D]   AR header/footer, dir="rtl", font-arabic
│   ├── page.tsx            [STATION D]
│   ├── services/[slug]/page.tsx  [STATION D — minimal mirror, imports A's section components]
│   ├── a-propos/page.tsx   [STATION D]
│   ├── reservation/page.tsx[STATION D]
│   ├── mentions-legales/page.tsx [STATION D]
│   └── blog/
│       ├── page.tsx        [STATION D — mirrors B]
│       └── [slug]/page.tsx [STATION D]
│
├── admin/                  URL segment "/admin"
│   ├── layout.tsx          [STATION C]   sidebar + topbar admin shell
│   ├── page.tsx            [STATION C]   →  /admin (dashboard home)
│   ├── agenda/page.tsx     [STATION C]
│   ├── rdv/page.tsx        [STATION C]
│   ├── stats/page.tsx      [STATION C]
│   ├── seo/page.tsx        [STATION C]
│   ├── blog/page.tsx       [STATION C]   (admin blog editor, NOT public blog)
│   └── patients/page.tsx   [STATION C]
│
└── offline/page.tsx        [STATION D]   PWA fallback (FR + AR copy in one page)
```

---

## 5. File ownership (zero overlap — kitchen rule)

### STATION A — Storefront
**Owns:**
- `app/(fr)/layout.tsx`
- `app/(fr)/page.tsx`
- `app/(fr)/services/page.tsx`
- `app/(fr)/services/[slug]/page.tsx`
- `app/(fr)/a-propos/page.tsx`
- `app/(fr)/reservation/page.tsx`
- `app/(fr)/mentions-legales/page.tsx`
- `components/sections/**` (all homepage sections)
- `components/layout/Header.tsx`
- `components/layout/Footer.tsx`
- `components/layout/WhatsAppButton.tsx`
- `components/layout/LanguageSwitcher.tsx`
- `components/layout/MobileNav.tsx`
- `components/forms/ReservationForm.tsx`
- `components/service/**` (service detail templates)

**Reads from:** `@/lib/constants`, `@/lib/utils`, `@/lib/utils/whatsapp`, `@/lib/utils/hours`, `@/lib/data/*` (B's outputs), `@/components/ui/*`

### STATION B — Blog & Static Data
**Owns:**
- `lib/data/services.ts` (full 8-service definitions)
- `lib/data/testimonials.ts` (5 reviews)
- `lib/data/certifications.ts`
- `lib/data/hours.ts` (re-exports + extras — base in constants.ts)
- `lib/data/assets.ts` (placeholder asset paths)
- `lib/data/posts.ts` (blog post manifest)
- `lib/blog/mdx.ts` (MDX loader)
- `content/blog/fr/*.mdx` (3 articles)
- `content/blog/ar/*.mdx` (article 1 + article 2 translations)
- `app/(fr)/blog/page.tsx`
- `app/(fr)/blog/[slug]/page.tsx`
- `components/blog/**` (PostCard, PostHeader, RelatedPosts, TableOfContents)
- `components/sections/BlogTeaser.tsx` (homepage teaser of latest 3)

**Reads from:** `@/lib/constants`, `@/lib/utils`, `@/components/ui/*`

### STATION C — Admin Dashboard
**Owns:**
- `app/admin/layout.tsx`
- `app/admin/page.tsx` (dashboard)
- `app/admin/agenda/page.tsx`
- `app/admin/rdv/page.tsx`
- `app/admin/stats/page.tsx`
- `app/admin/seo/page.tsx`
- `app/admin/blog/page.tsx`
- `app/admin/patients/page.tsx`
- `app/admin/patients/[id]/page.tsx`
- `components/admin/**` (all admin shell + module components)
- `lib/admin/mock.ts` (mock data: patients, RDVs, stats)
- `lib/admin/types.ts`

**Reads from:** `@/lib/constants`, `@/lib/utils`, `@/components/ui/*`

### STATION D — i18n / SEO / PWA / Infra
**Owns:**
- `app/ar/**` (entire Arabic tree — mirrors imports A's and B's section components)
- `locales/fr/*.json` and `locales/ar/*.json`
- `components/seo/JsonLd.tsx`
- `components/seo/metadata.ts` (per-page metadata factories)
- `public/manifest.json`
- `public/icons/*` (placeholder PNG bytes or referenced from generator)
- `app/offline/page.tsx`
- `lib/utils/analytics.ts` (already created — D extends if needed)
- `components/analytics/GA4.tsx` (script injection)
- `public/robots.txt` is generated by next-sitemap; D ensures the generator config is right

**Reads from:** A's components (for AR pages — `import { HeroSection } from "@/components/sections/HeroSection"`), B's data + posts.

**HEAD CHEF foundation (already done, do NOT modify):**
- `app/layout.tsx` (root)
- `app/globals.css`
- `lib/constants.ts`
- `lib/utils.ts`
- `lib/utils/whatsapp.ts`
- `lib/utils/hours.ts`
- `lib/utils/analytics.ts`
- `lib/i18n/dict.ts`
- `components/ui/button.tsx, card.tsx, input.tsx, textarea.tsx, label.tsx, badge.tsx, separator.tsx, icons.tsx`
- `package.json, tsconfig.json, next.config.mjs, tailwind.config.ts, postcss.config.mjs, next-sitemap.config.js, vercel.json, .gitignore, .env.example`

---

## 6. Design tokens (already in globals.css — use them)

| Token | Value | Use |
|---|---|---|
| `bg-background` | warm near-white green tint | Main bg |
| `bg-card` | white | Cards |
| `bg-surface-alt` | mint-tinted off-white | Alternating sections — apply via `.section-alt` |
| `text-foreground` | warm near-black | Body |
| `text-muted-foreground` | slate grey | Captions, meta |
| `bg-primary` / `text-primary-foreground` | #1A6B5A / white | Primary CTAs |
| `bg-primary-light` | #E8F5F0 | Soft tints |
| `bg-accent` | #2E9E7A | Hover, links |
| `bg-whatsapp` / `bg-whatsapp-hover` | #25D366 / #20b858 | WhatsApp CTAs only |
| `border-border` | #E2EAE6 | Default border |
| `font-display` | Playfair | All h1–h4 |
| `font-sans` | Inter | Body |
| `font-arabic` | Noto Naskh Arabic | Active when `html[dir="rtl"]` |

**Class shortcuts (in globals.css):**
- `.text-display` — hero headlines
- `.text-h1`, `.text-h2`, `.text-h3` — heading scale
- `.section` — vertical rhythm `py-16 md:py-24`
- `.section-alt` — alternating background
- `.hero-gradient` — primary gradient
- `.skip-link` — already wired in root layout

---

## 7. Animation rules (Framer Motion)

- Hero: subtle fade-up on mount (0.6s, ease-out)
- Section reveal: `whileInView` once on first scroll, 0.4s fade-up
- Cards: hover → shadow lift only (no Y translation)
- WhatsApp sticky button: CSS `animate-pulse-glow` (already in tailwind config)
- Honor `prefers-reduced-motion` (already global in globals.css)

**Do NOT animate:** text content, icons inside CTAs, body copy, anything below the fold that the user has to wait for.

---

## 8. Voice & copy rules

- French is canonical. Speak like a doctor: warm, plain, no jargon unless followed by explanation.
- Patient demographic: 45–70 yo, diabetic or family of diabetic, conservative, mobile-first.
- CTAs are imperative, never aggressive: "Prendre rendez-vous" not "Réservez maintenant !!".
- Doctor-voice in About + Article author: first-person, "j'accompagne", "ma pratique".
- No medical claims, no comparative superlatives, no "best", no "guaranteed".

**Hero headline (locked):** *"Votre santé entre des mains expertes et humaines"*
**Hero sub:** *"Diabète, obésité, thyroïde, nutrition et suivi chronique — Dr Brahim Cherfia vous accompagne à chaque étape."*

---

## 9. Trust numbers (locked — no inflation)

| Stat | Value |
|---|---|
| Experience | "+10 ans d'expérience" |
| Google rating | "5★ · 15 avis Google" |
| Certifications | "IDF / EASD · DAR" |
| Followers | "12 912 abonnés Facebook" (only on footer or About — not hero) |

**Forbidden:** "5000+ patients", "12 000 patients", any fabricated count. The doctor has not given a real number.

---

## 10. WhatsApp CTA inventory (track these — Station D adds GA4 events to each)

| Where | Source label | Pre-fill |
|---|---|---|
| Sticky floating button | `sticky_button` | none |
| Hero primary CTA | `hero_cta` | basic |
| Service page CTA | `service_page` | service slug |
| Reservation form submit | `reservation_form` | full payload |
| About page CTA | `about_cta` | basic |
| Blog article CTA | `blog_cta` | none |
| Footer phone | `footer_phone` | none |

---

## 11. Build verification (head chef does this at the end)

1. `npm run build` passes with zero type errors
2. `npm run dev` boots; all routes 200
3. Mobile viewport (375px) renders all sections without horizontal scroll
4. `/ar` toggles RTL correctly
5. WhatsApp CTA opens correct deep link
6. Reservation form validates + builds wa.me URL
7. PWA manifest valid (Lighthouse PWA ≥ 95)

---

## 12. Decisions log

- **Path A locked** — fresh build, prior prototype is reference only.
- **Domain:** `drcherfia.dz` placeholder; user to confirm registration. `NEXT_PUBLIC_SITE_URL` env var resolves it.
- **Both emails kept:** primary `cherfia.brahim@gmail.com`, secondary `dr.cherfia@gmail.com`.
- **Legal:** single `/mentions-legales` page merges mentions + privacy + cookies (user decision).
- **Brand wordmark:** "Omni-Diabétologie" only (no "OmniCare").
- **Doctor portrait:** placeholder `<DoctorAvatar />` until photo received; spec asset config in `lib/data/assets.ts`.
- **Pediatric service:** retained at 8th slot per spec — content reflects "diabète infantile + suivi général" framing, not a full pediatric practice.

---

*Head chef on station, stations dispatched in parallel.*
