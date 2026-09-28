# 11 — Admin Backend & Dashboard (Analysis)

**ANWN Website · What gets a backend, who controls it, and how it's built**
This document supersedes the "file-based content, CMS deferred" decision: ANWN gets a **full admin dashboard in v1** with CRUD over all site content, a media library, roles, and a publishing workflow. Requirements land as FR-63+ in [02-requirements.md §14](02-requirements.md#14-admin-backend-cms); architecture impact in [07-architecture.md](07-architecture.md).

> **Status (2026-09-28):** the prototype's mock `AdminView` CMS was **removed** (route, nav,
> footer, and translation keys deleted — user decision: the placeholder goes, the real backend
> gets planned properly). FR-63–72 status: **planned, not started**. This document is the
> blueprint; build order in [08 Phase 2A](08-roadmap.md#phase-2a--admin-backend-payload-cms-57-d).

---

## 1. Goals & design principles

1. **Non-technical publishing** — comms staff add news, programs, stories, images without touching code (G6, NFR-9).
2. **Safety-first CMS** — the dashboard *enforces* the media & consent policy from [04 §4](04-content-strategy.md#4-media--safety-policy): consent gates, EXIF stripping, anonymization flags, minimal PII.
3. **Least privilege** — role-based access; translators see only their fields; everything auditable.
4. **ANWN-controlled data** — content and media live in a database/storage account owned by ANWN (not a third-party SaaS content cloud), in a jurisdiction with strong privacy law (EU) — per the threat model in [01](01-project-analysis.md).
5. **Trilingual by schema, not by discipline** — the dashboard makes Dari/Pashto completeness visible and prevents publishing a locale-empty page silently.

## 2. Platform decision (ADR-011, supersedes ADR-004)

| Option | Verdict | Why |
|---|---|---|
| **Payload CMS 3.x embedded in the Next.js app** | ✅ **Selected** | Payload 3 *is* Next.js-native: one app, one deploy on Vercel; auto-generated admin UI at `/admin`; **native field localization** (en / fa-AF / ps) which is the make-or-break feature here; drafts/versions; granular access-control functions for roles and consent gates; Postgres adapter; self-hosted media storage; MIT-licensed. Build effort ~5–7 days vs 10–14 for a custom dashboard with fewer features. |
| Sanity (hosted SaaS) | Rejected | Fastest to ship, but content + media live in a third-party US cloud; for an organization with ANWN's threat model we keep data under ANWN's accounts. Also locale workflow (3 languages) is a paid-tier feature. |
| Strapi | Rejected | Separate Node server to operate, plugin maintenance, upload storage still needs wiring; heavier ops on Vercel. |
| Decap / git-based CMS | Rejected | Weak media handling, slow git-based saves, no real roles/audit; unacceptable UX for non-technical staff. |
| Fully custom admin (Next.js + Postgres) | Rejected for v1 | Maximum control, but 2× the effort to rebuild drafts, rich text, media, i18n UI, auth. Revisit only if Payload blocks a specific need. |

**Stack additions:** Payload 3.x (`@payloadcms/next`, `@payloadcms/db-postgres` on **Neon Postgres**, EU region), `@payloadcms/storage-vercel-blob` for media, `sharp` for image processing. Database = **Neon Postgres** (serverless, branching gives every preview deploy its own DB copy, point-in-time recovery).

## 3. What needs admin control — the CRUD matrix

✅ = full CRUD · ✎ = edit/approve only · 👁 = read/export · — = not in admin

| Collection / setting | Operations | Key fields (bilingual unless noted) | Notes & safety gates |
|---|---|---|---|
| **News / Events / Press releases** | ✅ | title, slug, category, publishedAt (schedulable), author, hero image, excerpt, body (rich text), location/event dates | Homepage teaser + Related News update automatically |
| **Programs** (incl. Track-2 models M1–M8) | ✅ | title, summary, cover, icon, overview, objectives[], activities[], impact stats (+ source/asOf — [04 §1.1](04-content-strategy.md#11-program)), gallery, order | Order controls nav dropdown (FR-25/26) |
| **Success stories** | ✅ | person name (pseudonym allowed), province, photo, excerpt, body, linked program | 🔒 **Publish blocked unless `consentOnFile = true`**; anonymization flag; two-person rule (§5) |
| **Resources** (reports/PDFs) | ✅ | title, category, description, cover, file upload | File size/format validation; download counts |
| **Gallery items** | ✅ + bulk upload | type, category, image/video poster, caption, date | 🔒 per-item `consentOnFile` required; EXIF stripped on upload; alt-text required |
| **Partners** | ✅ | name, logo, URL, tier, order, visibility | Visibility toggle for pending logo permissions (O4) |
| **Homepage & section content** | ✅ | hero (headline, sub, CTAs, image), mission/vision/values, metric-band stats (+ source/asOf), CTA bands, story/news picker | Edits revalidate affected pages automatically |
| **Site settings** (global) | ✅ | name/taglines, contact (phone/email/**city** — address fields locked until O13), social links, footer, "ways to give" content (bank details via sponsor — no PayPal), legal page bodies | Change log sensitivity: contact/give changes require Admin role |
| **Media library** | ✅ upload/replace/delete-safe | images, PDFs; alt-text (required), focal point, folder | Upload pipeline: EXIF strip → AVIF/WebP renditions → size cap; delete blocked if in use (shows usage). **Large files (>~4 MB)** — e.g., annual-report PDFs — must use **direct-to-Blob client uploads** (Vercel caps function request bodies at ~4.5 MB); publish PDFs compressed |
| **Users & roles** | ✅ (Admin only) | users, roles, 2FA enrollment, sessions | No public registration; invite-only |
| **Navigation / menus** | ✎ | manual links; Programs/Resources dropdowns stay auto-generated from content | Prevents orphaned links |
| **Form submissions** (contact/volunteer/membership/pledge) | 👁 + export | submissions log, status | Optional encrypted persistence, 12-month auto-delete (FR-72); email delivery unchanged |
| **Redirects** | ✅ | from → to (301/302) | Keeps external links alive through renames |

**Not in the admin (v1):** newsletter subscriber management (phase 2), participant/enrollment data for Track-2 programs (deliberately kept *off* the website platform — minimal-PII posture, [10 §5](10-employment-livelihood-initiatives.md#5-delivery-infrastructure--participant-support)), product catalog (phase-2 marketplace).

## 4. Roles & permissions

| Role | Content CRUD | Publish | Users/Settings | Media | Typical holder |
|---|---|---|---|---|---|
| **Administrator** | all | all | ✅ | all | Dev/lead staff (≥2 people, per opsec) |
| **Editor** | all | ✅ | — | all | Comms focal point |
| **Translator** | edit **only fa-AF/ps fields** | ❌ (submits for review) | — | add only | Dari/Pashto translators (O9) |
| **Reviewer** (optional) | 👁 + approve/reject | approve only | — | — | Leadership sign-off on sensitive items |

Enforced in Payload access-control functions (server-side, not UI-hints). Every mutation records user + timestamp (versions = audit trail).

## 5. Publishing workflow & safety gates

```
Draft → In review → Published → (Versions: rollback anytime)
        ↑ Translator submits locale-complete work
```

1. **Trilingual completeness indicator:** per-document language state (complete / partial / untranslated). Publishing with an incomplete locale is allowed (site falls back per [04 §2](04-content-strategy.md#2-trilingual-content-policy)) but the dashboard shows it loudly.
2. **Consent gates:** stories and gallery items cannot transition to Published with `consentOnFile ≠ true` — enforced server-side, replacing the old build-time check (FR-68).
3. **Two-person rule for stories:** a story cannot be published by the same account that created it unless the publisher is an Administrator (configurable) — implements the combination review from [04 §4](04-content-strategy.md#4-media--safety-policy).
4. **Scheduled publishing:** future-dated news/events go live automatically (ISR/on-demand revalidation, [07 §2](07-architecture.md#2-rendering--routing)).
5. **Takedown SLA:** unpublish + revalidate is immediate; supports the 24-hour consent-withdrawal commitment.

## 6. Auth & operational security

- **Invite-only accounts**, strong password policy, **TOTP 2FA required** for all roles (FR-70) — aligns with the mandatory-opsec posture in [01 §7](01-project-analysis.md#7-assumptions-constraints-considerations).
- Login rate-limited (Upstash, same mechanism as public forms); sessions: HTTP-only cookies, 8-hour TTL, device list with revoke.
- `/admin` is `noindex` (robots + `X-Robots-Tag`), excluded from sitemaps, and excluded from CDN caching entirely.
- **Backups:** Neon point-in-time recovery + weekly automated JSON content export to private storage; restore rehearsed before launch ([08 checklist](08-roadmap.md#launch-checklist-phase-5-exit)).
- Admin activity and login alerts (email) to both administrators.

## 7. Architecture integration (summary — details in [07](07-architecture.md))

- One Next.js app: public site + `/admin` (Payload). Postgres (Neon, EU region) for content; Vercel Blob for media; sharp for the image pipeline.
- Public pages render from the DB with **on-demand revalidation**: publishing/unpublishing in the dashboard calls `revalidatePath` for the affected routes — fresh content in seconds, no rebuilds, no stale teaser pages (supersedes the scheduled-redeploy approach).
- Seed/migration: the brand-kit content (programs, stories, resources, partners) enters via a one-time seed script into Payload collections, then lives only in the DB (git remains the code source of truth).
- New env vars: `DATABASE_URL`, `PAYLOAD_SECRET`, `BLOB_READ_WRITE_TOKEN`; removed: `NEXT_PUBLIC_DONATE_URL`, `NEXT_PUBLIC_PAYPAL_HOSTED_BUTTON_ID` (PayPal withdrawn, FR-49/50 now informational giving).

## 8. Effort & sequencing

~**5–7 working days**, inserted as **Phase 3A** in [08-roadmap.md](08-roadmap.md): collections + localization config (1.5 d) → access control, workflow, consent gates (1.5 d) → media pipeline + storage (1 d) → seed migration + revalidation hooks (1 d) → 2FA, rate limiting, backups, QA (1.5 d). Phases shift by ~1 week; the total plan becomes ~26–32 working days.
