# Translation Audit — FR ↔ AR

**Project:** Omni-Diabétologie clinic website (Dr Brahim Cherfia, Constantine)
**Auditor role:** Translation Auditor (FR canonical, AR/RTL mirror)
**Date:** 2026-06-05
**Standard:** Modern Standard Arabic (fusha), demographic-tuned for 45–70 yo Algerian patients

---

## Executive summary

The Arabic side is in **excellent** shape — far better than the "built fast in parallel"
assumption suggested. All 5 JSON namespaces are at **100% key parity** with zero missing
keys in either direction. Every section/layout/service/form/trust/testimonial/doctor/blog
component is fully bilingual via either a `COPY[locale]` table, a `t(fr, ar)` helper, or
explicit `locale === "ar" ? … : …` ternaries — **no missing AR branches and no hardcoded
French strings leaking to AR users were found.** Both AR MDX articles are fluent, idiomatic
fusha with correct medical terminology (not machine translation). All 9 `app/ar/**` pages
pass `locale="ar"` correctly and contain fluent inline AR copy. RTL numerals and Arabic
punctuation are handled correctly.

- **Gaps found:** 1 (a French word in an AR JSON placeholder value)
- **Gaps fixed:** 1
- **Items flagged (not fixed, by design):** 4 (3 are legitimately non-translatable; 1 is a minor stylistic inconsistency)
- **Files touched:** 1 (`locales/ar/reservation.json`)

---

## Task 1 — Locales JSON key-parity diff

Compared `locales/fr/<ns>.json` against `locales/ar/<ns>.json` for all 5 namespaces.
Method: programmatic key-set diff + identical-value detection (Node script).

### Parity table (before → after)

| Namespace    | FR keys | AR keys | Missing in AR | Missing in FR | Identical values | Status |
|--------------|---------|---------|---------------|---------------|------------------|--------|
| common       | 90      | 90      | 0             | 0             | 3 (all legit)    | ✅ parity |
| services     | 24      | 24      | 0             | 0             | 0                | ✅ parity |
| reservation  | 49      | 49      | 0             | 0             | 1 → **0** (fixed)| ✅ parity |
| blog         | 39      | 39      | 0             | 0             | 0                | ✅ parity |
| about        | 14      | 14      | 0             | 0             | 0                | ✅ parity |

> Note: key counts (90/24/49/39/14) are the *flattened* counts the loader produces, slightly
> lower than raw JSON line counts because some lines are blank separators.

### Identical-value findings

| Namespace | Key | Value | Verdict |
|---|---|---|---|
| common | `common.languageFr` | `"Français"` | **Keep** — this is the FR language label shown in the language switcher; it must stay French. |
| common | `common.languageAr` | `"العربية"` | **Keep** — already Arabic in both files. |
| common | `trust.certified` | `"IDF / EASD · DAR"` | **Keep** — proper-noun acronyms, non-translatable per spec. |
| reservation | `reservation.form.email.placeholder` | `"votre@email.com"` | **FIXED** — `votre` is French. Changed AR value to `example@email.com` (locale-neutral RFC-2606 example, no French word). See Task-5 / fixes. |

**No keys were missing in either direction in any namespace.** No FR keys needed to be added.

---

## Task 2 — Section-component ternary scan

Grepped all of `components/sections/**`, `components/layout/**`, `components/service/**`,
`components/forms/**`, `components/trust/**`, `components/testimonial/**`,
`components/doctor/**`, `components/blog/**` for `locale === "ar"` / `locale === "fr"`
ternaries, `COPY[locale]` tables, and `t(fr, ar)` helpers. 26 files use locale branching.
Every one was read in full and audited for: missing AR branch, empty AR branch, AR branch
showing French text, and any hardcoded French string with **no** locale branch.

### Result: NO defects found. Every component is correctly bilingual.

Components audited and confirmed clean (AR branch present, fluent, no French bleed):

| Component | Bilingual mechanism | Notes |
|---|---|---|
| `sections/HeroSection.tsx` | `COPY[locale]` | Headline, stats, announcement, scroll hint all AR ✓ |
| `sections/ServicesSection.tsx` | inline ternaries | eyebrow/heading/sub/cta + data `titleAr/summaryAr` ✓ |
| `sections/TrustSection.tsx` | `COPY[locale]` | paragraph + quote in fluent AR ✓ |
| `sections/TrustStripSection.tsx` | `ITEMS[locale]` | stat labels AR ✓ |
| `sections/LocationSection.tsx` | inline ternaries | El Khroub → الخروب, Constantine → قسنطينة ✓ |
| `sections/ReservationSection.tsx` | inline ternaries | contact/hours headings AR ✓ |
| `sections/TestimonialsSection.tsx` | inline ternaries | eyebrow/heading/sub/cta AR ✓ |
| `sections/BlogTeaser.tsx` | `COPY[locale]` | superlabel/title/subtitle/cta AR; canonical def ✓ |
| `blog/BlogTeaser.tsx` | re-export | thin re-export of `sections/BlogTeaser` — nothing to translate ✓ |
| `layout/Header.tsx` | `t(fr, ar)` | nav aria, CTA, phone aria AR ✓ |
| `layout/Footer.tsx` | `t(fr, ar)` | columns, legal links, social, city line AR ✓ |
| `layout/MobileNav.tsx` | `t(fr, ar)` | drawer labels, dialog title/desc AR ✓ |
| `layout/WhatsAppButton.tsx` | inline ternary | aria-label AR ✓ |
| `layout/LanguageSwitcher.tsx` | inline ternary | group aria AR; FR/عر buttons are labels ✓ |
| `service/ServiceHero.tsx` | inline ternaries | breadcrumb, eyebrow, title/summary AR ✓ |
| `service/ServiceBody.tsx` | inline ternaries | all 6 section headings + CTA + quote AR ✓ |
| `service/ServiceCard.tsx` | inline ternaries | delegates to BentoCard w/ AR title/summary ✓ |
| `forms/ReservationForm.tsx` | `MESSAGES[locale]` | labels, placeholders, zod error messages AR ✓ |
| `trust/CertificationList.tsx` | inline ternaries | titleAr/descriptionAr from data ✓ |
| `testimonial/TestimonialCard.tsx` | inline ternaries | name/content AR, "مريض"/"تقييم Google" ✓ |
| `doctor/DoctorAvatar.tsx` | n/a | renders initials "BC" only — no copy ✓ |
| `blog/PostCard.tsx` | `READ_MORE`/`MIN_LABEL` maps | AR read-more + date locale ✓ |
| `blog/PostHeader.tsx` | `META_LABELS[locale]` | AR author/by/min ✓ (see flag F2) |
| `blog/PostBody.tsx` | n/a | renders MDX source as-is — locale handled upstream ✓ |
| `blog/CategoryFilter.tsx` | `AR_CATEGORY_LABELS` map | AR category names + "الكل" ✓ |
| `blog/BlogIndexClient.tsx` | `EMPTY_COPY[locale]` | AR empty-state title/sub ✓ |
| `blog/SearchInput.tsx` | `PLACEHOLDER`/`CLEAR_LABEL` | AR placeholder + clear aria ✓ |
| `blog/TableOfContents.tsx` | `COPY[locale]` | AR title/expand ✓ (see flag F3) |
| `blog/AuthorBio.tsx` | `COPY[locale]` | AR name/role/bio/link ✓ |
| `blog/RelatedPosts.tsx` | `TITLE[locale]` | AR section title ✓ |
| `ui/bento-card.tsx` | inline ternary | default CTA label AR ("اعرف المزيد") ✓ |

**Note on `components/ui/**` and `components/seo/**`:** `components/ui/**` is explicitly
out-of-scope per the task constraints; only `ui/bento-card.tsx` was reviewed because it
carries a default AR CTA label (clean). `components/seo/**` (`metadata.ts`, `ArticleSchema`,
`ServiceSchema`, `PhysicianSchema`) appeared in the grep but emit JSON-LD / `<meta>` tags,
not user-visible body copy; they were spot-checked and correctly branch on locale
(`DOCTOR.title.ar`, `ar_DZ`, `ar-DZ`, Arabic titles/descriptions/keywords). No edits made there
(out of the component-copy scope, and they are correct).

---

## Task 3 — Existing AR MDX fluency pass

Read both AR articles in full and compared frontmatter against the FR originals.

### `content/blog/ar/diabete-type-2-comprendre-prevenir-controler.mdx`
- **Frontmatter:** matches FR structure exactly (title, slug, category, excerpt, date,
  readingTime=6, locale="ar", coverImage). Slug/category/date/readingTime/coverImage identical
  to FR; title + excerpt properly translated. ✅
- **Fluency:** Genuinely fluent fusha, **not** machine-literal. Idiomatic phrasing
  (e.g. "استعادة زمام الأمور" = regain control; "قدر محتوم" = inevitable fate). Reads naturally
  for an older Algerian reader.
- **Medical terms (correct):** مقاومة الأنسولين (insulin resistance), الهيموغلوبين السكري / HbA1c,
  نسبة السكر في الدم (blood glucose), سكري الحمل (gestational diabetes), هبوط نسبة السكر
  (hypoglycemia). Units rendered (غ/ل). Algerian context section is accurate and culturally tuned.
- **Punctuation:** Arabic comma ، and em-dash — used correctly; no Latin `?`/`;`/`,` bleed.
- **Verdict:** No changes needed.

### `content/blog/ar/jeune-ramadan-diabete-guide.mdx`
- **Frontmatter:** matches FR exactly (date 2026-03-02, readingTime=7, locale="ar", coverImage,
  same slug/category). Title + excerpt translated. ✅
- **Fluency:** Excellent, religiously sensitive fusha. Handles the medical/religious balance well
  ("موضوع طبي، لا ديني فقط" framing; references to الفقه الإسلامي permitting breaking the fast for
  health). Demographic-appropriate and respectful.
- **Medical terms (correct):** الحموضة الكيتونية (ketoacidosis), هبوط/ارتفاع السكر, الميتفورمين
  (metformin), السلفاميد (sulfonylureas), الأنسولين القاعدي/السريع (basal/rapid insulin),
  الغليكلازيد (gliclazide), اعتلال كلوي / قصور كلوي (nephropathy/renal failure), الجفاف
  (dehydration). Lab thresholds with dual units (غ/ل and ملي مول/ل) are correct.
- **Proper nouns:** IDF, DAR, IDF-DAR kept as-is per spec. ✓
- **Verdict:** No changes needed.

Both articles are high-quality human-grade translations. **No edits made** (per constraint:
polish only — nothing required polishing).

---

## Task 4 — AR pages spot-check

All 9 `app/ar/**` route files read in full.

| Page | Passes `locale="ar"` everywhere? | Inline AR copy fluent? | Notes |
|---|---|---|---|
| `app/ar/layout.tsx` | ✅ Header/Footer/WhatsAppButton/LocaleSync all `locale="ar"` | ✅ | `dir="rtl"`, `lang="ar"`, `font-arabic`; skip-link AR; OG `ar_DZ` |
| `app/ar/page.tsx` | ✅ all 8 sections + PhysicianSchema `locale="ar"` | ✅ | breadcrumb "الرئيسية" |
| `app/ar/a-propos/page.tsx` | ✅ DoctorAvatar/CertificationList/PhysicianSchema | ✅ | Full inline bio in fluent fusha; IDF/EASD spelled out in AR; الخروب/قسنطينة |
| `app/ar/reservation/page.tsx` | ✅ ReservationForm + hours `"ar"` | ✅ | STEPS/CHECKLIST/téléconsultation all AR; «...» quotes; HbA1c term |
| `app/ar/services/page.tsx` | ✅ ServiceCard `locale="ar"` | ✅ | hero copy AR |
| `app/ar/services/[slug]/page.tsx` | ✅ ServiceHero/ServiceBody/ServiceSchema | ✅ | uses `titleAr`/`summaryAr`; AR metadata + keywords |
| `app/ar/blog/page.tsx` | ✅ BlogIndexClient `locale="ar"` | ✅ | AR hero + metadata |
| `app/ar/blog/[slug]/page.tsx` | ✅ all blog components `locale="ar"` | ✅ | CTA "هل لديك أسئلة؟" uses ؟; back-link AR |
| `app/ar/mentions-legales/page.tsx` | n/a (static AR page) | ✅ | Full legal text in fusha; section numbers in Eastern Arabic-Indic (١.–٥.); Vercel/Meta/GA4 kept as proper nouns; correct legal terms (الملكية الفكرية, حدود المسؤولية) |

**Mirror completeness:** every FR canonical page under `app/(fr)/**` (home, a-propos, blog,
blog/[slug], mentions-legales, reservation, services, services/[slug]) has a matching
`app/ar/**` page. No missing AR routes. **No edits required.**

---

## Task 5 — RTL-specific copy issues

### Numerals (Eastern Arabic-Indic) — ✅ VERIFIED, no fix needed
`lib/utils/hours.ts` contains a `toArabicDigits()` map (٠–٩) and applies it for the AR locale in
**both** `getHoursForDay()` and `getGroupedHoursSummary()`. So in AR context the clinic hours
render as e.g. `٠٩:٠٠ → ١٦:٣٠` and `٠٩:٠٠ → ١٣:٠٠`, exactly as the spec wants. The FR locale keeps
Western digits. Day-group label is the AR list "الإثنين، الثلاثاء، الأربعاء، السبت، الأحد".
`hours.ts` lives in shared `lib/utils/` (per spec: report, don't necessarily touch) — it is
already correct, so nothing was changed.

> Section numbering on the AR legal page (`app/ar/mentions-legales`) also correctly uses
> Eastern Arabic-Indic numerals (١. ٢. ٣. ٤. ٥.).

### Punctuation (، and ؟) — ✅ CLEAN
Ran a programmatic sweep over every Arabic string literal in `locales/ar/**`,
`content/blog/ar/**`, `app/ar/**`, and the AR branches of `components/**` looking for Latin
`?`, `;`, `,`, `!` adjacent to / inside Arabic phrases.
- **Arabic comma ،** is used correctly throughout (e.g. HeroSection sub, Footer city line uses
  `،` in the AR branch while the FR branch keeps `,`).
- **Arabic question mark ؟** is used in every AR question (ServiceBody CTA, blog CTA "هل لديك أسئلة؟",
  reservation "كيف تجري الاستشارة؟", services heading).
- The only `?`/`,` the scanner flagged inside component files were **JSX ternary operators** or
  characters belonging to the adjacent **FR** branch of a multi-line template literal — i.e.
  false positives, manually verified. **No French punctuation bleeds into Arabic strings.**

### Fix applied
- **`locales/ar/reservation.json`** → `reservation.form.email.placeholder`:
  `"votre@email.com"` → `"example@email.com"` (removed the French word *votre* from the AR value).

---

## Items flagged but NOT fixed (with reasons)

| # | Location | Observation | Why not changed |
|---|---|---|---|
| F1 | `locales/ar/common.json` `hours.*Short` (e.g. `mondayShort`) | AR short day labels are the **full** day names (الإثنين …) whereas FR uses 3-letter abbreviations (Lun …). | Not a defect. Arabic has no conventional 3-letter weekday abbreviation; spelling them out is the correct, readable choice for the 45–70 demographic. Changing to truncated forms would *reduce* fluency. |
| F2 | `components/blog/PostHeader.tsx` (`META_LABELS.ar.min = "دقائق قراءة"`) | Uses the plural "دقائق"; the JSON key `blog.readingTime` uses singular "دقيقة قراءة". | Stylistic inconsistency only; both are grammatically acceptable and the displayed reading times (6–7 min) read fine with either. Left as-is to avoid churn; could be unified to "دقيقة" later for strict consistency. |
| F3 | `components/blog/TableOfContents.tsx` (`COPY.ar.title = "المحتوى"`) | JSON `blog.tableOfContents` uses "المحتويات" (plural, the more idiomatic rendering of "table of contents"). | Both are valid fusha. Cosmetic only; no user-facing error. |
| F4 | `locales/ar/common.json` `common.languageFr = "Français"`, `common.languageAr = "العربية"`, `trust.certified = "IDF / EASD · DAR"` | Values identical to FR. | **Intended.** Language labels must show the language in its own script; the certification string is proper-noun acronyms. Non-translatable per spec. |

---

## Confidence note on AR fluency

**High confidence.** The Arabic across this site is human-grade modern standard Arabic (fusha),
consistently tuned for an older, conservative Algerian readership. Evidence:

- Idiomatic, non-calque phrasing in the MDX articles ("استعادة زمام الأمور", "لا ارتجال ولا حرج في
  طلب النصيحة").
- Correct, consistent medical vocabulary (السكري, الغدة الدرقية, نسبة السكر في الدم, مقاومة الأنسولين,
  الحموضة الكيتونية, HbA1c) — matching the spec's reference terms.
- Religiously and culturally aware register in the Ramadan guide.
- Correct RTL conventions: Eastern Arabic-Indic numerals for hours, Arabic comma/question mark,
  «...» guillemets for quotes, proper nouns (Dr Brahim Cherfia, Omni-Diabétologie, IDF, EASD, DAR,
  WhatsApp, Vercel, Meta, GA4) preserved, place names transliterated consistently
  (Constantine → قسنطينة, El Khroub → الخروب).
- Toponym/brand consistency holds across JSON, components, MDX, and pages.

The single genuine defect (a stray French word in one email-placeholder value) has been fixed.
The remaining flagged items are either intentional (non-translatable strings) or harmless
stylistic micro-variations between two valid fusha forms.

---

## Files touched

- `locales/ar/reservation.json` — 1 value fix (`reservation.form.email.placeholder`).

_(No component, MDX, or page files required edits — they were already correct.)_
