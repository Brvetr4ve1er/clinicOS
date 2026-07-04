# Session log — Omni-Diabétologie build

Compressed-but-faithful retelling of the build, written from head chef's perspective, with user intent quoted in the user's own words where it matters.

---

## Chapter 1 — Cold start (project briefing)

User dropped two long specs in sequence:

1. A description of an **existing prototype** in `DOCTOR CHERFIA CLINIC/` — Next.js 15 + Firebase + Genkit + multi-role dashboard. CTO-style architecture audit. Roles: Patient / Secretary / Doctor.
2. The **Phase 1 master prompt** — a ship-first leaner spec: static Next.js 14 PWA, WhatsApp-as-CRM, no auth, no DB, FR + AR, 8 services, 5 testimonials, 3 seed blog articles, mentions-légales.

Cabinet ground truth (locked in `lib/constants.ts`):
- Dr Brahim Cherfia, El Khroub, Constantine, Algeria
- Coordinates: 36.230384°N, 6.576971°E
- Phone / WhatsApp: `+213 562 31 29 35`
- Emails: `cherfia.brahim@gmail.com` (primary), `dr.cherfia@gmail.com` (secondary)
- Hours: Mon/Tue/Wed/Sat/Sun 09:00→16:30 · Thu 09:00→13:00 · Fri closed
- 5★ Google · 15 reviews · IDF/EASD certs · DAR cert

User read both specs, then resolved the conflict between them:

> "nah i want to build a fresh solution. the old context is just for info not a guideline"

Locked decisions from the same message:
> 1. expand to 8 (services)
> 2. phase 1 spec (hero copy)
> 3. real numbers yeah (no patient-count inflation)
> 4. match to 5 (testimonials)
> 5. cherfia.brahim@gmail.com and dr.cherfia@gmail.com (both emails kept)
> 6. merge (single `/mentions-legales` page)
> 7. phase 1 spec goes up yeah (Omni-Diabétologie brand name; drop OmniCare)
>
> "for the admin dashboard do it the best way you can with these sections: agenda/RDV/stats/SEO/blog/patient list"
>
> "go. i want you to execute this project in a kitchen spec with 4 paralel agents no intersection and you are the commanidng overseer"

---

## Chapter 2 — Foundation (head chef)

Repo skeleton landed at `DOCTOR CHERFIA CLINIC/clinic-ui-/` (already a git repo with remote at `github.com/Nisslass/clinic-ui-`). Head chef wrote:

- `package.json`, `tsconfig.json`, `next.config.mjs` (with `@ducanh2912/next-pwa`), `tailwind.config.ts`, `postcss.config.mjs`, `.gitignore`, `next-sitemap.config.js`, `vercel.json`, `.env.example`
- `app/globals.css` — V1 token system (warm-paper, teal-green primary, basic shadcn vars)
- `app/layout.tsx` — root: Inter + Playfair + Noto Naskh Arabic
- `lib/constants.ts` — cabinet truth
- `lib/utils.ts`, `lib/utils/whatsapp.ts`, `lib/utils/hours.ts`, `lib/utils/analytics.ts`, `lib/i18n/dict.ts`
- `components/ui/{button, card, input, textarea, label, badge, separator, icons}.tsx`
- `BUILD_MANIFEST.md` (kitchen lane ownership map)
- `SPEC.md` (full content brief for sections A–L)

`npm install` ran in background. 884 packages, Next 14.2.15 (later bumped to 14.2.35 to patch the Dec-2025 advisory).

---

## Chapter 3 — Four stations in parallel

Dispatched four agents simultaneously with non-overlapping file domains:

| Station | Scope | Files owned |
|---|---|---|
| **A — Storefront** | Public FR pages + chrome + sections + forms | `app/(fr)/**`, `components/sections/**`, `components/layout/**`, `components/forms/**`, `components/service/**`, `components/trust/**`, `components/testimonial/**`, `components/doctor/**` |
| **B — Blog & Data** | Static data layer + blog | `lib/data/**`, `lib/blog/**`, `content/blog/**`, `app/(fr)/blog/**`, `components/blog/**` |
| **C — Admin Dashboard** | Admin shell + 7 admin pages + mock data | `app/admin/**`, `components/admin/**`, `lib/admin/**` |
| **D — i18n/SEO/PWA/Infra** | AR mirror + locales + JSON-LD + PWA + GA4 | `app/ar/**`, `locales/**`, `components/seo/**`, `components/analytics/**`, `app/offline/page.tsx`, `public/manifest.json`, `public/icons/**` |

All four completed across the next two sessions. Cross-station contracts (e.g. `Service` type, `Testimonial` type, `BlogTeaser` component) held — only one cross-import path drift (`@/components/blog/BlogTeaser` vs `@/components/sections/BlogTeaser`), which Station B caught and shimmed.

---

## Chapter 4 — Integration & first preview fix

Head chef ran integration:
- `npx tsc --noEmit` → 3 type errors (PostBody cast, two literal-type mismatches in Header/MobileNav). Fixed.
- `npm run build` → 2 prerender errors:
  - `LocaleSync` (client) imported from `lib/i18n/dict.ts` (server-only). Split helpers into `lib/i18n/locale.ts`.
  - `PostCard` (server) had an `onError` handler on `<img>`. Removed — fallback bg already shows.
- After fixes: 80 static pages, sitemap built, clean.

User asked:

> "preview doesnt work ? why ... it shows og-default.svg"

Diagnosis: no `.claude/launch.json`, no live dev server. Preview tool fell back to whatever static asset was at the root meta path → the OG image. Created `.claude/launch.json` in the **parent** directory (`DOCTOR CHERFIA CLINIC/.claude/launch.json`) with `npm --prefix clinic-ui- run dev` so it cd's into the subfolder. Started server. Verified live with `preview_eval` (`title`, `bodyLen`, 8 sections rendered).

> "it works now"

---

## Chapter 5 — Design system V2 ("Premium Medical")

User dropped the **Upscayl reverse-engineered design system spec** as a reference and said:

> "i want to enhance the design system of the site to make it less simple and redundant. use this design system as reference but keep the content of the site as is i just want to change the style of the ui"

Head chef proposed (and user implicitly approved) **adopting Upscayl's architectural language while keeping medical-trust palette** — light mode kept (dark would alienate 45–70 yo patient demographic), warm teal-green primary instead of cosmic blue/purple, **DM Sans** as workhorse + **Playfair** retained for medical authority.

Foundation pass (head chef):
- Rewrote `globals.css` with richer dual-palette tokens (warm primary + slate scale, opacity gradations, hero gradient classes, hairline classes, shimmer text)
- Updated `tailwind.config.ts` with marquee/shimmer/blob/word-in animations
- Updated `app/layout.tsx` — DM Sans as default sans
- Installed `lenis` (smooth scroll), wired `LenisProvider` (honors `prefers-reduced-motion`)
- Added 11 new UI primitives under `components/ui/`: `shimmer-text`, `announcement-badge`, `bg-gradient`, `ring-arch`, `marquee-row`, `hairline-flank`, `bento-card`, `nav-pill`, `word-rotator`, `eyebrow`, `reveal`
- Added `useReveal` hook (IntersectionObserver)
- Wrote `DS2.md` brief for the two Phase 2 agents

Phase 2 dispatched two agents in parallel:
- **Station A** — restyled storefront: Header in `NavPill`, Hero with `BgGradient` + `RingArch` + `AnnouncementBadge` + flanked CTAs + ShimmerText on "humaines", Bento services grid, double-marquee testimonials, restyled forms, restyled footer with brand wordmark.
- **Station B** — restyled admin shell + all admin pages: bento KPI cards, brand-color recharts palette, `card-soft` everywhere, sidebar active state with left bar + bg-primary-light.

Both landed. Site visually richer.

---

## Chapter 6 — Verdant migration (current state)

User then dropped the **Verdant design system spec** (full HTML doc with token CSS, type scale, component recipes) and said:

> "alright here is the design system i i want you to use for this site"

Critical Verdant rules versus DS2:
- **Palette shifts**: warmer ivory background (#FBF9F4 vs warm-mint near-white), evergreen primary stays #15514A but the rest of the system is reset around it, **terracotta accent #C8502C** is new and load-bearing.
- **Rule of one**: terracotta = booking CTAs only. Everywhere. No exceptions. The eye always knows where to go.
- **Fonts**: Fraunces (display, with italic emphasis spans) + Hanken Grotesk (body) + Space Mono (eyebrow labels). DM Sans is out.
- **Paper grain noise** overlay on body, subtle radial gradients (primary-tint top-right + accent-tint bottom-left).
- **Italic Fraunces** for emphasis spans inside headlines ("Care that feels _human_").

Migration approach: kept all DS2 architectural primitives (`BentoCard`, `MarqueeRow`, `Eyebrow`, `Reveal`, etc.) because their structure is palette-agnostic. Just swapped the tokens and fonts they consume. Head chef did this as one coherent pass instead of dispatching agents — faster than coordinating for a token swap.

Changes (head chef):
- Rewrote `app/globals.css` with Verdant tokens (ivory bg + noise overlay + primary-tint/accent-tint radials, terracotta accent token, Fraunces/Hanken/Space Mono font variable wiring, full helper class catalog: `.text-display` family, `.text-eyebrow`, `.serif-em`, `.serif-em-accent`, `.pill-ok/-spec/-accent`, etc.)
- Rewrote `tailwind.config.ts` with new font stack (`font-sans` = Hanken, `font-display` = Fraunces, `font-mono` = Space Mono), Verdant radius scale (8/12/18/28/pill), warm Verdant shadows (`--sh-sm/-md/-lg/-accent`)
- Rewrote `app/layout.tsx` — replaced DM Sans + Playfair + Inter with Fraunces + Hanken Grotesk + Space Mono. Theme-color updated to evergreen.
- Updated `components/ui/button.tsx`:
  - Added `accent` variant (terracotta — the booking button)
  - **`whatsapp` variant now aliases to `accent`** — back-compat trick so every existing booking CTA flips to terracotta automatically without touching dozens of call sites
  - Outline variant uses inset shadow ring (Verdant pattern)
- Updated `components/layout/WhatsAppButton.tsx` — sticky floating button: terracotta chrome, `rounded-pill`, terracotta pulse-glow on focus ring
- Eyebrow primitive was already using `.text-eyebrow` class → automatically picks up Space Mono now

Build pass:
- First build failed: Fraunces `axes: ["opsz"]` rejected by `next/font` version. Replaced with `style: ["normal", "italic"]` (italic for the `.serif-em` spans). Build clean.
- Live verification via `preview_inspect`:
  - `body` background = `rgb(250, 249, 244)` = ivory ✓
  - `body` font-family = Hanken Grotesk ✓
  - `body` color = `rgb(26, 35, 31)` = ink ✓
  - `h1` font-family = Fraunces, weight 600 ✓
  - `.text-eyebrow` = Space Mono, 0.22em tracking, uppercase, accent-deep color ✓
  - Sticky WhatsApp button = `rgb(202, 88, 43)` = terracotta ✓
  - Reservation form submit (uses `variant="whatsapp"`) = terracotta ✓

---

## Chapter 7 — Documentation (where we are now)

User said:

> "document all chat context into a docs folder when the task is finished"

Head chef wrote `/docs/{README, SESSION-LOG, ARCHITECTURE, DESIGN-SYSTEM, MIGRATION-NOTES, DECISIONS, OPEN-QUESTIONS}.md`. That's this folder.

---

## Outstanding (not blocking, see `OPEN-QUESTIONS.md`)

- Doctor portrait + cabinet photos + cert photos still placeholder (`<DoctorAvatar>` initials)
- Real PWA PNG icons need generating: `npm i -D sharp && node scripts/gen-icons.mjs`
- OG image JPG generation pending (manifest references it; social scrapers will 404 until generated)
- Domain `drcherfia.dz` registration not confirmed
- GA4 measurement ID not provided
- Nothing committed to git yet
- WhatsApp icon (still teal-green glyph) sits inside the terracotta button — works fine visually but worth a designer eye if you want a 100%-Verdant treatment (just keep the icon white, since the button is filled terracotta)
