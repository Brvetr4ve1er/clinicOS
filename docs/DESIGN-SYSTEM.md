# Design System — **Verdant** (current)

> A calm, trustworthy system for the modern clinic.
> Evergreen for trust, terracotta reserved exclusively for booking, Fraunces for soul, Hanken for clarity, Space Mono for the small print.

This is the active design language as of the last session. For the evolution from V1 → DS2 → Verdant, see [`MIGRATION-NOTES.md`](./MIGRATION-NOTES.md).

---

## 1. The rule of one

**Terracotta `#C8502C` appears on one kind of element and one only: the booking action.**

That includes:
- The sticky floating WhatsApp button (bottom-right on LTR, bottom-left on RTL)
- "Prendre rendez-vous" / "Prendre RDV" CTAs anywhere (hero, header, service detail, blog CTA, about CTA)
- The reservation form submit button
- The accent badge on the announcement bar above hero

Everything else is **evergreen primary** (filled), **evergreen outline**, or **ghost**. The eye should always know where to go without thinking.

The button system enforces this:

```tsx
<Button variant="accent">…</Button>          // ✅ Terracotta — booking
<Button variant="whatsapp">…</Button>        // ✅ Alias — also terracotta (back-compat)
<Button variant="primary">…</Button>         // Evergreen — Call clinic, View services, etc.
<Button variant="outline">…</Button>         // Quiet — secondary
<Button variant="ghost">…</Button>           // Tertiary — link-like
```

---

## 2. Color tokens

All colors live in `app/globals.css` as HSL components. Tailwind exposes them via `hsl(var(--token))`.

| Token | HSL | Hex | Used for |
|---|---|---|---|
| `--background` | `44 38% 97%` | `#FBF9F4` | Body — warm ivory |
| `--foreground` | `155 14% 12%` | `#1B2320` | Body text — ink |
| `--surface` | `0 0% 100%` | `#FFFFFF` | Cards, drawers |
| `--surface-alt` | `44 38% 95%` | — | Alternating sections |
| `--surface-paper` | `38 28% 96%` | — | Warmer paper for cards on canvas |
| `--primary` | `172 56% 20%` | `#15514A` | **Evergreen** — trust/calm |
| `--primary-deep` | `172 60% 15%` | `#0F3D38` | Primary hover / press |
| `--primary-light` | `156 27% 89%` | `#DCEAE4` | Primary tint surfaces |
| `--accent` | `17 65% 48%` | `#C8502C` | **Terracotta** — booking CTAs |
| `--accent-deep` | `17 70% 39%` | `#A93D1E` | Accent hover, eyebrow text |
| `--accent-light` | `17 65% 92%` | `#F7E6DD` | Accent tint surfaces |
| `--muted` | `40 18% 92%` | — | Muted backgrounds |
| `--muted-foreground` | `150 5% 38%` | `#5B655F` | Muted text |
| `--border` | `40 25% 87%` | `#E8E2D5` | Warm border |

A slate scale (`--slate-50` → `--slate-900`) is retained for opacity-based hierarchy where a colored neutral isn't ideal.

### Body background

Three layers, computed at the body element:

```css
body {
  background:
    radial-gradient(1200px 600px at 85% -5%, hsl(var(--primary-light) / 0.85), transparent 55%),
    radial-gradient(900px 500px at 0% 100%, hsl(var(--accent-light) / 0.8), transparent 50%),
    hsl(var(--background));
  background-attachment: fixed;
}
```

Plus a fixed paper-grain noise overlay at `::before` (opacity 0.32, `mix-blend-mode: multiply`).

### Contrast (WCAG AA)

- White on `--primary` ≈ 9.2:1 ✅
- White on `--accent` ≈ 4.6:1 ✅
- `--foreground` on `--background` ≈ 13:1 ✅
- `--accent-deep` on `--background` (eyebrow text) ≈ 5.1:1 ✅

---

## 3. Typography

| Token / class | Font | Weight | Size | Use |
|---|---|---|---|---|
| `.text-display` | Fraunces | 600 | `clamp(2.5rem, 6.5vw, 4.25rem)` | Hero H1 |
| `.text-display-section` | Fraunces | 600 | `clamp(1.75rem, 3.5vw, 2.5rem)` | Section heading |
| `.text-display-mega` | Fraunces | 600 | `clamp(2.25rem, 5.5vw, 3.75rem)` | CTA-bottom mega |
| `.text-h1` | Fraunces | 600 | `clamp(1.75rem, 3vw, 2.5rem)` | Page H1 |
| `.text-h2` | Fraunces | 600 | `clamp(1.375rem, 2.4vw, 1.875rem)` | Card / sub heading |
| `.text-h3` | Fraunces | 500 | `clamp(1.125rem, 1.5vw, 1.4375rem)` | Item title |
| `.text-eyebrow` | Space Mono | 500 | `0.75rem` | Section eyebrow (`--accent-deep` color, 0.22em tracking, uppercase) |
| `.text-eyebrow-muted` | Space Mono | — | `0.7rem` | Quiet eyebrow (`--muted-foreground`) |
| `.text-subhead` | Hanken Grotesk | — | `1rem md:1.125rem` | Subheadings |
| `.serif-em` | Fraunces italic | 600 | inherit | Emphasis span in a headline — primary color |
| `.serif-em-accent` | Fraunces italic | 600 | inherit | Emphasis span — accent color |
| Body | Hanken Grotesk | 400/500 | `1rem` / 1.5 | Default body |
| Metadata, monospace | Space Mono | 400 | `0.75rem` | Hours, dates, status pills, tabular numbers |

**Italic emphasis pattern:**

```tsx
<h1 className="text-display balance">
  Care that feels <em className="serif-em">human</em>, on a schedule that respects yours.
</h1>
```

---

## 4. Spacing scale

CSS custom properties: `--s1: 4px` → `--s9: 96px` (4, 8, 12, 16, 24, 32, 48, 64, 96).

Tailwind utility classes use the standard 4px scale (`p-4`, `gap-6`, etc.). The custom properties are available for inline styles where the canonical Verdant rhythm needs to be referenced.

Section rhythm: `.section` = `py-20 md:py-28`. Alternating sections: add `.section-alt` for slightly deeper ivory.

---

## 5. Radii

| Token | Value |
|---|---|
| `rounded-sm` | 8px |
| `rounded-md` | 12px |
| `rounded-lg` (default `--radius`) | 18px |
| `rounded-xl` | 28px |
| `rounded-card` | 28px (alias of xl) |
| `rounded-pill` | 9999px |

**Buttons:** `rounded-pill` always.
**Cards:** `rounded-lg` (18px) or `rounded-card` (28px for big content tiles).
**Inputs:** `rounded-sm` (8px) — quiet, formal.

---

## 6. Elevation (shadows)

Warm, ink-tinted shadows. Three steps + an accent-tinted bloom for the booking buttons.

```css
--sh-sm:     0 1px 2px rgba(27,35,32,.06), 0 1px 3px rgba(27,35,32,.05);
--sh-md:     0 4px 12px rgba(27,35,32,.07), 0 2px 4px rgba(27,35,32,.05);
--sh-lg:     0 18px 40px -12px rgba(21,81,74,.22), 0 6px 14px rgba(27,35,32,.06);
--sh-accent: 0 6px 16px -4px rgba(200,80,44,.45);
```

Tailwind: `shadow-sm`, `shadow` / `shadow-md`, `shadow-lg`, `shadow-accent`, `shadow-soft`, `shadow-soft-lg`.

---

## 7. Component primitives

All under `components/ui/`. Locale-aware where applicable.

### Button (`button.tsx`)

Variant list (see §1 for the rule):
- `accent` (terracotta — booking)
- `primary` (evergreen)
- `whatsapp` (back-compat alias → accent)
- `outline` (inset-shadow ring around primary)
- `ghost` (transparent, hover bg)
- `secondary`, `destructive`, `link`

Sizes: `sm` (h-9), `md` (h-11, default), `lg` (h-12), `xl` (h-14), `icon` (square h/w-11).

### Eyebrow (`eyebrow.tsx`)

```tsx
<Eyebrow align="center">FAMILY MEDICINE · CONSTANTINE</Eyebrow>
```

Renders as a Space-Mono, uppercased, terracotta-deep label with a hairline before it.

### AnnouncementBadge (`announcement-badge.tsx`)

Pill with pulse-dot. `dotTone="success" | "primary" | "warning"`. Optional `href` makes it a Link.

```tsx
<AnnouncementBadge href="/reservation">
  Nouveau — Téléconsultation disponible sur WhatsApp
</AnnouncementBadge>
```

### BgGradient (`bg-gradient.tsx`)

Three animated radial blobs (primary, mint, gold) for hero backdrops. `variant="hero" | "section"`.

### RingArch (`ring-arch.tsx`)

Concentric SVG arcs in primary tint. Decorative-only, `aria-hidden`.

### MarqueeRow (`marquee-row.tsx`)

```tsx
<MarqueeRow speed="slow" pauseOnHover>{cards}</MarqueeRow>
<MarqueeRow reverse speed="slow">{cards}</MarqueeRow>
```

Duplicates children for seamless loop. `fade` prop adds CSS mask edges (default true).

### BentoCard (`bento-card.tsx`)

Rich service tile. Hover lift + inner gradient sweep. Pass `icon`, `tint`, `title`, `description`, `href`, optional `ctaLabel`.

### NavPill (`nav-pill.tsx`)

Glass container for the floating header. Pass `scrolled` boolean to thicken the chrome on scroll.

### ShimmerText (`shimmer-text.tsx`)

```tsx
<h2>Une médecine <ShimmerText>humaine</ShimmerText></h2>
```

3-stop gradient sweep on the text. Brand-locked colors (`--muted-foreground` → `--primary` → `--accent`).

### Reveal (`reveal.tsx`)

```tsx
<Reveal>            // single block, fades up on viewport entry
<Reveal stagger>   // direct children fade up with 50ms staggered delays
```

Wraps `useReveal` hook (`lib/hooks/useReveal.ts`). IntersectionObserver-based. CSS in globals.css.

### HairlineFlank (`hairline-flank.tsx`)

```tsx
<HairlineFlank side="left" width="lg" />
<Button variant="accent">Prendre RDV</Button>
<HairlineFlank side="right" width="lg" />
```

### WordRotator (`word-rotator.tsx`)

Vertical word-swap. Honors `prefers-reduced-motion` (falls back to a static joined list).

---

## 8. Component recipes (verbatim from Verdant spec)

### Status pills

```tsx
<span className="pill pill-ok"><span className="dot" />Ouvert · 09h–16h30</span>
<span className="pill pill-spec">Pédiatrie</span>
<span className="pill pill-accent">Téléconsultation</span>
```

### Doctor card placeholder

```tsx
<div className="card-soft p-6 text-center">
  <div className="mx-auto mb-4 grid h-24 w-24 place-items-center rounded-full"
       style={{ background: "linear-gradient(135deg, hsl(var(--primary-light)), hsl(var(--accent-light)))" }}>
    <span className="font-display text-3xl text-primary">BC</span>
  </div>
  <h3 className="text-h3">Dr Brahim Cherfia</h3>
  <p className="text-eyebrow-muted mt-1">Diabétologue</p>
  <Button variant="outline" size="sm" className="mt-4">Voir disponibilités</Button>
</div>
```

### Testimonial (deep evergreen background)

```tsx
<figure className="rounded-card bg-primary text-primary-foreground p-7 relative overflow-hidden">
  <span aria-hidden className="absolute -top-7 right-3 font-display text-[150px] leading-none text-white/[0.08]">"</span>
  <div className="text-amber-400 tracking-[3px] mb-3">★★★★★</div>
  <p className="font-display italic text-lg leading-snug">Booked online in two minutes and was seen the same afternoon. Felt looked after, not processed.</p>
  <div className="mt-4 text-sm opacity-85 font-semibold">— Yacine B., patient since 2024</div>
</figure>
```

(The current `TestimonialCard.tsx` uses a softer white-card chrome. Either is valid; the dark-primary card is the "hero testimonial" pattern.)

### Booking form

```tsx
<div className="card-soft p-7 shadow-md">
  <h3 className="text-h2 mb-5">Request an appointment</h3>
  <Label className="text-eyebrow-muted">Full name</Label>
  <Input className="bg-background mb-4" placeholder="Your name" />
  …
  <Button variant="accent" size="lg" className="w-full mt-2">Confirm request</Button>
</div>
```

---

## 9. Animation rules

- Hero entrance: subtle fade-up via Framer Motion (0.6s, ease-out)
- Section reveal: `<Reveal stagger>` wrapper, IntersectionObserver, one-shot
- WhatsApp sticky button: `animate-pulse-glow` (terracotta glow ring)
- Marquee: pure CSS, 28s linear infinite, pauses on hover
- `prefers-reduced-motion`: all animations short-circuit, Lenis disabled, scroll falls back to native

---

## 10. Accessibility

- All buttons have `aria-label` or visible text
- `:focus-visible` shows a 4px terracotta-tinted ring
- All form fields have `<Label>` associations
- Skip link in root layout
- All icon-only buttons have `sr-only` text
- Color contrast verified for body + button states (see §2)
- Honors `prefers-reduced-motion` globally (CSS + Lenis bypass)
- 18px minimum body size for Arabic (older readers)

---

## 11. Drop-in token block (for porting Verdant elsewhere)

```css
:root {
  /* color */
  --primary: #15514A; --primary-deep: #0F3D38; --primary-light: #DCEAE4;
  --accent:  #C8502C; --accent-deep:  #A93D1E; --accent-light:  #F7E6DD;
  --background: #FBF9F4; --surface: #FFFFFF;  --foreground: #1B2320;
  --muted-foreground: #5B655F; --border: #E8E2D5; --success: #2F7D5B;

  /* type */
  --font-display: 'Fraunces', Georgia, serif;
  --font-body:    'Hanken Grotesk', system-ui, sans-serif;
  --font-mono:    'Space Mono', monospace;

  /* radius */
  --radius-sm: 8px;  --radius-md: 12px;  --radius-lg: 18px;
  --radius-xl: 28px; --radius-pill: 9999px;

  /* elevation */
  --sh-md: 0 4px 12px rgba(27,35,32,.07), 0 2px 4px rgba(27,35,32,.05);
  --sh-lg: 0 18px 40px -12px rgba(21,81,74,.22);
}
```
