# Omni-Diabétologie — Phase 1 SPEC (locked content)

Authoritative copy for all builders. Each station reads its relevant section.
Cross-cutting rules live in `BUILD_MANIFEST.md`.

---

## §A — Homepage sections (Station A owns)

The homepage is composed of 9 ordered sections. Each renders inside `app/(fr)/page.tsx`. All FR copy below is locked.

### A.1 Hero (`HeroSection`)

- Full-width, `min-h-[100svh]`, `.hero-gradient` background, `.pattern-overlay` for the subtle dot mesh
- Left-aligned on desktop, centered on mobile

Content (top → bottom):

1. `<DoctorAvatar />` — 120px mobile / 180px desktop, ring + soft shadow
2. Superlabel (small caps, accent color): `DIABÉTOLOGUE & MÉDECINE GÉNÉRALE — CONSTANTINE`
3. Display heading: **Votre santé entre des mains expertes et humaines**
4. Subheading (white/80): *Diabète, obésité, thyroïde, nutrition et suivi chronique — Dr Brahim Cherfia vous accompagne à chaque étape.*
5. Trust badges row (white outlined pills):
   - ✓ IDF/EASD Certifié
   - ✓ +10 ans d'expérience
   - ✓ 5★ · 15 avis Google
6. Primary CTA: `<Button variant="whatsapp" size="xl">` with `<WhatsAppIcon />` icon — label "Prendre rendez-vous sur WhatsApp"
   - href = `buildReservationWhatsApp({ firstName: "" })` from `@/lib/utils/whatsapp`
7. Secondary CTA: `<Button variant="ghost">` "Découvrir mes services" — anchor scroll to `#services`
8. Micro-line below CTAs: `📞 Urgences : +213 562 31 29 35` (tel: link)
9. Scroll indicator: animated chevron at bottom

### A.2 Trust strip (`TrustStripSection`)

- Full-width, `bg-primary/5`, `py-6`
- 2×2 grid mobile, 4-column row desktop:
  - **+10 ans** / D'expérience
  - **5 ★** / Note Google · 15 avis
  - **IDF / EASD** / Certifié
  - **24/7** / Suivi WhatsApp

### A.3 Services (`ServicesSection`)

- Anchor `#services`
- Heading (centered): **Nos spécialités**
- Sub: *Une prise en charge complète de votre santé métabolique*
- Grid: 2 cols mobile / 4 cols desktop
- Iterate `SERVICES` from `@/lib/data/services` (Station B). Render `<ServiceCard service={s} />`.
- Card shape per BUILD_MANIFEST §6: icon in colored circle (48px), H3 title, 2-line summary, "En savoir plus →" link to `/services/[slug]`

### A.4 Trust section (`TrustSection` — "Why trust Dr. Cherfia")

- Two-column desktop (photo left, content right); single column mobile, photo first
- Left: `<DoctorAvatar size="xl" rounded="2xl" />` — placeholder until photo received
- Right:
  - Superlabel: `POURQUOI ME FAIRE CONFIANCE`
  - H2: **Une médecine centrée sur vous, pas sur l'ordonnance**
  - Paragraph (doctor's voice, first-person):
    > Depuis plus de 10 ans, j'accompagne les patients de Constantine dans la gestion du diabète, de l'obésité et des maladies chroniques. Mon approche repose sur l'écoute, l'explication, et un suivi personnalisé dans la durée.
  - `<CertificationList />` (data from `@/lib/data/certifications` — Station B)
  - Blockquote (styled, italic, primary accent border-left):
    > Je ne traite pas un dossier — j'accompagne une personne.

### A.5 Testimonials (`TestimonialsSection`)

- Heading: **Ce que disent nos patients**
- Sub: *Avis vérifiés Google Business*
- Carousel mobile (swipeable, snap), 3-col grid desktop
- Iterate `TESTIMONIALS` from `@/lib/data/testimonials` (Station B — 5 items)
- Card: opening quote glyph, quote text, 5-star row, name + role, Google badge
- Below grid: link "Voir tous les avis Google →" → `LOCATION.googleMapsUrl`

### A.6 Reservation (`ReservationSection`)

- Heading: **Prendre rendez-vous** / *Simple, rapide, sans attente*
- White card, `max-w-2xl`, centered, `rounded-2xl shadow-lg`
- Embeds `<ReservationForm variant="section" />`
- Below form: contact details + hours summary using `getGroupedHoursSummary("fr")`

### A.7 Location (`LocationSection`)

- Heading: **Nous trouver**
- Two-col desktop (text left, map right); stacked mobile (text first)
- Left:
  - Address block (FR): cabinet name (FR) from `DOCTOR.cabinetNameFr`, then `LOCATION.fullAddressFr`
  - "Ouvrir dans Google Maps →" link to `LOCATION.googleMapsUrl`
  - Directions hint: "À 10 minutes du centre de Constantine — Parking disponible à proximité"
- Right: `<iframe>` Google Maps embed (`LOCATION.googleMapsEmbedUrl`), rounded-2xl, shadow-md, `loading="lazy"`, title set

### A.8 Blog teaser (`BlogTeaser` — owned by Station B, imported by Station A's page)

- 3 cards, latest articles
- CTA below: "Voir tous les articles →" → `/blog`

### A.9 Footer (`Footer` — Station A)

Three columns desktop, stacked mobile:
- **Left:** wordmark + tagline `SITE.tagline.fr`
- **Center:** nav links from `NAV_LINKS` + social row (Facebook icon → `SOCIAL.facebook`, Google icon → `LOCATION.googleMapsUrl`)
- **Right:** contact block + grouped hours summary

Bottom bar (full width separator above):
- `SITE.copyright`
- "Mentions légales" → `/mentions-legales`
- Address line in muted tone

---

## §B — Service detail template (Station A page, Station B data)

`app/(fr)/services/[slug]/page.tsx` — uses `getServiceBySlug` from `@/lib/data/services`.

Template sections:
1. **Hero** — `bg-primary`, gradient. Service title (H1), icon, 1-paragraph summary
2. **Qu'est-ce que c'est** — 2-col: definition + who it's for / right: illustration or quote pull
3. **Quand consulter** — bulleted symptom/situation list
4. **Notre approche** — how Dr Cherfia handles this condition
5. **CTA block** — "Prendre rendez-vous pour [service]" → `buildServiceInquiryWhatsApp(slug, "fr")`
6. **Services connexes** — 3 related cards
7. **Témoignage** — 1 relevant testimonial

`generateStaticParams` returns all 8 slugs. `generateMetadata` builds page-specific OG/title using service data.

---

## §C — About page (`/a-propos`)

1. Hero strip: doctor photo + name + title `DOCTOR.title.fr`
2. **Biographie** — 3 paragraphs (background/training · philosophy · Constantine community commitment)
3. **Certifications** — vertical timeline of certs from `@/lib/data/certifications`
4. **Formations et congrès** — list with dates
5. Patient philosophy blockquote (same line as TrustSection)
6. CTA: `<Button variant="whatsapp" />`

---

## §D — Reservation page (`/reservation`)

Standalone version of homepage Section 6, plus:
- "Comment se déroule une consultation ?" — 3-step visual (Prise de RDV → Consultation → Suivi)
- "Ce qu'il faut apporter" — checklist (carte d'identité, ordonnances précédentes, derniers bilans, liste de médicaments)
- "Téléconsultation" — short paragraph + WhatsApp Video instructions

---

## §E — Mentions légales (`/mentions-legales`)

Single merged page covering:
- Mentions légales: owner (Dr Cherfia), address, phone, email, host (Vercel Inc.)
- Politique de confidentialité: site stores no personal data; reservation form opens WhatsApp; GA4 with anonymized IP
- Cookies: only GA4 cookies; how to disable

Layout: narrow container (`max-w-2xl`), prose styling, h2 anchored sections, last-updated date.

---

## §F — Blog (Station B owns)

### F.1 `/blog` index

- Hero: **Éducation Santé — Comprendre pour mieux vivre**
- Search bar (client-side filter by keyword across title + summary)
- Filter tabs: Tous · Diabète · Nutrition · Thyroïde · Prévention
- Grid: 3 cols desktop, 1 col mobile
- Each card: header image (placeholder if missing), category badge, title (H3), 2-line summary, date, "Lire l'article →"

### F.2 `/blog/[slug]`

- Header: title (H1), author "Dr Brahim Cherfia", date, category, reading time
- Sticky TOC on desktop (left rail, hidden mobile)
- Article body: MDX rendered with prose styling
- Author bio card at bottom
- 3 related articles
- CTA: "Vous avez des questions ? Prenez rendez-vous" + WhatsApp button

### F.3 Seed articles (3, in MDX with frontmatter)

**Article 1 — `diabete-type-2-comprendre-prevenir-controler.mdx`** (FR + AR)
- Category: Diabète · 700 words FR
- Sections: Qu'est-ce que le diabète de type 2 · Les facteurs de risque en Algérie · Objectifs glycémiques · Changements de mode de vie · Quand consulter

**Article 2 — `jeune-ramadan-diabete-guide.mdx`** (FR + AR)
- Category: Diabète · 800 words FR
- Sections: Le jeûne et le diabète · Recommandations IDF-DAR · Stratification du risque · Adaptation des traitements · Signes d'alerte

**Article 3 — `obesite-surpoids-approche-medicale.mdx`** (FR only)
- Category: Nutrition · 600 words FR
- Sections: L'obésité n'est pas une question de volonté · L'IMC en contexte algérien · L'approche métabolique · Quand consulter un médecin

Frontmatter shape:
```yaml
title: "..."
slug: "..."
category: "Diabète" | "Nutrition" | "Thyroïde" | "Prévention"
excerpt: "1 sentence summary"
date: "2026-05-22"
readingTime: 6
locale: "fr" | "ar"
coverImage: "/images/blog/<slug>.jpg"
```

---

## §G — Static data layer (Station B owns)

### G.1 `lib/data/services.ts`

```ts
export interface Service {
  slug: ServiceSlug;
  icon: keyof typeof LucideIcons;        // string name; consumer imports from lucide
  color: string;                          // hex for icon bg
  titleFr: string;
  titleAr: string;
  summaryFr: string;
  summaryAr: string;
  whatIsItFr: string;                     // 1-paragraph definition
  whatIsItAr: string;
  whenToConsultFr: string[];              // 4-6 bullets
  whenToConsultAr: string[];
  ourApproachFr: string;                  // 1-2 paragraphs
  ourApproachAr: string;
  relatedSlugs: ServiceSlug[];            // 3 others
  relatedTestimonialIndex: number;        // index into TESTIMONIALS
}

export const SERVICES: Service[] = [...]   // all 8
export const getServiceBySlug = (slug: string) => ...
```

Service mapping (icon · color):
- `diabete` · `Activity` · `#E8F5F0`
- `obesite-nutrition` · `Scale` · `#FFF8E8`
- `thyroide` · `Zap` · `#F0F4FF`
- `maladies-chroniques` · `HeartPulse` · `#FFF0F0`
- `ecg` · `Heart` · `#FFE8F0`
- `echographie` · `Scan` · `#E8F0FF`
- `suivi-medical` · `ClipboardList` · `#F0FFE8`
- `consultation-enfants` · `Baby` · `#FFF5E8`

### G.2 `lib/data/testimonials.ts`

5 items, all 5★, source "google", real-Algerian-name patterns. Use the paraphrased content from SPEC §A.5:

1. Karim D. — "Docteur très attentif, prend le temps d'expliquer chaque étape du traitement. Je recommande sans hésiter."
2. Fatima B. — "Grande attention, explications claires, très professionnel. Il répond patiemment à toutes les questions."
3. Ahmed L. — "Médecin compétent, toujours à l'écoute. Je suis suivi depuis 2 ans pour mon diabète et je suis très satisfait."
4. Nassim K. — "Un docteur de premier ordre, que Dieu vous accorde le succès dans votre service aux patients."
5. Samira M. — "Merci pour votre réactivité et votre disponibilité. Consultation rapide et rassurante."

Provide AR translations for each.

### G.3 `lib/data/certifications.ts`

5 items in this order:
- 20ème Cours International de Diabétologie — JMS Pr Malek (2024)
- Certificats IDF/EASD — Études continues en Diabétologie (2023–2025)
- Certificat Diabète et Ramadan (DAR) (2023)
- Médecine générale et suivi chronique (formation continue)
- ECG et échographie en cabinet (formation continue)

Each: `{ id, year, titleFr, titleAr, issuer, descriptionFr, descriptionAr }`.

### G.4 `lib/data/assets.ts`

```ts
export const ASSETS = {
  doctor: { portrait: "/images/doctor/portrait.jpg" /* PLACEHOLDER */, ... },
  cabinet: { ... },
  certs: { idfEasd, jmsMalek, dar },
  og: { default: "/images/og/og-default.jpg" }
};
```

Add a `PLACEHOLDERS_NEEDED.md` note at top of file enumerating which paths are unresolved.

---

## §H — Admin dashboard (Station C owns)

All admin routes under `/admin/*`. **No auth in Phase 1** — design as if behind a future gate. Add a banner "Mode démo — données fictives" on every admin page so it's obvious not real.

### H.1 Admin shell — `app/admin/layout.tsx`

- Persistent left sidebar (collapsible on tablet, drawer on mobile) with nav:
  - Tableau de bord (LayoutDashboard icon) → `/admin`
  - Agenda (Calendar) → `/admin/agenda`
  - Rendez-vous (CalendarCheck) → `/admin/rdv`
  - Patients (Users) → `/admin/patients`
  - Statistiques (BarChart3) → `/admin/stats`
  - SEO (Globe) → `/admin/seo`
  - Articles (FileText) → `/admin/blog`
- Top bar: search box (mock), notification bell (mock), avatar dropdown with "Voir le site" link to `/`
- Demo banner: `<Alert variant="warning">Mode démo — données fictives</Alert>` rendered at top of each page

### H.2 Dashboard home — `/admin`

- 4 KPI cards: RDV cette semaine · Nouveaux patients (30j) · Taux confirmation · Note Google
- "Activité récente" feed (5 latest RDVs)
- "Prochains RDV" list (next 5 by date)
- Quick action buttons: Nouveau RDV · Nouveau patient · Nouvel article

### H.3 Agenda — `/admin/agenda`

- Calendar view (week toggle + month toggle, no day view in Phase 1)
- Time slots per opening hours from `getAllHours("fr")`
- Render mock RDVs as event blocks; clicking opens detail drawer
- New-RDV button → opens form drawer

### H.4 RDV — `/admin/rdv`

- List table: patient name · service · date/time · type (cabinet/téléconsultation) · status badge
- Filter chips: Tous · En attente · Confirmés · Reportés · Terminés
- Search by patient name
- Row click → detail drawer with status flow buttons (Confirmer / Reporter / Annuler / Terminer)

### H.5 Stats — `/admin/stats`

Use recharts. 4 cards:
- **RDV par semaine** — line chart, 12 weeks
- **Répartition par service** — donut chart, 8 segments
- **Tunnel de conversion** — bar funnel (visites → form → WhatsApp envoyé)
- **Croissance patients** — area chart, 6 months

### H.6 SEO — `/admin/seo`

- Pages list (homepage, 8 services, about, blog index, 3 articles)
- Each row: title · meta description · status badge (OK / À améliorer)
- Click → edit drawer with title/description fields + character counter (60/160 limits)
- Bottom card: "Mots-clés ciblés" — track keywords from SPEC §I (read-only list)

### H.7 Blog editor — `/admin/blog`

- Articles list: title · category · status · date · views
- "Nouvel article" CTA
- Edit screen: title, slug (auto), category select, excerpt textarea, cover image URL, MDX body (textarea — no rich editor in Phase 1)
- Right rail: preview button (opens modal), save draft, publish toggle
- Publish status: brouillon / publié

### H.8 Patients — `/admin/patients`

- Table: name, age, primary condition, last visit, phone, next RDV
- Search + filter (by condition, by status)
- Row click → `/admin/patients/[id]` profile
- Profile: contact panel, history timeline, attached documents (mock), notes (textarea, save mock)

### H.9 Mock data — `lib/admin/mock.ts`

Generate ~30 patients, ~80 RDVs across past 12 weeks + next 4 weeks, plausible Algerian names, services drawn from the 8-slug list.

---

## §I — Target SEO keywords

| Keyword | Target page |
|---|---|
| médecin diabétologue Constantine | homepage |
| cabinet diabète Constantine | homepage |
| diabétologue Constantine Algérie | homepage |
| ECG Constantine | /services/ecg |
| échographie Constantine | /services/echographie |
| diabète Ramadan jeûne | blog article 2 |
| obésité médecin Constantine | /services/obesite-nutrition |
| suivi diabète type 2 | blog article 1 |

---

## §J — i18n / SEO / PWA (Station D)

### J.1 AR mirror routes

For every FR page under `app/(fr)/`, Station D creates the AR equivalent under `app/ar/` that:
- Imports the same section components from `@/components/sections/*`
- Passes `locale="ar"` prop
- Sets `dir="rtl"` and `font-arabic` via `app/ar/layout.tsx`

Section components accept `locale` prop and switch copy via inline ternary (no key-based dict for sections — saves coordination).

### J.2 `locales/<locale>/<ns>.json`

Used by client-side and form components only. Namespaces:
- `common.json` — generic UI: buttons, nav, footer, hours labels
- `services.json` — service short labels for filters
- `reservation.json` — form labels + error messages
- `blog.json` — categories, "read more", "related"
- `about.json` — section labels

### J.3 JSON-LD per page

Owned by Station D in `components/seo/JsonLd.tsx`:
- Homepage: `Physician` + `MedicalBusiness` (per Phase 1 spec §6.2)
- Service page: `MedicalCondition` + `MedicalTherapy`
- Blog article: `BlogPosting` + optional `FAQPage`
- About page: `Physician` (richer profile)
- All pages: `BreadcrumbList`

### J.4 PWA

- `public/manifest.json` per spec §7.1
- Service worker via @ducanh2912/next-pwa (already wired in `next.config.mjs`)
- `app/offline/page.tsx` — bilingual fallback: "Pas de connexion — Appelez-nous : +213 562 31 29 35"
- Icons: provide a single SVG mask + at least `icon-192.png` and `icon-512.png` (D can use a simple monogram render — Phase 1 placeholder acceptable)

### J.5 GA4

- Use `@next/third-parties/google` → `<GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID} />` in root layout (if env var set)
- Hook `Events.*` from `lib/utils/analytics.ts` into WhatsApp CTAs (Station A wires the calls, Station D provides the script)

---

## §K — Performance budget (head chef enforces at integration)

- LCP < 2.0s on 4G
- Initial JS gz < 180KB
- Lighthouse PWA ≥ 95 · SEO = 100 · A11y ≥ 95
- All images via `next/image`, AVIF/WebP, explicit width/height
- Hero photo: `priority` and below-fold images lazy
- No CLS from font swaps (next/font handles)

---

## §L — Open assets (placeholders until provided)

| Asset | Where it's expected | Placeholder strategy |
|---|---|---|
| Doctor portrait | Hero, About, Trust section | `<DoctorAvatar>` initials BC in primary gradient |
| Cabinet interior | Location, About | Soft geometric SVG in brand colors |
| Certificates | About timeline, Trust | Certificate-shaped card with bullet text only |
| Service illustrations | Service detail hero | Solid color with large Lucide icon |
| OG default image | OG meta | Generated text-only OG via `og:image/route.ts` (Station D may add) |

All asset paths centralized in `lib/data/assets.ts` (Station B).
