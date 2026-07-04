# Migration notes — V1 → DS2 → Verdant

The design system shipped in three phases. Each kept the architectural primitives of the prior one (because component STRUCTURE is palette-agnostic) and just swapped tokens, fonts, or CTA conventions.

---

## V1 — "Warm Medical" (initial 4-station build)

**Goal:** ship a clean, conservative, trust-driven medical site fast.

- Background: warm near-white `#F7FAF9` with a faint mint tint
- Primary: `#1A6B5A` (deep teal — same evergreen used today)
- Fonts: **Inter** (body) + **Playfair Display** (display) + Noto Naskh Arabic
- Radii: `0.875rem` base
- Soft border tints, very light shadows
- All sections built locale-aware (the `locale="fr"|"ar"` prop pattern)
- WhatsApp green `#25D366` for booking CTAs

**Files that mattered:**
- `app/globals.css` — V1 tokens
- `tailwind.config.ts` — V1 fonts, animations
- `components/ui/button.tsx` — primary, whatsapp, outline, ghost variants
- All section/admin/blog/SEO components — fully wired in V1

This version was buildable, deployable, and serving 200 OK on every route. Was the foundation everything else built on.

---

## DS2 — "Premium Medical" (Upscayl-inspired)

**Goal:** richer, less flat, more editorial. Upscayl's architectural language transplanted into a medical-trust palette.

User trigger:

> "i want to enhance the design system of the site to make it less simple and redundant. use this design system as reference"

(referring to the Upscayl reverse-engineered spec)

### What changed

- **Background:** Same warm near-white but with deeper opacity gradations layered in
- **Fonts:** **DM Sans** added as the workhorse (replacing Inter), Playfair Display kept for display authority
- **Slate scale** added (`--slate-50` → `--slate-900`) so muted-text could be expressed in 5 opacity steps
- **Type scale rewritten** with extralight display weight + medium emphasis spans (the Upscayl extralight-meets-medium move)
- **New primitives** under `components/ui/`:
  - `shimmer-text` (gradient sweep on accent words)
  - `announcement-badge` (pulse-dot pill above hero)
  - `bg-gradient` (animated radial orbs)
  - `ring-arch` (concentric SVG arcs)
  - `marquee-row` (infinite scroll)
  - `hairline-flank` (gradient hairline CTA edges)
  - `bento-card` (rich service tile)
  - `nav-pill` (floating glass header)
  - `word-rotator` ("Made For ___" pattern)
  - `eyebrow` (small-caps label)
  - `reveal` (IntersectionObserver fade-up wrapper)
- **Lenis** installed for smooth scroll (honors `prefers-reduced-motion`)
- **Hero rewritten** to use `BgGradient` + `RingArch` + `AnnouncementBadge` + flanked CTA row + ShimmerText on "humaines"
- **Services rewritten** into a bento grid using `BentoCard`
- **Testimonials rewritten** into a double-marquee (left-scroll + reverse-scroll)
- **Admin restyled** with bento KPI cards, brand-palette recharts, soft borders, sidebar active state with left bar
- **Footer rewritten** with big "Omni-Diabétologie." brand wordmark

### What stayed

- Every page route
- Every data file (`lib/data/*`)
- Every locale dict
- Every JSON-LD component
- Every cross-station contract
- The evergreen primary color
- The locale-prop pattern on sections

### Files added during DS2

- `lib/i18n/locale.ts` — split out of `dict.ts` because `LocaleSync` (client) couldn't import from a server-only module
- `components/providers/LenisProvider.tsx`
- `lib/hooks/useReveal.ts`
- 11 new `components/ui/*` primitives (listed above)
- `DS2.md` brief (read by the two Phase 2 agents)

---

## Verdant — current

**Goal:** the "calm, premium clinic" voice. Warm ivory, evergreen + terracotta, Fraunces/Hanken/Mono. Booking is the only terracotta in the system.

User trigger:

> "alright here is the design system i i want you to use for this site"

(referring to the Verdant HTML spec)

### What changed vs DS2

- **Background:** ivory `#FBF9F4` with paper-grain noise overlay + two radial gradients (primary tint top-right, accent tint bottom-left)
- **Fonts (full swap):**
  - `font-sans` (body) = **Hanken Grotesk** (was DM Sans)
  - `font-display` (headings) = **Fraunces** (was Playfair Display)
  - `font-mono` (eyebrows + metadata) = **Space Mono** (new — V1 and DS2 had no monospace token)
  - Noto Naskh Arabic kept
- **Accent introduced**: terracotta `#C8502C` is brand-new to the system. Three steps (light tint / base / deep). Used for **booking actions only**.
- **Rule of one**: enforced via the button variant system. `accent` is the new booking variant; `whatsapp` was rewritten to be an alias of `accent` so every existing `variant="whatsapp"` CTA in the codebase becomes terracotta automatically, no per-file edits.
- **Radii scale standardized**: 8 / 12 / 18 / 28 / pill. `rounded-pill` is now the canonical button shape.
- **Shadows rewritten**: warm ink-tinted (`rgba(27,35,32,...)`) instead of green-tinted. New `--sh-accent` token for the terracotta button bloom.
- **Type classes rewritten**:
  - `.text-display` family uses Fraunces directly via `var(--font-fraunces)` (not the `font-display` Tailwind utility — needed CSS-level control over weight + size)
  - `.text-eyebrow` uses Space Mono with 0.22em tracking, uppercase, accent-deep color
  - **`.serif-em`** new — italic Fraunces emphasis span, primary-colored. The Verdant signature `<em>` move ("Care that feels _human_")
  - `.serif-em-accent` — same but accent-colored
- **Body styling**: `font-attachment: fixed`, noise SVG `mix-blend-mode: multiply` at 32% opacity
- **WhatsApp sticky button** rewrote to terracotta chrome (was green), terracotta pulse-glow ring, rounded-pill
- **Selection** color changed to accent-tinted

### What stayed (full DS2 architecture intact)

- Every page route, data file, locale dict, JSON-LD component
- The evergreen primary `#15514A` (unchanged from V1 and DS2)
- All 11 V2 primitives (`shimmer-text`, `bento-card`, `marquee-row`, etc.)
- Lenis smooth scroll
- Section composition (hero structure, bento services, double-marquee testimonials)
- Admin module structure
- Cross-station contracts

### Files touched during Verdant migration

- `app/globals.css` — full rewrite, ~330 lines (tokens + helper classes + keyframes)
- `tailwind.config.ts` — full rewrite, font/radius/shadow tokens
- `app/layout.tsx` — Fraunces + Hanken Grotesk + Space Mono replaced DM Sans + Playfair + Inter
- `components/ui/button.tsx` — added `accent` variant, `whatsapp` aliased to accent
- `components/layout/WhatsAppButton.tsx` — terracotta chrome
- `app/(fr)/page.tsx` — kept (DS2-era hero composition continues to work; the tokens it consumes are now Verdant tokens)
- `app/ar/page.tsx` — same
- All section components — kept (they read tokens via class names, which now map to Verdant values)
- All admin components — kept (same reason)

### Verdant trip-ups (and fixes applied)

| Problem | Fix |
|---|---|
| `Fraunces({axes: ["opsz"]})` rejected by `next/font` version | Removed `axes`, added `style: ["normal", "italic"]` to load the italic face for `.serif-em` |
| First build had stale `.next` confused by DS2 sw.js precache | `rm -rf .next` before `npm run build` |
| `whatsapp` color name might tempt agents to use it as a button color outside booking | `whatsapp` variant is now an alias to `accent` — even unintentional uses honor the rule of one |

---

## Forward-compatibility notes

- **If you want another design system next**, the same path applies: tokens + fonts + button variants change; architectural primitives stay. The agent (or human) doing the migration should:
  1. Rewrite `app/globals.css` with new token values + helper classes
  2. Rewrite `tailwind.config.ts` font/radius/shadow tokens
  3. Update `app/layout.tsx` font imports
  4. Update `components/ui/button.tsx` if a new CTA convention exists
  5. Spot-update primitives that hardcode colors (rare — most read from tokens)
- **Do not** drop the locale prop pattern on sections. The AR mirror under `app/ar/*` relies on it.
- **Do not** hardcode color hex values in components. Use the Tailwind utility (`text-primary`, `bg-accent`) or `hsl(var(--token))` inline.
- **Do not** delete `lib/i18n/locale.ts` — server-only `dict.ts` would re-poison client components if helpers move back.
- **Do not** add new fonts without also adding the matching variable in `tailwind.config.ts` and `app/layout.tsx`.

---

## File reference: V1 → DS2 → Verdant deltas per file

| File | V1 | DS2 | Verdant |
|---|---|---|---|
| `app/globals.css` | warm-mint canvas, basic shadcn vars | rich opacity scale, helper classes, slate scale, animations | ivory canvas + noise overlay, Verdant token system, `.serif-em`, Verdant shadows |
| `tailwind.config.ts` | Inter / Playfair, basic radii | DM Sans / Playfair, marquee/shimmer/blob anims, slate colors | Fraunces / Hanken / Space Mono, Verdant radii (8/12/18/28/pill), warm-ink shadows |
| `app/layout.tsx` | Inter + Playfair + Noto Arabic, no Lenis/GA4 | DM Sans + Playfair + Noto + Inter fallback, Lenis + GA4 wired | Fraunces + Hanken + Space Mono + Noto, Lenis + GA4 kept |
| `components/ui/button.tsx` | 7 variants (primary/whatsapp/outline/ghost/…) | unchanged | `accent` added; `whatsapp` aliased to `accent`; `outline` uses inset shadow ring |
| `components/layout/WhatsAppButton.tsx` | green chrome | green chrome | terracotta chrome, terracotta pulse-glow |
| `components/ui/eyebrow.tsx` | n/a | added (consumes `.text-eyebrow`) | unchanged (text-eyebrow now → Space Mono) |
| Section components | basic warm-medical | rich gradient orbs + bento + marquee | unchanged structure — tokens now Verdant |
| Admin components | basic functional | bento KPIs + brand recharts + soft cards | unchanged structure — tokens now Verdant |
