# 07 — Technical Architecture

**ANWN Website · Structure, routing, data, SEO, deployment**
Implements decisions from [06-tech-stack.md](06-tech-stack.md) against requirements from
[02-requirements.md](02-requirements.md).

> **Status note (2026-09-28):** this document describes two states. **§0 is the as-built
> architecture of the current working prototype** — the code in this repo today, which is
> preserved as-is. **§§1–8 are the target v1 architecture** (Next.js 16 + next-intl + Payload)
> to be built out from that prototype per [08-roadmap.md](08-roadmap.md). Where the two differ,
> §0 wins for anything you run today; §§1–8 win for anything you plan or estimate.

---

## 0. As-built architecture — current prototype (this repo, 2026-09-28)

A single-route Next.js **15.5** (App Router shell) + React 19 + Tailwind CSS v4 client-rendered
single-page app. There is **no backend, no CMS, no database, no server actions** — all content
is static typed data, all navigation is client-side state. This is the foundation the v1 build
starts from; keep it running untouched while §§1–8 are implemented around/over it.

```
anwn-prototype/                    # current repo layout (as-built)
├── app/
│   ├── layout.tsx                 # self-hosted next/font faces + local Material Symbols, metadata
│   ├── page.tsx                   # 'use client' state router + AnimatePresence + skip link
│   └── globals.css                # @theme tokens, two brand gradients, typography, RTL rules
├── components/
│   ├── Navbar.tsx / Footer.tsx / Toast.tsx
│   ├── LanguageSwitcher.tsx       # shared EN/دری/پښتو control
│   ├── TranslationNotice.tsx      # dismissible per-page fallback notice (docs/04 §2)
│   ├── BrandImage.tsx             # <img> with the branded fallback panel (O5 images)
│   ├── views/                     # 10 views: Home, About, Programs, Donate, Stories,
│   │                              # Partners, News, Resources, Gallery, Contact
│   ├── sections/                  # Directive sections: HybridDelivery, OurGoal,
│   │                              # SecurityPrivacy, DonorValue, ReachExplorer
│   └── modals/                    # 10 modals: ProgramDetail, LeaderDetail, Document,
│                                  # NewsReader, Volunteer, Partner, Search (⌘K),
│                                  # StoryReader, PledgeCertificate, Lightbox
├── lib/
│   ├── data.ts                    # ALL content: 8 TS interfaces + 9 typed collections
│   │                              # (LEADERSHIP_TEAM, LIVELIHOOD_MODELS M1–M8, PROGRAMS_DATA,
│   │                              # SUCCESS_STORIES, NEWS_STORIES, RESOURCES_DATA, DOCUMENTS,
│   │                              #  PARTNERS_DATA, TRANSLATIONS en/fa/ps)
│   ├── strategy.ts                # directive copy, metrics, allocation, partnership tiers
│   └── useModalA11y.ts            # shared dialog contract: Esc, focus trap, scroll lock
└── next.config.ts                 # picsum + lh3 remote images (standalone output removed —
                                   # symlink trace fails on Windows without Developer Mode)
```

Key as-built facts (verified against code — see coverage in [02 §15](02-requirements.md#15-implementation-coverage--current-prototype-2026-09-28)):

- **Routing:** `currentPath` React state in `app/page.tsx` (`home | about-us | programs | donate
  | stories | partners | news-events | resources | gallery | contact`). No URLs per view, no
  locale URL segments — nothing is deep-linkable or shareable yet (FR-33, NFR-4 gap). A
  navigation target may carry two optional suffixes, resolved by the same state router:
  `#section` scrolls to an element id once the view mounts (with a top-of-page fallback), and
  `?key=value` sets a view-level intent — `news-events?cat=<category-slug>` selects a dispatch
  category, `programs?tab=<core|livelihoods|ladder|calculator>` selects a programs tab, and
  `programs?program=<id>` opens that program's detail dialog. Unknown values fall back to the
  view's default. This is what makes the nav sub-items land on the thing they name; it is not a
  URL scheme.
- **i18n:** client-side `TRANSLATIONS` dictionary, locales **`en | fa | ps`** (note: `fa`, not
  the spec's `fa-AF` — rename at migration). The active locale now drives
  `document.documentElement.lang`/`dir`; Arabic-script typography swaps in `globals.css`.
  Long-form body copy is still English: a dismissible `TranslationNotice` explains the fallback
  on every page (docs/04 §2 policy). `OUR_GOAL_COPY` is fully trilingual.
- **Fonts:** self-hosted as vendored woff2 in `public/fonts` with the `@font-face` rules in
  `globals.css` (Montserrat, Playfair Display, Noto Sans Arabic, plus metric-compatible fallback
  faces), and the Material Symbols icon face via `next/font/local`. No build-time and no runtime
  Google request (ADR-006 / NFR-3 / NFR-6 ✅) — the earlier `next/font/google` setup fetched
  Google CSS during the build, which made production builds depend on a third party.
- **Donations:** compliant with ADR-008 — informational amounts + pledge simulation, no
  frequency toggle, no payments, no card data (FR-49/50/54 ✅). Bank/routing details are never
  published; wire instructions are issued by the fiscal sponsor on request.
- **Forms:** contact/volunteer/pledge are client-side simulations whose copy says so — no
  delivery, no receipt (FR-57 gap). No PGP key or Signal fingerprint is published.
- **Admin:** the prototype's mock `AdminView` CMS was **removed 2026-09-28** (all routes, nav,
  footer, and translation keys deleted). Admin v1 = Payload per [11](11-admin-backend.md),
  not started.
- **Media:** remote placeholder images (`lh3.googleusercontent.com`) rendered through
  `BrandImage`, which swaps a local brand panel when a placeholder id fails so no card
  renders as an empty frame; real consented photography is O5 and still open. Story cards
  suppress portraits for pseudonymised stories.
- **Accessibility:** all 10 modals use `useModalA11y` (role=dialog, Esc, focus trap/return,
  scroll lock); skip link and `aria-live` toasts are in place (NFR-2 baseline).
- **Deps not in the spec baseline:** `motion` (animation; ADR-010 preferred CSS-only),
  `@google/genai` (AI-Studio applet heritage — remove if unused at migration), `firebase-tools`
  devDependency (unused — remove at migration).

**Migration pointers (prototype → target):** `lib/data.ts` collections map 1:1 onto the
Payload collections in §3 / [04 §1](04-content-strategy.md#1-content-types) (including the
M1–M8 livelihood models → Programs); `TRANSLATIONS` keys map onto `i18n/messages/*.json`;
views map onto `app/[locale]/*` routes; modals map onto detail routes + `ui/` primitives
(Lightbox, Search index per FR-32). Nothing is thrown away — it is re-homed.

---

## 1. Project structure

```
anwn-website/
├── app/
│   ├── [locale]/                     # en | fa-AF | ps  (next-intl routing)
│   │   ├── layout.tsx                # <html lang dir>, fonts, Header/Footer
│   │   ├── page.tsx                  # Home
│   │   ├── about/page.tsx
│   │   ├── programs/page.tsx
│   │   ├── programs/[slug]/page.tsx
│   │   ├── news/page.tsx
│   │   ├── news/[slug]/page.tsx
│   │   ├── stories/page.tsx
│   │   ├── stories/[slug]/page.tsx
│   │   ├── resources/page.tsx
│   │   ├── gallery/page.tsx
│   │   ├── partners/page.tsx
│   │   ├── support/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── privacy/page.tsx
│   │   ├── terms/page.tsx
│   │   └── not-found.tsx
│   ├── opengraph-image.tsx (per collection)  # prerendered OG images
│   ├── sitemap.ts · robots.ts
│   └── globals.css                   # Tailwind v4 @theme tokens (05-design-system §1)
├── components/
│   ├── layout/                       # Header, UtilityBar, Footer, Drawer, LanguageSwitcher
│   ├── ui/                           # Button, Chip, Card, Tabs, Input, Pagination,
│   │                                 # MetricBand, SectionDivider, Timeline, Lightbox, Notice
│   └── sections/                     # page-level composed sections (Hero, MissionVision, …)
├── payload.config.ts                 # Payload 3 config (collections, localization, access control)
├── collections/                      # News, Programs, Stories, Resources, Gallery, Partners, Media,
│                                     # HomeSections, SiteSettings, Users, Redirects, Submissions
├── seed/                             # one-time seed script (brand-kit content → collections)
├── i18n/
│   ├── routing.ts · request.ts       # next-intl config
│   └── messages/{en,fa-AF,ps}.json   # UI strings
├── lib/
│   ├── content/queries.ts            # typed reads via the Payload Local API
│   ├── seo/{metadata.ts,jsonld.ts,alternates.ts}
│   └── forms/{contact.ts,volunteer.ts,membership.ts}  # server actions
├── public/
│   ├── brand/                        # logo lockups, motifs, patterns (SVG)
│   ├── files/                        # downloadable PDFs (resources)
│   └── images/                       # photos (processed, EXIF-stripped)
├── docs/                             # this documentation suite
└── proxy.ts                          # locale negotiation & root redirect (Next 16; ex-middleware.ts)
```

## 2. Rendering & routing

- **Strategy:** full static generation (`export const dynamic = 'force-static'` where possible), with
  next-intl wired for static rendering (`setRequestLocale` in every layout/page — otherwise the request
  config reads cookies/headers and silently defeats `force-static`). Public pages read from Postgres via
  the Payload Local API; **on-demand revalidation** — publish/unpublish hooks in the admin call
  `revalidatePath` for the affected routes, so new content is live in seconds without rebuilds (a
  15-minute ISR fallback guards against missed hooks). Git remains the code source of truth; content
  changes ship through the dashboard, not through commits.
- **`[locale]` segment** holds all pages. `proxy.ts` (Next 16's renamed middleware) handles locale
  negotiation; the root redirect is a **307** (never 308 — a cached permanent redirect would pin one
  locale); unknown locale segments are 404'd in `[locale]/layout.tsx` via
  `hasLocale(routing.locales, params.locale)` → `notFound()`. `generateStaticParams` enumerates locales × content slugs.
- **Localized slugs:** content queries resolve `slug` per locale (localized slug fields, English canonical key);
  `generateStaticParams` returns all locale-slug pairs; locale switcher links use the localized slug of
  the target locale (FR-2).
- **`<html lang dir>`** set once in `[locale]/layout.tsx`: `en→ltr`, `fa-AF/ps→rtl` (NFR-3).

## 3. Content pipeline (Payload CMS)

1. **Collections** defined in `collections/` implement the field models of
   [04-content-strategy.md §1](04-content-strategy.md#1-content-types); localized fields use Payload's
   `localized: true` (locales `en` / `fa-AF` / `ps`); access control per
   [11-admin-backend.md §4](11-admin-backend.md#4-roles--permissions).
2. **Hooks & gates:** `beforeValidate`/`beforeChange` enforce the consent gates (stories/gallery cannot
   publish without `consentOnFile`, FR-68) and generate slugs; the Media upload hook runs EXIF
   stripping + AVIF/WebP renditions (FR-65). Large files (>~4 MB) upload direct-to-Blob from the
   browser (client upload tokens), bypassing the ~4.5 MB serverless request-body cap.
3. **Queries:** typed reads via the Payload Local API —
   `payload.find({ collection, locale, fallbackLocale: 'en', where })` — returning locale-projected
   objects (`isFallback` flagged where a translation is missing, rendered as the Notice component).
4. **Revalidation:** `afterChange`/`afterDelete` hooks map affected URLs → `revalidatePath` per locale (§2).
5. Pages consume queries directly (RSC); no client-side data fetching on content pages. The FR-32
   search index is generated from a full-collection query at build.

## 4. Forms & donations

- **Server Actions** (`'use server'`) in `lib/forms/` (`contact.ts`, `volunteer.ts`, `membership.ts`):
  zod validation → honeypot + **Upstash Redis rate limit** (serverless-safe, keyed on
  `x-forwarded-for`) → send via the **Resend HTTP API** → return typed result. Client shows inline
  errors in the active language (FR-56) or success state; on provider failure offers a `mailto:`
  fallback (NFR-8). The contact form is general-inquiries only — **no help-seeking intake over
  unencrypted email in v1** (FR-60, O16).
- **Donate:** informational only (no online payments in v1, ADR-008). Suggested amounts render as
  impact indications; the pledge form posts through the same pipeline; bank-transfer details come from
  admin Site settings (editable content, not code).
- No PII is stored server-side; form payloads transit only to the email provider.

## 5. SEO & i18n specifics (NFR-4)

- `lib/seo/metadata.ts` builds `Metadata` per page from the localized content: title template
  (`%s · ANWN`), description, OpenGraph/Twitter card (OG images **prerendered** via the file-convention
  `opengraph-image.tsx` per collection — build-time, CDN-cached, no per-crawl function invocations).
- **Alternates:** every page emits `alternates.canonical` + `alternates.languages`
  (`en`, `fa-AF`, `ps`, `x-default→en`) — codes match the URL segments and `<html lang>` exactly
  (a mismatched `en-US` hreflang risks being ignored), and each alternate resolves the target locale's
  **localized slug** from the loaders. Filtered views (`?type=…&q=…`) canonicalize to the base index.
- `app/sitemap.ts` enumerates all locales × routes from content queries; `robots.ts` disallows `/admin`, allows all public paths, points to the sitemap.
- **JSON-LD:** `Organization` (+ `logo`, `sameAs` socials, `contactPoint`) site-wide; `NewsArticle` on news
  detail; `BreadcrumbList` on inner pages; `Event` on event items.
- RSS feed (English) at `/rss.xml` for news (S in backlog if unused).

## 6. Deployment & environments

| Env | Trigger | Purpose |
|---|---|---|
| Preview | every PR | ANWN content review ([04-content-strategy §6](04-content-strategy.md#6-content-lifecycle-post-launch)) |
| Production | merge to `main` | `anwn.af` (confirmed 2026-09-27) |

- **Env vars:** `DATABASE_URL` (Neon Postgres, EU region), `PAYLOAD_SECRET`, `BLOB_READ_WRITE_TOKEN`
  (Vercel Blob), `RESEND_API_KEY` (HTTP API — not SMTP), `CONTACT_TO_EMAIL`, `NEXT_PUBLIC_SITE_URL`.
  No secrets in client bundles.
- **Headers** (vercel.json / next.config): HSTS, `X-Content-Type-Options: nosniff`,
  `Referrer-Policy: strict-origin-when-cross-origin`, and a **real CSP**: `script-src 'self' 'nonce-…'
  'strict-dynamic'` (nonce generated in `proxy.ts`; App Router injects inline hydration scripts, so
  `'self'` alone breaks hydration and blanket `'unsafe-inline'` guts the policy), `style-src 'self'
  'unsafe-inline'` (Next inline styles + OG image rendering), `img-src 'self' data:`, no third-party
  frame hosts (no map embed — FR-55) (NFR-5).
- **Function region:** `bom1` (Mumbai) for server actions, `/admin`, and ISR regeneration — cuts RTT for
  the Afghan/South-Asia audience on the site's only dynamic paths; static responses stay on the edge
  CDN. The eu-central DB ↔ `bom1` RTT (~100 ms) is acceptable: public pages are cached, and dashboard
  editing tolerates it.
- **Email authentication:** SPF, DKIM, and DMARC enforcement on the sending domain (deliverability +
  anti-spoofing for a domain-name confusion target, O12); inbox hosted outside Afghan jurisdiction.
- **Backups:** content lives in Postgres — Neon point-in-time recovery + weekly automated JSON content
  export to private storage, restore rehearsed before launch (FR-71); the repo remains the code source
  of truth (NFR-8).
- **Analytics:** none by default; Umami/Plausible snippet behind env flag (ADR-009).

## 7. Performance engineering (NFR-1)

- RSC-first: only the language switcher, drawer, tabs/filters, donate widget, and lightbox ship JS.
- `next/image` everywhere (AVIF/WebP, responsive `sizes`, lazy below fold); hero images preloaded.
- Fonts: `next/font` with `display: swap`, Nastaliq subset to used weights.
- Tabs/filters/pagination operate on server-rendered page data (client filtering of the current page's
  items is acceptable per FR-32/33).
- Budget gates in CI: **Lighthouse CI** assertions (including `total-byte-weight`) and a
  Playwright-transferred-JS check against the ≤150 KB gzip budget (NFR-1). Next 16's Turbopack-default
  builds removed the old First-Load-JS output metrics and break webpack-based analyzers
  (`@next/bundle-analyzer` only behind a `--webpack` debug build, if at all).

## 8. Testing & QA plan

| Layer | Tooling | Gate |
|---|---|---|
| Content integrity | Payload field validation + access-control unit tests (roles, consent gates) | CI |
| Admin CRUD smoke tests (roles, consent gates, media upload pipeline) | Playwright against `/admin` on a preview DB | required pre-launch |
| Types | `tsc --strict` | CI |
| Lint/format | ESLint + Prettier | CI |
| Unit (loaders, seo, forms validation) | Vitest | required for `lib/` |
| E2E happy paths (nav, locale switch, donate handoff, contact submit) | Playwright (desktop + mobile, EN + fa-AF) **with `toHaveScreenshot` RTL snapshots** to catch layout regressions | required pre-launch |
| SEO output | Playwright assertions of hreflang/canonical on three representative routes | required pre-launch |
| Reduced motion | `prefers-reduced-motion` check (count-up/animations disabled, FR-20/62) | required pre-launch |
| Dependency audit | `npm audit --audit-level=high` / Dependabot | CI-blocking |
| A11y | `@axe-core/playwright` per page ×3 locales | zero serious/critical |
| Visual | per-page PNG review against mockups | sign-off |

## 9. Phased build order

See [08-roadmap.md](08-roadmap.md) — Phase 1 scaffold implements §1 structure, §2 routing, and the
token layer of [05-design-system.md](05-design-system.md) before any page work begins.
The build starts **from the §0 prototype**: views, modals, `lib/data.ts` collections, and the
`TRANSLATIONS` dictionary migrate per the pointers in §0 (no rewrite from blank).
