# 📚 Project docs — Omni-Diabétologie / Dr Brahim Cherfia

This folder is the **session memory** for the clinic platform.
It captures every architectural decision, every design system iteration, and the full chat context from inception through Verdant.

If a fresh agent picks up this project, start here.

---

## Map

| File | What it answers |
|---|---|
| [`SESSION-LOG.md`](./SESSION-LOG.md) | Full timeline. Why each decision was made, in user-quoted form where possible. |
| [`ARCHITECTURE.md`](./ARCHITECTURE.md) | Routes, stack, file ownership map, cross-station contracts, data flow. |
| [`DESIGN-SYSTEM.md`](./DESIGN-SYSTEM.md) | The **current** design system spec (Verdant). Tokens, type scale, primitives, rule of one. |
| [`MIGRATION-NOTES.md`](./MIGRATION-NOTES.md) | V1 → DS2 → Verdant evolution. What changed in each phase, why, and what to watch for. |
| [`DECISIONS.md`](./DECISIONS.md) | Locked product + design decisions (numbers, copy, palette, stack). The "do not litigate again" list. |
| [`OPEN-QUESTIONS.md`](./OPEN-QUESTIONS.md) | What's still unanswered, what would unblock launch. |

---

## Quick orientation

**What this is:** a Next.js 14 static + PWA marketing site + admin dashboard for **Dr Brahim Cherfia**, diabetologist in El Khroub, Constantine, Algeria. French canonical + Arabic RTL mirror. Brand: **Omni-Diabétologie**.

**Conversion goal:** Facebook/Google visitor → WhatsApp reservation in under 60 seconds.

**No backend in Phase 1.** Reservation flow ends in a `wa.me` deep link. All admin pages are UI-only over mock data — wired so a real backend can plug in later.

**Current design system:** Verdant (evergreen + terracotta accent + Fraunces/Hanken/Space Mono on warm-ivory paper). The "rule of one" governs CTAs — terracotta is reserved for booking actions, period.

**Build status (last verified):** `npm run build` clean. 80 static pages. Sitemap generated. Dev server boots on `:3000`.

---

## Spawning a fresh session

> The site is built and live in dev. Open `http://localhost:3000`. Project root is `clinic-ui-/` inside `DOCTOR CHERFIA CLINIC/`. Read `docs/DESIGN-SYSTEM.md` for the current visual language; `docs/ARCHITECTURE.md` for routing and file ownership; `docs/DECISIONS.md` for locked calls. Foundation files (`globals.css`, `tailwind.config.ts`, `app/layout.tsx`, `components/ui/*`, `lib/constants.ts`) are the source of truth — never edit them without re-reading them first.
