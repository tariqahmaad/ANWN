# ANWN Website — Project Documentation

**Project:** Website for the Afghanistan National Women's Network (ANWN)
**Status:** Phase 0 docs complete + working prototype in repo (see below)
**Date:** 2026-09-27 (docs) · 2026-09-28 (prototype alignment)
**Target stack:** Next.js 16 (App Router) · Tailwind CSS v4 · next-intl · Payload CMS (Postgres) · Vercel
**Current prototype:** Next.js 15.5 · React 19 · Tailwind v4 · static typed data (`lib/data.ts`) · no backend — as-built in [07 §0](07-architecture.md#0-as-built-architecture--current-prototype-this-repo-2026-09-28), coverage in [02 §15](02-requirements.md#15-implementation-coverage--current-prototype-2026-09-28)

> The docs describe the **target v1**; the repo holds a **working prototype** whose frontend is
> frozen. §0 of [07](07-architecture.md) and §15 of [02](02-requirements.md) are the bridge:
> what exists today, what maps onto v1, and what is still a gap.

This folder is the single source of truth for what the ANWN website is, what it must do, and how it will be built. It was produced from two inputs:

1. `DESIGN.md` (repo root) — the "Dignity & Renewal" design system: colors, typography, spacing, elevation, shapes, components.
2. `samples/Binder1.pdf` + `samples/*.jpeg` — the full ANWN brand kit (logos, palette, typography, print assets) **and 13 website page mockups** that define the site's pages and features.

## Reading order

| # | Document | What it answers |
|---|----------|-----------------|
| 1 | [01-project-analysis.md](01-project-analysis.md) | Why this project exists — goals, audiences, scope, risks |
| 2 | [02-requirements.md](02-requirements.md) | What the site must do — functional & non-functional requirements |
| 3 | [03-information-architecture.md](03-information-architecture.md) | How content is organized — sitemap, navigation, URLs |
| 4 | [04-content-strategy.md](04-content-strategy.md) | What content exists — content types, trilingual policy, launch checklist |
| 5 | [05-design-system.md](05-design-system.md) | How it looks — DESIGN.md translated into implementable tokens & components |
| 6 | [06-tech-stack.md](06-tech-stack.md) | What it's built with — stack decisions and rejected alternatives |
| 7 | [07-architecture.md](07-architecture.md) | How it's built — project structure, routing, data, SEO, deployment |
| 8 | [08-roadmap.md](08-roadmap.md) | When it ships — phases, launch checklist, open items for the client |
| 9 | [09-marketing-outreach-strategy.md](09-marketing-outreach-strategy.md) | Track 1 — marketing plan (بازاریابی), bilingual messaging framework, channel & outreach map |
| 10 | [10-employment-livelihood-initiatives.md](10-employment-livelihood-initiatives.md) | Track 2 — job-creation models (اشتغال‌زایی), capacity-building programs, risks & resources |
| 11 | [11-admin-backend.md](11-admin-backend.md) | The admin dashboard — what's manageable, roles, workflow, platform decision |

## Key decisions (confirmed with the client, 2026-09-27)

1. **Trilingual at launch** — English, Dari (`fa-AF`), Pashto (`ps`), with full RTL support for the latter two.
2. **Admin backend** — Payload CMS embedded in the Next.js app (Postgres on Neon, media on Vercel Blob): role-based CRUD over all content, media library with consent/EXIF gates, trilingual editing, draft→review→publish workflow ([11-admin-backend.md](11-admin-backend.md)).
3. **Donations** — informational only in v1: "ways to give" (bank transfer via the fiscal sponsor/partner) + a pledge form. **No online payments, no PayPal** — online giving is phase 2 ([06-tech-stack.md ADR-008](06-tech-stack.md)).
4. **Stack** — Next.js 16 + Tailwind CSS v4, deployed on Vercel Pro (see [06-tech-stack.md](06-tech-stack.md)).

## Conventions used in these documents

- **FR-x / NFR-x** — requirement IDs from [02-requirements.md](02-requirements.md), referenced by other docs.
- **`Source: p.N`** — traceability to a page of `samples/Binder1.pdf` (the same artwork as the numbered WhatsApp images in `samples/`).
- **`PLACEHOLDER — needs client input`** — content the samples imply but don't specify; all such items are collected in [08-roadmap.md § Open items](08-roadmap.md#open-items-needing-client-input).

> **Review provenance:** after the initial draft, four parallel review agents audited the suite —
> requirements/scope, tech-stack currency (versions verified live, Sept 2026), design-system fidelity
> (contrast ratios recomputed), and NGO digital-safety best practice. Their findings are incorporated
> throughout: Next.js 16 / Node 24 pins, the fiscal-sponsor donation decision, visitor-safety
> requirements (FR-58–60), the operational-security and incident-response items (O13–O17, R9–R11), and
> the corrected contrast table in [05-design-system.md](05-design-system.md).
