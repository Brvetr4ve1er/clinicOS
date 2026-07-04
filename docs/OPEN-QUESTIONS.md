# Open questions — pre-launch unblock list

Everything not yet resolved that would either improve the launch or is required for production. Ordered by impact.

---

## Blocking launch

| # | Item | Owner | Path / impact |
|---|---|---|---|
| 1 | Doctor professional portrait received? | Brahim | Hero, About page Hero, Trust section. Currently `<DoctorAvatar>` initials placeholder. Swap path lives in `lib/data/assets.ts`. |
| 2 | Cabinet interior photos received? | Brahim | About page, Location section. Same placeholder pattern. |
| 3 | Certificate photos received? | Brahim | About timeline, Trust section. Currently text-only cards. |
| 4 | Domain `drcherfia.dz` registered? | Brahim | `NEXT_PUBLIC_SITE_URL` env var, `next-sitemap.config.js`, JSON-LD `url` field. Falls back to `https://www.drcherfia.dz` placeholder if not set. |
| 5 | GA4 measurement ID created? | Brahim | `NEXT_PUBLIC_GA4_MEASUREMENT_ID` env var. `<GA4 />` no-ops if absent — site still builds and serves, just no analytics. |
| 6 | Real PWA PNG icons (192/512) generated? | Dev | `public/icons/` currently has the SVG monogram only. `npm i -D sharp && node scripts/gen-icons.mjs` to generate from SVG. Lighthouse PWA score will warn until real PNGs ship. |
| 7 | OG image JPG generated? | Dev | `public/images/og/og-default.jpg` referenced by metadata. SVG version exists; needs conversion. Social scrapers will 404 until done. |

---

## Should answer before launch (improves quality, not blocking)

| # | Item | Notes |
|---|---|---|
| 8 | Teleconsultation copy approved by Dr Cherfia? | Currently announced in the homepage announcement badge. About + Reservation pages reference it. If he wants to drop it, edit `AnnouncementBadge` copy + remove related sections. |
| 9 | Pro email `contact@drcherfia.dz` wanted? | Right now footer + JSON-LD use `cherfia.brahim@gmail.com`. If a custom domain email is configured later, update `lib/constants.ts` `CONTACT.emailPrimary`. |
| 10 | Address: El Khroub specifically or central Constantine? | Currently "El Khroub, Constantine, Algérie" everywhere (from Phase 1 §1.2). If the cabinet is actually central Constantine, update `LOCATION` in `lib/constants.ts` + the Google Maps coords. |
| 11 | Blog articles: who writes? | Currently 3 FR articles + 2 AR translations written by the agent during Station B. Dr Cherfia hasn't reviewed. Either he reviews/edits or accepts as-is. |
| 12 | Logo / wordmark for Omni-Diabétologie? | Currently rendered as type-only "Omni-Diabétologie." with a dot accent. If a real mark exists, swap in via `public/icons/` + the brand wordmark in Header/Footer. |

---

## Already answered — kept for the record

- ✅ Path A (fresh build) confirmed 2026-05-25
- ✅ 8 services
- ✅ 5 testimonials
- ✅ Single `/mentions-legales` (mentions + privacy + cookies merged)
- ✅ Brand: "Omni-Diabétologie" only — no "OmniCare"
- ✅ Both emails kept (primary + secondary)
- ✅ Both phone confirmation (WhatsApp on `+213 562 31 29 35`)
- ✅ Admin scope: agenda / RDV / stats / SEO / blog / patient list
- ✅ Design system: Verdant (evergreen + terracotta, Fraunces / Hanken / Space Mono)
- ✅ "Rule of one" — terracotta exclusively on booking CTAs

---

## Pre-launch checklist (when answers above land)

- [ ] Doctor photo swapped into `lib/data/assets.ts` and `DoctorAvatar` replaced where needed
- [ ] Cabinet photos uploaded to `public/images/cabinet/` + paths updated
- [ ] Certificate photos uploaded to `public/images/certifications/` + `CertificationList` consumes them
- [ ] `NEXT_PUBLIC_SITE_URL` set to the real domain
- [ ] `NEXT_PUBLIC_GA4_MEASUREMENT_ID` set
- [ ] PNG icons generated and committed
- [ ] OG JPG generated and committed
- [ ] `npm run build` clean
- [ ] Lighthouse: Perf ≥ 90, SEO = 100, PWA ≥ 95, A11y ≥ 95
- [ ] Manual real-device test: iOS Safari + Android Chrome
- [ ] WhatsApp deep-link tested end-to-end on a real phone
- [ ] RTL renders cleanly on `/ar/*`
- [ ] JSON-LD passes Google Rich Results test
- [ ] sitemap.xml submitted to Search Console
- [ ] Deployed to Vercel with security headers from `vercel.json`
- [ ] Repo committed and pushed to `github.com/Nisslass/clinic-ui-`
