# 06 — Technology Stack (Decision Records)

**ANWN Website · Stack evaluation & decisions**
Format: lightweight ADRs. Status: **accepted** unless marked otherwise. Date: 2026-09-27.

---

## ADR-001 — Framework: Next.js 16 (App Router) — Accepted

**Context.** The site is content-heavy (news, programs, resources), needs top SEO and performance for an
advocacy audience, must render three languages with full RTL, and may later grow interactive features
(payments, portals). The client proposed Next.js + Tailwind and asked for validation against alternatives.

**Options considered.**

| Criterion (weight) | **Next.js 15** | Astro 5 | WordPress | Vite + React SPA |
|---|---|---|---|---|
| SEO & performance for content pages | ✅ SSG/ISR, RSC, image optimization built in | ✅ Excellent (zero-JS default) | ⚠️ Plugin-dependent | ❌ Client-rendered; needs extra work |
| Trilingual + RTL tooling | ✅ `next-intl`: locale routing, `dir` handling, localized metadata | ✅ i18n routing; manual RTL conventions | ⚠️ Multilingual plugins (WPML/Polylang), theme RTL varies | ⚠️ Roll your own |
| Growth headroom (forms, payments, portal) | ✅ Server actions, route handlers, full-stack in one repo | ⚠️ Islands only; backend must live elsewhere | ⚠️ PHP/plugins | ✅ but you build everything |
| Editor workflow for non-devs | ✅ via file-based content now; headless CMS later | ✅ same | ✅ native admin (its main strength) | ❌ dev-only |
| Maintenance & security surface | ✅ Static output, few moving parts | ✅ Lowest | ❌ Core+plugin updates, attacks target WP | ✅ |
| Bespoke design fidelity (DESIGN.md) | ✅ Full control | ✅ Full control | ⚠️ Theme fights custom systems | ✅ Full control |
| Ecosystem & hiring | ✅ Largest React ecosystem | ✅ Growing | ✅ Huge but PHP | ✅ |

**Decision.** Next.js **16** (App Router, TypeScript). Next 15 is no longer current — as of Sept 2026 the
`latest` release line is 16.3.x (15.5.x is a security-backport line, and a Sept 2026 CVE fix requires
≥16.3.3). Next 16's breaking changes are absorbed at scaffold: `middleware.ts` → **`proxy.ts`** (nodejs
runtime), **Turbopack-default builds** (webpack configs fail), async `params`/`searchParams`, narrowed
`next/image` default qualities. The framework matches every hard requirement (SEO, i18n/RTL, performance
budget, future donations/portal) and remains the ecosystem with the most longevity and hiring depth.
Astro is the fallback if the project later proves fully static; WordPress is rejected on
security/maintenance and design-fidelity grounds; a Vite SPA is rejected on SEO grounds.

## ADR-002 — Styling: Tailwind CSS v4 — Accepted

CSS-first configuration (`@theme` tokens) maps 1:1 to the canonical token set in
[05-design-system.md](05-design-system.md); no separate tailwind.config to drift. Utility-first keeps
the bespoke component library small and reviewable. RTL uses logical utilities (`ms/me/start/end`) —
required by NFR-3. No component library (MUI/Chakra) — they would fight the DESIGN.md token system.

## ADR-003 — i18n: next-intl — Accepted

Chosen over `next-i18next` (Pages-Router heritage) and homegrown routing. Provides the `[locale]`
segment routing, `NextIntlClientProvider`, ICU messages, and localized metadata helpers. Locales:
`en` (default), `fa-AF` (Dari), `ps` (Pashto). RTL handled by setting `<html dir>` from the locale and
by logical CSS — no mirrored stylesheets. On Next 16 the locale middleware lives in **`proxy.ts`**
(renamed from `middleware.ts`, nodejs runtime); unknown locale segments are 404'd in
`[locale]/layout.tsx` via `hasLocale(routing.locales, params.locale)` → `notFound()` — the proxy itself
does not 404 them.

## ADR-004 — Content layer: file-based collections — **Superseded by ADR-011**

*Original decision (2026-09-27):* content as Markdown + YAML frontmatter in `content/`, parsed at build with `gray-matter` + `zod`. *Superseded the same day by client request for a full admin dashboard with CRUD over posts, images, and all components.* Content now lives in **Postgres managed through Payload CMS** — see ADR-011 and [11-admin-backend.md](11-admin-backend.md). Git remains the code source of truth; launch content enters via a one-time seed script.

## ADR-005 — Hosting: Vercel — Accepted

Zero-config Next.js, preview deploys per PR (used by the ANWN content-review workflow,
[04-content-strategy.md §6](04-content-strategy.md#6-content-lifecycle-post-launch)), edge CDN for the
Afghanistan/South-Asia audience. **Budget the Pro team plan (~$20/seat/month):** the Hobby plan is
licensed for personal/non-commercial use, cannot connect repos owned by a Git organization, protects
preview deployments behind Vercel Authentication by default (breaking the external reviewer workflow
unless share links/public previews are configured), and lacks Firewall rate limiting. Domain
DNS-pointed at Vercel (domain confirmed: `anwn.af`). No server to operate; static output
minimizes cost and downtime risk (NFR-8).

## ADR-006 — Fonts: next/font/google, self-hosted — Accepted

Playfair Display, Montserrat, Noto Nastaliq Urdu, Noto Sans Arabic — self-hosted at build, preloaded,
zero CLS (NFR-1). Nastaliq is display-weight only (headings) to cap font payload; Noto Sans Arabic
carries RTL body text.

## ADR-007 — Forms: Server Actions + transactional email — Accepted

Contact/volunteer/membership forms post via React Server Actions → zod-validated → delivered by the
**Resend HTTP API** (SMTP is impractical on serverless functions; SPF/DKIM/DMARC on the sending
domain) → success state. Spam protection must survive serverless: honeypot first, then **Upstash Redis
rate limiting** (`@upstash/ratelimit`, free tier, keyed on `x-forwarded-for`) or Vercel Firewall rules —
never in-memory counters, which reset per function instance (FR-57, NFR-5). No database in v1;
submissions live in the inbox. Graceful failure: if the email provider errors, the UI offers a
`mailto:` fallback (NFR-8).

## ADR-008 — Donations: informational only, no online payments — Accepted

*Supersedes the PayPal outbound-link approach (withdrawn by client decision, 2026-09-27).*

The Donate page presents suggested amounts as **impact indications** and "Ways to give" — bank transfer
via the fiscal sponsor/partner, in-kind & services, corporate partnership — plus a **pledge form** for
personal follow-up (FR-49/50). No payment rails, no PayPal dependency, no card data anywhere (FR-54).
Online giving via a sponsored gateway (with recurring support) is phase 2; see [10 §6](10-employment-livelihood-initiatives.md#6-resource-plan-indicative-per-cohort-of-25) for the "fund a cohort" propositions this enables.

## ADR-009 — Analytics: privacy-friendly, opt-in — Accepted (conditional)

No analytics by default (NFR-6). If ANWN wants metrics, ship [Umami](https://umami.is) or Plausible
(self-hostable, cookieless, GDPR-friendly) and disclose in the privacy policy. Google Analytics rejected.

## ADR-010 — Supporting libraries — Accepted

| Library | Purpose | Why |
|---|---|---|
| `next-intl` | i18n (ADR-003) | — |
| `zod` | content & form schema validation | single validation language, build-time + runtime |
| `gray-matter` | frontmatter parsing | standard, tiny |
| `lucide-react` | line icon set | matches mockup icon style, tree-shaken |
| `clsx` + `tailwind-merge` | class composition | small DX win |
| `@upstash/ratelimit` + `@upstash/redis` | serverless-safe form rate limiting | free tier, ~10 ms from South-Asia regions |
| Resend | transactional email over HTTP API (ADR-007) | serverless-friendly, free tier covers form volume |

Explicitly **not** included in v1: component kits, animation frameworks beyond CSS (Framer Motion only
if the count-up/chip-slide can't be done cleanly in CSS), search libraries (a build-time index over the
collection suffices, FR-32), comment systems, CMS SDKs.

## ADR-011 — Admin backend: Payload CMS 3.x embedded, Postgres on Neon, Vercel Blob — Accepted

One Next.js app hosts both the public site and the auto-generated **`/admin` dashboard** (Payload 3 is
Next-native: `@payloadcms/next`). Content lives in **Postgres (Neon, EU region)**; media in **Vercel
Blob**; `sharp` runs the EXIF-strip/rendition upload pipeline. Payload's native field localization
covers `en` / `fa-AF` / `ps`; access-control functions enforce the roles and consent gates server-side.
Chosen over Sanity (third-party US content cloud), Strapi (separate server to operate), Decap (weak
media/roles), and a custom dashboard (~2× effort). Full analysis — CRUD matrix, roles, workflow,
security — in [11-admin-backend.md](11-admin-backend.md). **Supersedes ADR-004.**

## Version pins (baseline, verified Sept 2026)

```
next            16.3.x   (latest 16.3.6; ≥16.3.3 for the Sept 2026 security fix; 15.5.x is backport-only)
react           19.3.x
tailwindcss     4.3.x
next-intl       4.14.x   (peers: next ^16, react ^19)
payload         3.x      (@payloadcms/next + db-postgres adapter — admin backend, ADR-011)
neon postgres   serverless driver; EU region (data-residency posture)
vercel blob     media storage (@payloadcms/storage-vercel-blob)
sharp           0.34.x   (EXIF strip + AVIF/WebP renditions)
zod             4.6.x
typescript      ~5.9 strict  (TS 7 "native" line exists; not adopted until Next officially supports it)
node            24 LTS   (Node 22 reached end-of-life April 2026; 24 is Active LTS and GA on Vercel)
```

Sources: npm dist-tags for `next`/`react`/`tailwindcss`/`next-intl`/`zod`/`typescript`; the Next.js 16
upgrade guide; the Node.js release schedule; Vercel's Node 24 GA changelog.

## ADR-012 — Current prototype stack (as-built, 2026-09-28) — Accepted (record)

**Context.** The repo already contains a working prototype that predates this suite. This ADR
records what it is, so the v1 build plans a migration — not a blank rewrite. The prototype
frontend is **frozen**; changes happen only through the roadmap.

| Layer | As-built | Spec target | Migration |
|---|---|---|---|
| Framework | Next.js 15.5 (single route, SPA-style) | Next.js 16 `[locale]` routes (ADR-001) | Views → locale routes; state router retired |
| Content | `lib/data.ts` typed TS collections | Payload Postgres collections (ADR-011) | Collections map 1:1 (incl. M1–M8 → Programs); seed script |
| i18n | Inline `TRANSLATIONS`, locales `en/fa/ps` | next-intl, `en/fa-AF/ps` (ADR-003) | Keys → `messages/*.json`; **`fa` → `fa-AF` rename** |
| Styling | Tailwind v4 `@theme` (matches ADR-002 approach) | Same + full [05](05-design-system.md) token pass | Keep layer, run fidelity pass |
| Animation | `motion` package | CSS-only unless justified (ADR-010) | Audit; keep only what CSS can't do cleanly |
| Fonts | Google-Fonts `<link>` (Montserrat/Playfair/Noto Sans Arabic) | next/font self-hosted + Nastaliq (ADR-006) | Self-host; add Nastaliq; kills a third-party request (NFR-6) |
| Forms | Client-side simulation + `mailto:` | Server Actions + Resend (ADR-007) | Wire `lib/forms/` pipeline (FR-57) |
| Icons | `lucide-react` + Material Symbols | `lucide-react` (ADR-010) | Consolidate on lucide; drop the Symbols webfont if unused |
| Deps to drop | `@google/genai`, `firebase-tools` (applet heritage, unused) | — | Remove at scaffold unless a use-case is approved |
| Admin | Mock `AdminView` **removed 2026-09-28** | Payload `/admin` ([11](11-admin-backend.md)) | Phase 2A; no placeholder admin in the meantime |

Details: [07 §0](07-architecture.md#0-as-built-architecture--current-prototype-this-repo-2026-09-28);
requirement-by-requirement coverage: [02 §15](02-requirements.md#15-implementation-coverage--current-prototype-2026-09-28).
