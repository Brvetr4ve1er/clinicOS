# Design System V2 — "Premium Medical"

Inspired by the Upscayl design system. Adapted to a **light-mode, clinical-trust** palette so we keep the 45–70 yo patient demographic comfortable. Architectural patterns are borrowed wholesale; the aesthetic is warmer, calmer, more trust-driven.

**Both Phase 2 stations read this before restyling.**

---

## 1. What changed in foundation (already shipped — DO NOT re-edit these files)

- `app/globals.css` — rewritten with new tokens, type scale, helper classes (`.text-display`, `.text-display-hero`, `.text-eyebrow`, `.text-shimmer`, `.hero-orb`, `.texture-dot`, `.hairline-l|r`, `.pulse-dot`, `.marquee-mask`, `.card-soft`, `.card-soft-hover`, `[data-reveal]`, `[data-reveal-stagger]`).
- `tailwind.config.ts` — new animations: `marquee`, `marquee-reverse`, `marquee-slow`, `marquee-fast`, `shimmer`, `blob`, `word-in`, `word-out`. New font stack: `font-sans` now defaults to DM Sans. New radii: `card`, `pill`. New shadows: `soft`, `soft-lg`, `pulse`, `inset-hair`.
- `app/layout.tsx` — DM Sans added as the workhorse font. `<LenisProvider>` wraps children. `<GA4 />` mounted.
- Lenis installed (`lenis@1.3.x`).
- New primitives under `components/ui/`:
  - `shimmer-text.tsx` — `<ShimmerText>humaines</ShimmerText>` brand-gradient text
  - `announcement-badge.tsx` — pulse-dot pill, optional link, tones
  - `bg-gradient.tsx` — pure CSS gradient orbs (3 blobs animated with `blob`) for hero
  - `ring-arch.tsx` — concentric SVG arcs behind hero
  - `marquee-row.tsx` — `<MarqueeRow reverse pauseOnHover speed>` infinite scroll
  - `hairline-flank.tsx` — gradient hairline flanking centered elements
  - `bento-card.tsx` — `<BentoCard title icon href tint>` rich service tile
  - `nav-pill.tsx` — `<NavPill scrolled>` floating glass nav container
  - `word-rotator.tsx` — `<WordRotator words={[...]} />` for "Made for ___" patterns
  - `eyebrow.tsx` — `<Eyebrow>POURQUOI ME FAIRE CONFIANCE</Eyebrow>`
  - `reveal.tsx` — `<Reveal stagger>` viewport-triggered fade-up
- `lib/hooks/useReveal.ts` — IntersectionObserver hook.
- `components/providers/LenisProvider.tsx` — smooth-scroll provider, honors reduced-motion.

---

## 2. New typography rules

| Use | Class |
|---|---|
| Hero display | `.text-display` (4xl → 7xl, extralight, tracking-tighter) |
| Emphasis spans in hero | `<span class="text-display-emph">` (font-medium, full opacity) |
| Section heading | `.text-display-section` (3xl → 5xl, normal weight) |
| CTA bottom mega | `.text-display-mega` (5xl → 7xl) |
| H1 / page title | `.text-h1` |
| H2 / card title | `.text-h2` |
| H3 / item title | `.text-h3` |
| Eyebrow label | `.text-eyebrow` or `<Eyebrow>` component |
| Subhead body | `.text-subhead` |

**Visual rule:** hero headlines use the *extralight* DM Sans weight with selective `font-medium` spans for emphasis — the Upscayl move. Playfair Display is **kept** on heading utility classes (`.text-h1`, `.text-h2`, `.text-h3`, `.text-display`) because that's our medical-authority signature. So the look is: editorial Playfair for display + DM Sans body underneath.

> Footnote: `.text-display` uses `font-display` (Playfair) but with `font-extralight` weight, which gives Playfair a delicate, elegant feel. Playfair has extralight at 400 visually — the spec sets `extralight` so DM Sans falls back to extralight if Playfair fails to load.

---

## 3. New color rules

- Primary unchanged: `#1A6B5A` (deep teal).
- New: `primary-deep` (#0e4a3b-ish) for hover/press.
- Background: still warm near-white with a faint mint tint.
- New `--surface-paper` for slightly warmer alt sections.
- Full slate scale 50–900 added for opacity-based hierarchy ("muted in 5 shades").

**Opacity convention to adopt across restyle:**
- Body text: `text-foreground`
- Subheads / connectors: `text-foreground/55` (between primary and muted)
- Card descriptions: `text-muted-foreground`
- Ticker / decorative: `text-muted-foreground/50`
- Soft borders: `border-border/60`

---

## 4. Spacing & rhythm

- Section vertical: `.section` = `py-20 md:py-28` (was 16/24)
- Hero stack: vertical `gap-6 md:gap-8` (badge → display → subhead → CTA → media)
- Card grid gaps: `gap-4` (bento), `gap-6` (services), `gap-10` (info stories)
- Container width: 2xl screen now caps at `1240px`

---

## 5. Component restyle directives (BOTH STATIONS)

### 5.1 Buttons (no changes to component, but recipes shift)

Use the existing `<Button>` from `components/ui/button.tsx`. Variants used by V2:
- `primary` — main brand CTAs
- `whatsapp` — WhatsApp CTAs only (color reserved)
- `ghost` — secondary CTAs flanking hero
- `outline` — quiet alternative

**Hero CTA pattern** (Upscayl-borrowed): centered button group flanked by hairlines:

```tsx
import { HairlineFlank } from "@/components/ui/hairline-flank";

<div className="flex items-center gap-4">
  <HairlineFlank side="left" width="lg" />
  <Button variant="ghost" size="md">Découvrir mes services</Button>
  <Button variant="whatsapp" size="md">Prendre RDV</Button>
  <HairlineFlank side="right" width="lg" />
</div>
```

### 5.2 Eyebrow + display headline pattern

```tsx
<Eyebrow>DIABÉTOLOGUE & MÉDECINE GÉNÉRALE — CONSTANTINE</Eyebrow>
<h1 className="text-display balance">
  Votre santé entre des mains{" "}
  <span className="text-display-emph">expertes</span> et{" "}
  <ShimmerText>humaines</ShimmerText>
</h1>
```

### 5.3 Announcement badge (above hero)

```tsx
<AnnouncementBadge href="/reservation">
  Nouveau — Téléconsultation disponible sur WhatsApp
</AnnouncementBadge>
```

### 5.4 Services grid — BENTO

The Services section in `components/sections/ServicesSection.tsx` is restyled into a bento. 8 services + 1 CTA tile = 9 tiles. Suggested layout (`grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4`):

```
[diabète           ][thyroïde         ][échographie      ][CTA tile         ]
[obésité/nutrition ][maladies chro.   ][suivi médical    ][pédiatrie        ]
[ECG (wide row-span on lg)            ]
```

Or simpler: `grid-cols-2 lg:grid-cols-4 gap-4`, one row span on one card to add visual texture (`lg:row-span-2` on the "Diabète" card since it's the flagship). The CTA tile is non-link, with a `<Button variant="whatsapp">` inside.

Use `<BentoCard>` for every service. Pass `icon` (resolved from lucide name via the existing pattern), `tint` (service.color from data), `title`, `description` (use `service.summaryFr`/`summaryAr`), `href={`/services/${slug}`}`.

### 5.5 Testimonials — DOUBLE MARQUEE

Replace the current carousel/grid with two `<MarqueeRow>`:
- Row 1 (left-scroll, normal speed): 3 testimonials, duplicated for visual richness
- Row 2 (reverse-scroll, slower): 2 testimonials, duplicated

Each card wrapped in `w-80 shrink-0` so they don't squish. Card chrome:
```tsx
<figure className="w-80 shrink-0 rounded-card border border-border/60 bg-card p-5 shadow-soft transition-all duration-300 hover:shadow-soft-lg hover:-translate-y-0.5">
  <div className="flex items-center gap-3">
    <DoctorAvatar size="sm" />  {/* or use existing TestimonialCard avatar */}
    <div>
      <div className="text-sm font-semibold">{t.nameFr}</div>
      <div className="flex items-center gap-1"><GoogleIcon /> <Stars rating={t.rating} /></div>
    </div>
  </div>
  <blockquote className="mt-3 text-sm text-muted-foreground line-clamp-4">"{t.contentFr}"</blockquote>
</figure>
```

Section structure:
```tsx
<section className="section section-alt overflow-hidden">
  <Eyebrow align="center">AVIS GOOGLE VÉRIFIÉS</Eyebrow>
  <h2 className="text-display-section text-center balance">Ce que disent nos patients</h2>
  <div className="mt-12 space-y-4">
    <MarqueeRow speed="slow">[ROW_1 cards]</MarqueeRow>
    <MarqueeRow reverse speed="slow">[ROW_2 cards]</MarqueeRow>
  </div>
  <div className="mt-10 text-center">
    <Button variant="outline" asChild><a href={GMAPS_URL}>Voir tous les avis</a></Button>
  </div>
</section>
```

### 5.6 Hero structure — full rewrite

```tsx
<section id="hero" className="relative isolate overflow-hidden min-h-[100svh] flex flex-col">
  <BgGradient variant="hero" />
  <RingArch />
  <div className="container relative flex flex-1 flex-col items-center justify-center text-center pt-32 pb-20 gap-8">
    <AnnouncementBadge href="/reservation">…</AnnouncementBadge>
    <Eyebrow align="center">…</Eyebrow>
    <h1 className="text-display balance max-w-4xl">…</h1>
    <p className="text-subhead max-w-xl">…</p>
    <div className="flex items-center gap-4">
      <HairlineFlank side="left" width="lg" className="hidden md:block" />
      <Button variant="ghost">…</Button>
      <Button variant="whatsapp">…</Button>
      <HairlineFlank side="right" width="lg" className="hidden md:block" />
    </div>
    {/* Stat strip (the small trust strip) — kept here under CTAs as the 1-row variant */}
    <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm text-muted-foreground">
      <span><strong className="text-foreground">+10 ans</strong> d'expérience</span>
      <span className="opacity-40">·</span>
      <span><strong className="text-foreground">5★</strong> 15 avis Google</span>
      <span className="opacity-40">·</span>
      <span><strong className="text-foreground">IDF / EASD</strong></span>
      <span className="opacity-40">·</span>
      <span><strong className="text-foreground">DAR</strong></span>
    </div>
  </div>
</section>
```

The standalone `<TrustStripSection />` becomes redundant — **remove it from the homepage compose** (move trust stats into hero, as above). Don't delete the component; just don't render it on `/`.

### 5.7 Sections that get the eyebrow + display-section heading pattern

For every section that has a heading (Services, TrustSection, Testimonials, Reservation, Location, BlogTeaser, etc.), apply:

```tsx
<div className="mb-12 text-center md:mb-16">
  <Eyebrow align="center">[CATEGORY]</Eyebrow>
  <h2 className="text-display-section mt-4 balance">[HEADING]</h2>
  <p className="text-subhead mt-4 max-w-2xl mx-auto pretty">[SUBHEAD]</p>
</div>
```

### 5.8 Reveal animations

Wrap each section's main content in `<Reveal stagger>` so first-paint feels intentional:

```tsx
<Reveal stagger>
  <div>card 1</div>
  <div>card 2</div>
  …
</Reveal>
```

For section headings, use `<Reveal>` (non-stagger).

### 5.9 Footer (Station 2A only)

Rewrite to match Upscayl-style footer scale:

```tsx
<footer className="relative bg-foreground/[0.02] border-t border-border">
  <div className="container py-20">
    <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
      <div>
        <div className="text-5xl md:text-6xl font-display tracking-tighter">Omni-Diabétologie<span className="text-primary">.</span></div>
        <p className="mt-4 text-muted-foreground max-w-xs">{SITE.tagline.fr}</p>
        <div className="mt-6 flex items-center gap-2">…social icons in <SocialIcon> style…</div>
      </div>
      <FooterColumn title="Navigation" links={NAV_LINKS} />
      <FooterColumn title="Légal" links={[…]} />
      <FooterColumn title="Contact" links={[phone, email1, email2]} />
    </div>
  </div>
  <div className="border-t border-border bg-card/30">
    <div className="container flex flex-col items-center justify-between gap-3 py-6 text-xs text-muted-foreground md:flex-row">
      <span>{SITE.copyright}</span>
      <span>El Khroub, Constantine — Algérie</span>
    </div>
  </div>
</footer>
```

`<SocialIcon>` pattern (Upscayl-borrowed) — define inline in Footer:
```tsx
<a className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary">
  <Facebook className="h-4 w-4" />
</a>
```

### 5.10 Header (Station 2A)

Wrap existing header content in `<NavPill scrolled={scrolled}>`. Pill is fixed-position, centered, `top-4`, max-width `lg:max-w-5xl xl:max-w-6xl`. `scrolled` boolean toggled by a scroll listener (50px threshold).

The current `Header.tsx` already exists — just refactor its outer chrome to NavPill, keep its nav/lang/CTA contents.

### 5.11 Admin restyle (Station 2B scope)

Admin keeps its dense functional layout but adopts the new palette:
- Sidebar: `bg-card`, `border-border/60`, item active state uses `bg-primary-light text-primary`
- Topbar: hair-bordered, `bg-card/90 backdrop-blur-sm`
- KPI cards: `card-soft` class with `card-soft-hover`, brand-tinted icon chip via the bento icon pattern
- DemoBanner: amber palette but with `rounded-2xl border bg-card/60 backdrop-blur-sm` instead of flat amber
- All cards/tables: `border-border/60`, `rounded-card` (24px), `shadow-soft`
- Charts: keep recharts but pass `colors={["hsl(var(--primary))","hsl(var(--accent))","hsl(var(--primary-light))","#94a3b8"]}` and shrink axis font sizes for density
- Replace any inline `rounded-lg` with `rounded-2xl` for cards (the standard radius bumps up)

---

## 6. What stays unchanged

- All routes, page structure, copy, file paths
- All data files (`lib/data/*`), locales (`locales/*`), content (`content/blog/*`)
- All cross-station contracts (Service, Testimonial, Post types)
- Page-level `metadata` exports
- JSON-LD components
- PWA manifest
- WhatsApp utils, analytics events, hours utils, constants

---

## 7. Acceptance

- Hero feels editorial and confident, not "marketing template"
- Service grid feels rich and varied (bento), not "card row"
- Testimonials feel alive (marquee, not static)
- Footer feels like a real brand sign-off, not just nav rehash
- Admin still functional, but visually consistent with the new public side
- Mobile is still mobile-first — no horizontal scrolls
- Reduced-motion respected (Lenis bails, animations short-circuit)

---

## 8. Do not run

`npm run build` or `npm run dev` — head chef integrates at the end. Cross-station imports may not all resolve mid-write; trust the integration pass.
