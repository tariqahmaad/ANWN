# AGENTS.md — Coding Contract for the ANWN Website

> **Who this is for:** any AI (or human) agent writing code in this repo — now or in the future.
> **The one-line rule:** `docs/` is the reference for *what and why*; the theme below is the law for *how it looks*.
> Every future implementation must follow the exact same theme and design as the current application. No drift, no improvisation.

---

## 1. Authority & precedence

1. **`docs/` is the source of truth** for requirements, content, architecture, and process. Read them in this order before any non-trivial task:
   | # | File | Use it for |
   |---|------|-----------|
   | 0 | `docs/README.md` | Status: prototype vs target v1, key client decisions |
   | 1 | `docs/02-requirements.md` | FR-x / NFR-x requirement IDs — cite them in your work |
   | 2 | `docs/03-information-architecture.md` | Sitemap, nav, URL/locale scheme |
   | 3 | `docs/04-content-strategy.md` | Content types, trilingual policy, consent & evidence rules |
   | 4 | `docs/05-design-system.md` | Design *intent* ("Dignity & Renewal") — canonical palette rationale, contrast table, component specs |
   | 5 | `docs/06-tech-stack.md` | ADRs (stack decisions) — obey them, especially ADR-008 |
   | 6 | `docs/07-architecture.md` | **§0 = as-built prototype (what runs today). §§1–8 = target v1 (what you plan toward). §0 wins for anything you run; §§1–8 win for anything you estimate.** |
   | 7 | `docs/08-roadmap.md` | Phases, launch checklist, open client items (`PLACEHOLDER`) |
   | 8 | `docs/09-…`, `10-…`, `11-…` | Marketing track, livelihood models (M1–M8), admin backend |
   | 9 | `docs/12-strategic-directives.md` | The four strategic directives + page map (see §8 below) |
2. **This file wins on process.** If any doc and this file conflict on *how to work*, follow this file and flag the conflict in your summary.
3. **Law stack:** §3 (theme) · §3.5 (responsive) · §4 (reuse) · §5 (content) · §6 (safety) are simultaneous, non-negotiable constraints — satisfying one never excuses breaking another. §7 is the process that enforces them.
4. **Missing sources:** `DESIGN.md` and `samples/Binder1.pdf` are referenced by the docs but **are not in this repo**. Never claim to have read them. `docs/05-design-system.md` is their implementable substitute.
5. **Never invent requirements.** Anything the samples imply but don't specify is marked `PLACEHOLDER — needs client input` and collected in `docs/08-roadmap.md`. Keep it a placeholder; do not resolve it yourself.

---

## 2. As-built reality (read before touching code)

The repo holds a **working prototype**: Next.js 15.5 (App Router shell) + React 19 + Tailwind CSS v4, **client-rendered single-page app**. There is **no backend, no CMS, no database, no server actions**.

```
app/
├── layout.tsx        # <html lang="en">, icon font via next/font/local, global metadata
├── page.tsx          # 'use client' state router (currentPath) + AnimatePresence transitions
└── globals.css       # Tailwind v4 @theme tokens + typography utilities  ← THEME LAW (§3)
components/
├── Navbar.tsx / Footer.tsx / Toast.tsx
├── views/            # 10 views: Home, About, Programs, Donate, Stories,
│                     #   Partners, News, Resources, Gallery, Contact
├── modals/           # 10 modals: ProgramDetail, LeaderDetail, Document, NewsReader,
│                     #   Volunteer, Partner, Search (Cmd+K), StoryReader,
│                     #   PledgeCertificate, Lightbox
└── sections/         # Directive + shared sections: HybridDelivery, OurGoal,
                      #   SecurityPrivacy, DonorValue, ReachExplorer (see §8)
components/BrandImage.tsx         # <img> + branded fallback for O5 placeholders — see §6
components/LanguageSwitcher.tsx   # shared EN/دری/پښتو control — see §3.5
lib/
├── data.ts           # ALL content: 8 TS interfaces + 9 typed collections
│                     # (LEADERSHIP_TEAM, LIVELIHOOD_MODELS M1–M8, PROGRAMS_DATA,
│                     #  SUCCESS_STORIES, NEWS_STORIES, RESOURCES_DATA, DOCUMENTS,
│                     #  PARTNERS_DATA, TRANSLATIONS en|fa|ps)
├── strategy.ts       # Directive content: delivery modes, goal copy, security, donor value
└── utils.ts
```

Facts that constrain you:

- **Routing** is `currentPath` React state in `app/page.tsx` (`home | about-us | programs | donate | stories | partners | news-events | resources | gallery | contact`). No URLs per view, nothing deep-linkable. A nav target may carry `#section` (scroll) or `?key=value` (view intent: `news-events?cat=…`, `programs?tab=…`, `programs?program=…`), resolved by the same router. Do not add a router; the v1 migration (`app/[locale]/*` routes) is a roadmap item, not your task unless explicitly asked.
- **i18n** is the client-side `TRANSLATIONS` dictionary with locales **`en | fa | ps`** (note: `fa`, not the spec's `fa-AF` — rename only at migration). RTL is toggled via `dir="rtl"` on the root div.
- **Fonts** are self-hosted: vendored woff2 in `public/fonts` with `@font-face` rules in `globals.css` (Montserrat, Playfair Display, Noto Sans Arabic) and the icon face via `next/font/local` — no Google request at build or runtime, no Nastaliq yet. Do not add `next/font/google` back (it makes production builds depend on a third party); change the pipeline only deliberately (NFR-3/NFR-6).
- **Forms** (contact / volunteer / pledge) are **client-side simulations** (toast + receipt code, `mailto:` fallback). No delivery exists. Keep them simulations.
- **The mock AdminView CMS was removed.** Admin v1 = Payload per `docs/11-admin-backend.md`, not started. Do not build a new admin.
- **Media** are placeholders (`picsum.photos`, `lh3`). Real consented photography is an open client item (O5).
- **Extra deps in the tree** (`motion`, `@google/genai`, `firebase-tools`) are heritage, not spec. You may use the already-installed `motion` for animation (the codebase does); do not add new dependencies without explicit approval.

---

## 3. Theme law — the exact visual system (no drift permitted)

### 3.1 Tokens: `app/globals.css` `@theme` is the only palette

- **Use only token class names that already exist in `app/globals.css`.** Never write a raw hex value in any component, and never invent a new token.
- The live token names (authoritative — copy these exactly):
  - **Purple:** `primary` `#250058` · `primary-container` `#3c157b` · `on-primary` `#ffffff` · `primary-fixed`/`primary-fixed-dim` (pale lavender surfaces/text) · `secondary` `#7140c7` · `secondary-container` `#a576fe` · `secondary-fixed` `#ebddff`
  - **Teal/mint:** `teal-accent` `#14b8a6` · `mint-soft` `#79c9c7` · `tertiary-container` `#003638`
  - **Surfaces:** `background`/`surface` `#fdf8ff` (purple-tinted white) · `surface-crisp` `#ffffff` (cards) · `surface-container-low` `#f7f1ff` · `surface-container` `#f1ebff` · `surface-container-high` `#ebe5ff` · `surface-variant` `#e6dffa` · `canvas-tinted` `#f9f8fc` (alt canvas)
  - **Text/lines:** `on-surface`/`slate-text` `#1e1b2e` (body) · `on-surface-variant` `#4a4551` (secondary text) · `outline` `#7b7482` · `muted-border` `#e5e1f0` (all hairlines/card outlines/input frames) · `error` `#ba1a1a`
- **Reconciliation note:** `docs/05-design-system.md §1` describes canonical *intent* (e.g. `primary-deep`, `violet`, `teal-strong`) that does not always match the live token names above. **The live `globals.css` names win.** If you need a documented intent (e.g. "accent CTA fill must pass 4.5:1 with white text"), satisfy the *intent* using the closest live token and verify contrast — do not import the 05 names.
- **Fidelity check: any change introducing a color, shadow, or radius outside this file is rejected. Tokens live in one file; components consume tokens only.**

### 3.2 Gradients (verbatim, reserved uses)

- **Feather Plume** `linear-gradient(135deg, #3C157B 0%, #7B4BD2 55%, #8B5CF6 100%)` — hero banners and high-profile feature cards **only**.
- **Branch of Hope** `linear-gradient(135deg, #0B8A8F 0%, #14B8A6 60%, #79C9C7 100%)` — metrics visuals and progress meters **only**.
- Primary-button hover uses a **2-stop** plume (`#3C157B → #7B4BD2`); the 3-stop plume is reserved for banners. Never put body text over the light end of Branch-of-Hope (white on `#79C9C7` ≈ 1.9:1).

### 3.3 Typography (use the utility classes, never ad-hoc sizes)

| Utility | Look | Use for |
|---|---|---|
| `font-display-hero` | Playfair 700, 48/58 (32/40 mobile) | Home hero only |
| `font-headline-lg` | Playfair 700, 36/44 (26/34 mobile) | Page titles |
| `font-headline-md` / `font-headline-sm` | Playfair 600, 24/32 · 20/28 | Section / card titles |
| `font-stat-counter` | Montserrat 700, 36/44 | Metric numbers |
| `font-body-lg` / `font-body-md` / `font-body-sm` | Montserrat 400, 18/28 · 15/24 · 13/20 | Lead / body / fine print |
| `font-label-md` / `font-label-sm` | Montserrat 600, tracked | Buttons, chips, uppercase descriptors |

- **RTL (NFR-3):** under `dir="rtl"`, display/body swap to Arabic-script fonts with **line-height 1.6 (unitless)**, letter-spacing reset, and no uppercase transforms on label classes. Never use physical `left/right` utilities — always logical (`ms-*, me-*, start-*, end-*`) so layouts mirror automatically.

### 3.4 Component recipes (match existing code, don't redesign)

- **Page scaffold:** full-bleed colored bands edge-to-edge; inner content in `max-w-7xl mx-auto px-6 lg:px-12`. Cards: `bg-surface-crisp rounded-3xl border border-muted-border shadow-sm`, hover lift (`hover:-translate-y-…`, `hover:shadow-xl`). Feature banners: `rounded-[2rem]`/`rounded-3xl` with ambient blur circles (`blur-3xl`, `pointer-events-none`).
- **Buttons:** primary = `bg-primary text-white rounded-full` + heart/handshake icon; hover deepens (`hover:bg-secondary`/`hover:bg-primary-container`) with shadow; secondary = `bg-surface-crisp border border-muted-border text-primary`; accent = teal (`bg-teal-accent text-white`). Always `type="button"` (or `type="submit"` in forms) and `cursor-pointer`.
- **Chips/badges:** `rounded-full`, tinted fill (`bg-secondary-fixed`, `bg-teal-accent/15`), `label-sm` semibold; bilingual micro-labels with `dir="rtl"`.
- **Icons:** Material Symbols via `<span className="material-symbols-outlined …">name</span>` (this is what the prototype uses — keep it for consistency). Brand feather/laurel glyphs are inline SVGs, decorative only (`aria-hidden`-equivalent, no meaning conveyed by image alone).
- **Motion:** `motion/react` micro-interactions only (fade/slide ≤0.3s, hover lift, count-ups); gate behind `prefers-reduced-motion` where the codebase already does; never motion for its own sake.
- **Contrast (NFR-2):** no text below 4.5:1 anywhere. Mint/violet appear as large/uppercase text, icons, or on purple — never small body text on white. Focus rings are 2px solid and never suppressed. Touch targets ≥ 44×44px.

### 3.5 Responsive law — phones are the default, not an afterthought

Many participants, staff, and donors open this site on a phone over 2G (see NFR-6 / `docs/04` low-bandwidth rule). **Every change must be verified at 320px before it is called done.** Desktop is the easy case; phone is the case that ships.

**Breakpoints** (Tailwind v4 defaults — `globals.css` defines no custom screens):

| Prefix | Min width | Layout |
|---|---|---|
| *(none)* | 0 | **Phones.** Single column, stacked. Assume 320px as the floor. |
| `sm:` | 640px | 2-column grids, full labels, extra ribbon controls |
| `md:` | 768px | 2-up cards, 8-col grid |
| `lg:` | 1024px+ | Desktop nav, 3–4-up cards, 12-col grid |

- **Never invent a breakpoint.** `xs:` is **not defined** — `hidden xs:inline` silently does nothing and both branches render (this bug shipped in the navbar; grep for `xs:` and fix if found). Only `sm/md/lg/xl/2xl` exist.
- **No horizontal overflow, ever.** Nothing may exceed 100% viewport width at 320px. A fixed-width row of chips, tabs, or a segmented control is the usual culprit — make it `flex-wrap`, scroll horizontally inside a `overflow-x-auto` wrapper, or collapse it into the mobile drawer.
- **Segmented controls / pill groups:** on phones render a **short** label, and the full word from `sm:` up (e.g. `<span className="sm:hidden">EN</span><span className="hidden sm:inline">English</span>`). Keep the full name in `aria-label`/`title` so assistive tech is identical at every width.
- **Touch targets:** ≥44×44px for anything tappable on a phone. Desktop-dense bars (the 40px utility ribbon) may be smaller only if an equivalent ≥44px control exists in the mobile drawer — the drawer is the fallback, not an excuse to drop the control.
- **When a bar runs out of room,** drop the *secondary* item on mobile (email, secondary icon) and keep the primary, or move the control into the drawer. Do not let both shrink into illegibility. Never hide a control on mobile without providing it elsewhere in the drawer.
- **Tables** (e.g. the hybrid routing matrix) need an `overflow-x-auto` wrapper with an explicit `min-w` on the inner `<table>`; they may scroll sideways, but must not widen the page.
- **Images:** always `w-full h-auto` (or a fixed `aspect-*` frame with `object-cover`). Never ship a fixed `width={N}` that exceeds 320px.
- **Long content:** Arabic-script and Pashto strings are wider than their English equivalents — test the RTL layout at 320px too, not just English. Wrap with `break-words` where a heading could overflow.
- **Sticky/fixed chrome** (navbar, tab bars) must not cover content: verify the `pt-[120px]` top offset in `app/page.tsx` still clears the header on small screens.
- **Test matrix before finishing:** 320px · 375px · 768px · 1280px, in **English and one RTL locale (دری)**. Say in your summary which widths you checked.

---

## 4. Reuse law — one source of truth, zero duplication

Duplication is the most expensive defect in this codebase: the same figure copied into three views drifts apart, the same card markup pasted into five files drifts stylistically, and the same sentence in EN and Pashto drifts factually. **Before writing anything, prove it does not already exist.**

**One canonical home per fact, string, style, and behavior:**

| Kind | Canonical home | Never do this |
|---|---|---|
| Content & figures | `lib/data.ts`, `lib/strategy.ts` | Type a number or sentence directly into a view |
| Directive content & copy | `lib/strategy.ts` (all 3 locales together) | Re-word the same claim per page |
| Security/disclosure wording | `SECURITY_PROTOCOLS` + the `DocumentModal` doc entry | Paraphrase it into a weaker per-page version |
| Impact metrics & allocation | `DONOR_IMPACT_METRICS`, `DONOR_ALLOCATION` | Re-list `89.2%` or `$380K` as a fresh literal |
| Design tokens & type | `app/globals.css` `@theme` | Inline a color, size, or shadow |
| Repeated UI | `components/sections/`, `components/LanguageSwitcher.tsx` | Copy a section into a second file |
| Form logic | The existing pattern in `DonateView` / `ContactView` | Re-implement validation or receipt codes |
| Route names | The `currentPath` union in `app/page.tsx` | Invent `'donations'` next to `'donate'` |

**Rules**

1. **Search before you add.** `grep` for the text, number, or class you are about to write. If it exists, import it. Extracting a shared component is always better than a second copy.
2. **One component, many placements.** A section that appears on several pages is **one file with a `variant` prop** (`'full' | 'compact' | 'tiers'`), never N near-identical files. This is already the pattern for all four directive sections.
3. **Variants change density, never meaning.** `compact` may drop the supporting table; it must never restate a figure differently or soften a commitment (§8 "one promise").
4. **Derive, never re-declare.** Compute counts from the array (`NEWS_STORIES.length`), not a hardcoded `3`. Compute totals from the source slice, not a copied number.
5. **All locales move together.** Adding an EN string means adding its FA/PS sibling in the same edit — inside the same dictionary object, so no locale can be left behind (§5 trilingual policy).
6. **Two lines is a component; twenty is a section.** If the same markup or class-string appears twice, lift it. If it appears in three or more places, it is a bug waiting to happen.
7. **Repetition is allowed for rhythm, not for content.** Repeating a *metric across pages* is correct (it is one promise, per §8). Repeating a *number literal* is not — map over the shared array instead.
8. **When you de-duplicate, update the docs.** If a section moves or a component is extracted, update the §8 page map and `docs/12` in the same change, or the next agent inherits a map that lies.

---

## 5. Content & voice rules (`docs/04-content-strategy.md`)

- **Tone:** dignified, empowering, human-centered. Women are **agents, never victims** — lead with agency verbs (*leads, builds, advocates*), never pity framing. Sentence-case headlines with concrete outcomes.
- **Trilingual:** English is source of truth; Dari/Pashto ship alongside (`dir="rtl"`, `OUR_GOAL_COPY`-style dictionaries). Missing translation → English fallback under one small dismissible notice per page, never a blank region.
- **Evidence discipline:** every statistic carries source + year (in fine print or `sub` fields). No unverifiable numbers. The canonical metrics are in `lib/strategy.ts` (`DONOR_IMPACT_METRICS`) and the 2024 Annual Report figures — reuse them, don't invent new ones.
- **Consent & dignity (non-negotiable):** stories/gallery items require `consentOnFile`; default to pseudonyms + province-level location; no face photos or recognizable landmarks without explicit consent; alt text mandatory but never naming an unconsented individual.

---

## 6. Safety & trust rules (violations block the task)

1. **Donations are informational only (ADR-008).** Pledge simulation + bank-wire-via-fiscal-sponsor info. **No online payments, no PayPal, no card fields, no payment SDK — ever.** No frequency toggles that imply processing.
2. **Protect identities.** Beneficiary/contact stores stay segregated from web/donor systems; reporting uses aggregated anonymized counts. Strip EXIF/GPS on upload; re-encode images.
3. **Operational security.** Publish city-level location only (`Kabul HQ (City Only)` pattern); street addresses/maps only after threat assessment (O13). Encrypted-intake, quick-exit, and discreet-delivery patterns in copy must stay consistent — never weaken their wording.
4. **No secrets in code.** Placeholder keys/receipts only (e.g. `CIVCUS33XXX`-style demo rails stay clearly demo). Real credentials, real bank details, real PGP blocks: never commit.
5. **Accessibility is a release gate** (NFR-2/NFR-3): keyboard paths for every modal/drawer (Esc closes, focus trapped), `aria-label`/`role` on interactive composites, `prefers-reduced-motion` respected.

---

## 7. Engineering workflow

### 7.1 Before coding
1. Read this file, then the docs in §1's order (at minimum: README, 02, 05, 07-§0, and 12 for donor-facing work).
2. Inspect the actual files you'll touch (`read` before `edit`; never claim to have inspected what you haven't). Match surrounding patterns instead of introducing new ones.
3. Keep the todo list updated for multi-step work (`todo_write`): one todo per concrete step, mark completed as you go.

### 7.2 While coding
- **Client components** start with `'use client';`. Views take `onNavigate`-style callbacks (state router — see §2); sections take narrow props (`variant`, `onNavigate`, `onOpenDocument`, `onOpenPartner`, `onSelectProgram`).
- **New content → typed data first:** extend `lib/data.ts` (interfaces + collections) or `lib/strategy.ts` (directive content), then consume it in components. No hardcoded copy that belongs in data.
- **Search before you write (§4):** `grep` for the string, figure, or markup you are about to add. If it exists, import it or extract a shared component — never paste a second copy.
- **New page sections → `components/sections/`** with a `variant` prop (`'full' | 'compact' | 'tiers'`) so pages share one implementation (see §8's page map — add new rows there and in `docs/12` when you place a section).
- **New documents → the `DOCUMENTS` record in `lib/data.ts`** plus a Footer link; keep the `category · date / author · pages` header format.
- **Styling:** Tailwind utilities with theme tokens only (§3). No new CSS files, no inline `style` colors, no new breakpoints. **Build mobile-first and check §3.5 before calling any layout change done.**
- **Ask before:** adding dependencies, changing fonts/routing/i18n scaffolding, touching `.env*`, deleting files, or resolving a `PLACEHOLDER`/open item.
- **Git authorship:** never invent a commit author. Use the identity already configured (`git config user.name` / `git config user.email`) exactly as-is — no `-c user.name=…` overrides, no `@local` addresses. If none is configured, stop and ask the user instead of committing.

### 7.3 Parallel subagents for heavy work

When a task is heavy — multi-page integrations, audits across many files, multi-angle research, or several independent implementations — **fan out with parallel subagents** instead of grinding through it serially. This is the default for efficiency, not an exception.

- **When to delegate:** 3+ independent workstreams; any audit/review/migration spanning many files; research with independent angles; verification of your own findings by an independent pass. Single-file or tightly coupled edits stay inline — don't parallelize what shares state.
- **How to launch:** start all independent delegations **together in one block** (one message per delegation), each with a self-contained prompt: goal, exact files/docs to honor (§1–§6 of this contract), expected return shape, and what *not* to touch. Give background context (`run_in_background` default) and keep working — do useful inline work while they run; never idle-wait and never duplicate a running delegation's work.
- **Scope discipline:** each delegation owns a disjoint file set or question. Overlapping scopes cause merge conflicts and theme drift — partition first, then launch. Record the partition in your todos.
- **Collect before finishing:** track every delegated job; gather each result before the final answer; reconcile conflicts yourself (theme law §3 and safety rules §6 settle all disputes). Kill delegations that stopped mattering instead of letting them burn.
- **Subagents inherit this contract.** Paste a pointer to this file plus the specific §1 doc rows and §3 recipes they need — never assume they share your context.

### 7.4 Verification (do all four, in order)
1. `./node_modules/.bin/tsc --noEmit` — must be clean (`npx` is unavailable in this environment; use the local binary).
2. `./node_modules/.bin/next build` — must compile; the `PageNotFoundError: /_document` notice during "Collecting page data" is a known App-Router artifact and is benign **only if** the build still reports success.
3. Re-read your diff (`git status --short`, `git diff --stat`) and confirm every hunk is intentional — the tree may contain others' uncommitted work; never sweep it into your change.
4. **Responsive check (§3.5)** for any layout, component, or copy change: verify no horizontal overflow at 320px / 375px / 768px / 1280px, in English **and** دری. If you could not check visually, say so explicitly in the summary rather than implying it passed.

### 7.5 Banned list
Raw hex/rgb in components · new `@theme` tokens without approval · new deps · payment SDKs/card inputs · real secrets/keys/bank data · face photos or full names for beneficiaries · `left-/right-` physical utilities · ad-hoc font sizes outside §3.3 · English-only additions to user-facing flows (ship the Dari/Pashto microcopy or mark the gap explicitly) · CMS/admin rebuilds · **invented breakpoints (`xs:` and friends) · fixed widths that overflow 320px · a control hidden on mobile with no drawer equivalent · shipping a layout change without checking it at 320px (§3.5) · a copied/pasted second version of a component that already exists · re-typing a figure, stat, or sentence that lives in `lib/data.ts` / `lib/strategy.ts` (§4) · committing under an invented author/email — use the configured git identity as-is (§7.2).**

---

## 8. Strategic directives — integration map (keep in sync)

Content: `lib/strategy.ts` · Sections: `components/sections/` · Record: `docs/12-strategic-directives.md`.

| Page | D1 Hybrid delivery | D2 Our Goal | D3 Security & Privacy | D4 Donor value |
|---|---|---|---|---|
| Home | — | compact | — | — |
| Programs | full | — | — | tiers | (+ ReachExplorer, moved from Home)
| About | — | compact | compact | tiers |
| Donate | — | — | full | full |
| Partners | — | — | compact | tiers |
| Global | — | — | disclosure doc + Footer link | — |

Rules: the **same tiers, metrics, and allocation figures appear on every page** (one promise, no per-page variants). Bilingual goal copy stays in `OUR_GOAL_COPY` (EN/FA/PS together — never ship one locale alone). Security wording (TLS, role-based access, erasure, segregation) is formal disclosure language — quote it, don't paraphrase it into weaker claims.

---

## 9. Definition of done

- [ ] Docs consulted and requirement IDs / doc sections cited in the summary.
- [ ] Theme fidelity: tokens, typography, recipes, gradients, contrast, RTL per §3 — zero new hex.
- [ ] **Responsive: no horizontal overflow at 320px; EN + RTL both checked (§3.5). Widths tested: ______.**
- [ ] Content rules per §5 (agency voice, sourced stats, consent-safe media, trilingual microcopy).
- [ ] **Reuse per §4: grepped before adding; no copied components, no duplicated literals, all locales added together.**
- [ ] Safety rules per §6 unbroken (especially ADR-008).
- [ ] `tsc --noEmit` clean + `next build` succeeds.
- [ ] Diff is minimal and intentional; §8 map and `docs/12` updated if sections moved.
- [ ] Commits (if any) carry the user's configured git identity — never an invented author (§7.2).
- [ ] Final summary states: what changed (files), which docs governed, verification output, and anything left as `PLACEHOLDER`.
