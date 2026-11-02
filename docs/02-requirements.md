# 02 — Requirements Specification

**ANWN Website · Functional & non-functional requirements**
Requirement IDs are stable and referenced across all docs. Traceability: `Source: p.N` refers to `samples/Binder1.pdf`.

Priorities: **M** = must have (launch blocker) · **S** = should have · **C** = could have (post-launch OK).

---

## 1. Global / site-wide

| ID | Requirement | Pri | Source |
|----|-------------|-----|--------|
| FR-1 | Top utility bar with language switcher (EN / دری / پښتو) and social icons (Facebook, X, Instagram, LinkedIn, YouTube) | M | p.6 |
| FR-2 | Language switcher preserves the current page when switching locale; active locale visually highlighted (segmented pill per DESIGN.md). If the target locale has no translation for the current item (or the user is on a 404), the switcher links to the target-locale **section index** (e.g., `/fa-AF/news`) or Home | M | DESIGN.md, review |
| FR-3 | Main navigation: Home · About Us ▾ · Programs ▾ · News & Events ▾ · Resources ▾ · Gallery ▾ · Contact, plus a prominent **Donate Now** button | M | p.6, p.10 |
| FR-4 | Dropdown menus for About Us, Programs, News & Events, Resources (contents per [03-information-architecture.md](03-information-architecture.md)); fully keyboard-navigable | M | p.6 |
| FR-5 | Sticky/frosted-glass header on scroll (Level 3 elevation) with mobile drawer (hamburger) navigation | M | DESIGN.md, p.6 |
| FR-6 | Active nav item highlighted (royal purple) | M | p.10–26 mockups |
| FR-7 | Breadcrumbs on all inner pages (e.g., Home / About Us) | S | p.22, p.25 |
| FR-8 | Footer per mockups: logo, mission line, nav columns, contact info, social icons, tagline band ("Empowering Women, Building a Stronger Afghanistan") | M | p.1, p.7 |
| FR-9 | All interactive elements meet focus-visible requirements: a **2px solid outline with ≥3:1 contrast** (`#3C157B` on light surfaces, `#D3BBFF` on purple bands), with the DESIGN.md 3px aura as a decorative addition | M | DESIGN.md, review |
| FR-10 | Legal pages: Privacy Policy, Terms of Use (content `PLACEHOLDER — needs client input`) | M | analysis §7 |
| FR-11 | Branded 404, locale-aware via `not-found.tsx` (including a root fallback for non-locale paths and unknown-locale segments) with paths back to Home/Programs/Contact; unknown program/news/story slugs render the same branded 404 | M | review |

## 2. Home

| ID | Requirement | Pri | Source |
|----|-------------|-----|--------|
| FR-12 | Hero: editorial headline ("Empowering Women, Building a Stronger Afghanistan"), supporting paragraph, primary CTA (Learn More / Get Involved) + secondary CTA (Donate), hero imagery per mockups | M | p.15, p.24 |
| FR-13 | Mission / Vision / Values cards (three-up, icon + title + copy) | M | p.24 |
| FR-14 | Impact metric band: full-width royal-purple band, 4–6 stat counters with icons and uppercase mint descriptors (e.g., 15,000+ women & girls empowered, 30+ provinces) | M | p.15, p.24 |
| FR-15 | Programs preview: 3–6 program cards linking to program pages | M | p.16 |
| FR-16 | Recent News & Events teaser: 3 latest cards + "See More News" link | M | p.17 |
| FR-17 | Success story teaser (at least one featured story) | S | p.8 |
| FR-18 | Partner logo strip (pending permission, analysis R4) | S | p.10 |
| FR-19 | Final CTA band ("Join Us & Lead Change in Afghanistan" / Get Involved) | S | p.16 |
| FR-20 | Stat counters animate count-up on first scroll into view; disabled under `prefers-reduced-motion` | S | DESIGN.md |

## 3. About

| ID | Requirement | Pri | Source |
|----|-------------|-----|--------|
| FR-21 | "Who We Are" section: mission narrative + photo + "Our History" CTA | M | p.22 |
| FR-22 | "Our Journey" horizontal timeline (2016 founding → 2016 training programs → 2020 civic engagement → 2023 12,000+ women reached), scrollable on mobile | M | p.22 |
| FR-23 | Values band: Solidarity, Empowerment, Leadership, Integrity, Inclusivity, Accountability | M | p.22 |
| FR-24 | Team/leadership section (`PLACEHOLDER — needs client input`; must respect safety policy) | C | — |

## 4. Programs

| ID | Requirement | Pri | Source |
|----|-------------|-----|--------|
| FR-25 | Programs index: responsive card grid (image, title, summary, Learn More) for all published programs | M | p.26, p.16 |
| FR-26 | Launch program set (from mockups): Women's Leadership; Training & Capacity Building; Advocacy & Policy; Economic Empowerment; Community Development; Research & Publications. Secondary set mentioned (GBV, Education & Skills, Health & Wellbeing, Human Rights Advocacy, Humanitarian Response) maps to program *themes* — final taxonomy `PLACEHOLDER — needs client input` | M | p.16, p.26 |
| FR-27 | Program detail: title, breadcrumb, hero image, Overview, Objectives list, Our Activities list, Photo Gallery strip | M | p.25 |
| FR-28 | Program detail sidebar "Impact So Far": 3 stat callouts (e.g., 2,500+ women trained · 75+ workshops · 34 provinces) | M | p.25 |
| FR-29 | CTA band on programs pages ("Be a Leader. Inspire Change." → Join Us Today) | S | p.26 |

## 5. News & Events

| ID | Requirement | Pri | Source |
|----|-------------|-----|--------|
| FR-30 | News & Events index: card grid (image, date, category badge, title, Read More) | M | p.23 |
| FR-31 | Filter tabs: All / News / Events / Press Releases | M | p.23 |
| FR-32 | Search box filtering by title/excerpt across the **full collection** for the active locale (build-time index), not just the currently loaded page; combines with the type filter and pagination via URL state | S | p.23, review |
| FR-33 | Numbered pagination for the index; applying a filter or search resets to page 1; state is carried in the URL (`?type=…&q=…&page=…`) so results are shareable; filtered views canonicalize to the base index (NFR-4) | M | p.23, review |
| FR-34 | News detail: title, date, author, category, hero image, rich-text body, share links, "Related News" sidebar (3 items) | M | p.19 |
| FR-35 | Event items display date/location and (optionally) an add-to-calendar link | S | p.23 |

## 6. Success Stories

| ID | Requirement | Pri | Source |
|----|-------------|-----|--------|
| FR-36 | Stories index: horizontal photo cards with name-linked headline, 2-line excerpt, Read More (e.g., "From Student to Community Leader", "Building a Business, Building a Future", "Advocating for Women's Rights") | M | p.8 |
| FR-37 | Story detail page: long-form narrative + pull quote + link back to related program | S | p.8 |
| FR-38 | Anonymized-story variant support (pseudonym + no identifiable photo) per safety policy | M | analysis §4/§7 |

## 7. Resources

| ID | Requirement | Pri | Source |
|----|-------------|-----|--------|
| FR-39 | Resources index: filter tabs All / Reports / Publications / Research / Policy Documents | M | p.13 |
| FR-40 | Document cards: thumbnail, title, format badge (PDF) + file size, Download button | M | p.13 |
| FR-41 | Files served from the site with correct MIME types; downloads tracked only if privacy-friendly analytics enabled | S | p.13 |

## 8. Gallery

| ID | Requirement | Pri | Source |
|----|-------------|-----|--------|
| FR-42 | Gallery index: filter tabs All / Photos / Videos / Events / Training / Community / Campaigns | M | p.14 |
| FR-43 | Responsive image grid (3-col desktop → 2 tablet → 1–2 mobile) with lazy loading | M | p.14 |
| FR-44 | Load More pagination | M | p.14 |
| FR-45 | Lightbox view for photos with caption + prev/next; keyboard and screen-reader accessible | S | p.14 |

## 9. Partners & Donors

| ID | Requirement | Pri | Source |
|----|-------------|-----|--------|
| FR-46 | Partners page: intro, "Our Key Partners" logo grid, photo, "Become a Partner" CTA → partnership contact path | M | p.10 |
| FR-47 | Partner logo usage only with written permission (analysis R4) | M | analysis §7 |

## 10. Donate / Support Us

| ID | Requirement | Pri | Source |
|----|-------------|-----|--------|
| FR-48 | Support page with three tabs: **Donate / Volunteer / Membership** | M | p.11 |
| FR-49 | Donate tab: suggested amounts ($25/$50/$100/$250/Custom) presented as **impact indications** ("what your gift funds" — tied to per-cohort budgets in [10 §6](10-employment-livelihood-initiatives.md#6-resource-plan-indicative-per-cohort-of-25)); name + email **optional**, used only for pledge follow-up. No frequency toggle in v1 (recurring requires online payments — phase 2) | M | p.11, review |
| FR-50 | **No online payments in v1 (PayPal withdrawn by client decision):** giving is informational — "Ways to give" cards (bank transfer via the fiscal sponsor/partner, in-kind & services, corporate partnership) with details managed in admin Site settings; a **pledge form** (amount intent + contact) feeds the form pipeline for personal follow-up; sponsor legal name/tax status and trust links (annual report, financials) displayed | M | decision #3 (revised), O14 |
| FR-51 | Volunteer tab: interest form (name, email, skills, availability) delivered like the contact form | M | p.11 |
| FR-52 | Membership tab: membership info + inquiry form | S | p.11 |
| FR-53 | Support cards: Become a Volunteer · Corporate Partnership · Spread the Word | S | p.11 |
| FR-54 | No payment card data ever touches ANWN servers | M | analysis §7 |

## 11. Contact

| ID | Requirement | Pri | Source |
|----|-------------|-----|--------|
| FR-55 | Contact page: "Get in Touch" info column (phone, email, **city only — no street address, map pin, or staff names** pending the threat assessment O13), contact form (Name, Email, Subject, Message, Send Message). **No third-party map embed** (privacy + performance, NFR-6/NFR-1); at most a static map image + "Open in Maps" outbound link if the client confirms address publication | M | p.12, O13 |
| FR-56 | Form validation (required fields, email format) with accessible inline errors in the active language | M | p.12 |
| FR-57 | Submissions delivered server-side to the configured inbox + success confirmation state; spam protection using a mechanism that survives serverless (honeypot + Upstash Redis / Vercel Firewall rate limiting — never in-memory counters) | M | p.12 |
| FR-58 | **Quick-exit control:** a persistent "Exit site" affordance that immediately redirects to a neutral website and replaces the current history entry, so the browser Back button does not return to ANWN | M | safety review |
| FR-59 | Localized **safe-browsing guidance** (private browsing, cover-story tips) rendered on Support, Contact, and Story pages | M | safety review |
| FR-60 | **No help-seeking intake over unencrypted email in v1:** safety-adjacent CTAs route to referral information (partner hotlines, monitored encrypted channels — pathway decision O16) rather than the contact form; the contact form is for general inquiries only | M | safety review |
| FR-61 | Localized **empty states** for every list page (zero search results, empty filter category, all items in fallback locale) with next actions; at most **one** translation-fallback notice per list page, not per card | M | review |
| FR-62 | Count-up stat animations render **localized digits** (Arabic-Indic numerals in fa-AF/ps, per O10) and are skipped under `prefers-reduced-motion` | S | FR-20, O10 |

## 12. Non-functional requirements

| ID | Requirement | Pri |
|----|-------------|-----|
| NFR-1 | **Performance:** LCP ≤ 2.5 s and CLS < 0.1 on Slow-4G mid-range Android; ≤ ~150 KB gzip JS on content pages; images via `next/image` (AVIF/WebP, lazy, sized) | M |
| NFR-2 | **Accessibility:** WCAG 2.2 — AA as hard floor; AAA contrast (≥ 7:1 body text) per DESIGN.md wherever the palette allows; full keyboard operation; visible focus; semantic landmarks; alt text mandatory | M |
| NFR-3 | **i18n & RTL:** three locales (`en`, `fa-AF` Dari, `ps` Pashto); `<html lang dir>` correct per locale; logical CSS properties everywhere; Dari/Pashto typography per DESIGN.md (Nastaliq headings for Dari, Naskh for Pashto, 1.6 line-height; Noto Sans Arabic body); localized date/number formats; **bidi isolation** for mixed-direction content — phones, emails, URLs, amounts, and untransliterated Latin tokens inside RTL text are wrapped (`dir="ltr"` / `unicode-bidi: isolate`) and verified in the Phase-4 RTL QA pass | M |
| NFR-4 | **SEO:** per-page titles/descriptions per locale; canonical + `hreflang` alternates for all three locales; `sitemap.xml`; `robots.txt`; JSON-LD (`Organization`, `NewsArticle`, `BreadcrumbList`) | M |
| NFR-5 | **Security:** security headers (CSP with nonce/`strict-dynamic`, HSTS, X-Content-Type-Options, Referrer-Policy); form anti-spam via honeypot + serverless-safe rate limiting (NFR-5 mechanism per FR-57); dependency audit in CI (`npm audit` / Dependabot) | M |
| NFR-6 | **Privacy:** no cookies/tracking by default; the only cookie is the functional locale-preference cookie (disclosed); if analytics enabled, privacy-friendly (no PII, no cross-site tracking) and disclosed; form submissions retained **max 12 months** then deleted; data-processor agreements (Vercel, email provider) on file; field minimization on all forms | M |
| NFR-7 | **Browser support:** last two versions of Chrome, Edge, Firefox, Safari (desktop + iOS/Android); graceful degradation for older browsers | M |
| NFR-8 | **Availability & data:** static/ISR rendering keeps the site serving even if the email integration fails (form errors degrade gracefully with a mailto fallback); weekly automated backups of the repo (GitHub) | S |
| NFR-9 | **Maintainability:** adding a news post or program = one content file + PR; content schema validated at build; docs kept up to date | M |
| NFR-10 | **Design fidelity:** implementation follows `DESIGN.md` tokens (colors, type, spacing, radii, elevation) — see [05-design-system.md](05-design-system.md) | M |

## 13. Admin backend (CMS)

Full analysis, roles, and workflow in [11-admin-backend.md](11-admin-backend.md).

| ID | Requirement | Pri | Source |
|----|-------------|-----|--------|
| FR-63 | Authenticated admin dashboard at `/admin` (noindex, excluded from sitemaps/CDN caching), invite-only accounts, role-based access: **Administrator / Editor / Translator** (locale-restricted) / Reviewer | M | 11 §4 |
| FR-64 | CRUD over all content collections: news/events/press releases, programs, stories, resources (PDF upload), gallery items, partners, homepage sections, site settings (contact, socials, ways-to-give, legal page bodies), manual nav links, redirects — per the matrix in [11 §3](11-admin-backend.md#3-what-needs-admin-control--the-crud-matrix) | M | 11 §3 |
| FR-65 | Media library with an enforced upload pipeline: automatic EXIF stripping, AVIF/WebP renditions, size caps, **required alt-text**, focal point, in-use delete protection | M | 11 §3, 04 §4 |
| FR-66 | Native trilingual field editing (en / fa-AF / ps) with per-document language-completeness indicators | M | 11 §5 |
| FR-67 | Draft → In review → Published workflow with scheduled (future-dated) publishing and **immediate unpublish** (supports the 24-hour takedown SLA) | M | 11 §5 |
| FR-68 | **Server-enforced consent gates:** stories and gallery items cannot transition to Published with `consentOnFile ≠ true`; two-person rule for stories (publisher ≠ creator unless Administrator) | M | 11 §5, 04 §4 |
| FR-69 | Version history with per-document rollback, doubling as the audit trail (who changed what, when) | M | 11 §4 |
| FR-70 | **TOTP 2FA required** for all admin roles; login rate limiting; HTTP-only session cookies with device revoke | M | 11 §6 |
| FR-71 | Automated backups: database point-in-time recovery + weekly JSON content export; a restore is rehearsed before launch | M | 11 §6 |
| FR-72 | Optional encrypted persistence of form submissions with 12-month auto-deletion; CSV export by Administrators only | S | NFR-6 |

## 14. Acceptance criteria (site-level definition of done)

1. All M-priority FRs pass manual QA in all three locales (LTR **and** RTL spot-checks per page).
2. Lighthouse (mobile, throttled): Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95 on Home, a program page, a news page.
3. Keyboard-only walkthrough of nav, donate flow, contact form, gallery lightbox succeeds.
4. `axe` scan: zero serious/critical issues; contrast report for AAA targets attached.
5. hreflang + sitemap verified with a validator; JSON-LD validates in Rich Results test.
6. Contact form delivers to the configured inbox from a production deploy; spam protection verified.
7. Admin dashboard QA: role restrictions, consent gates, 2FA enrollment, and a backup-restore rehearsal all verified (FR-63–71).

## 15. Implementation coverage — current prototype (2026-09-28)

> **Scope of this section:** honest status of the working prototype in this repo today
> (as-built architecture: [07 §0](07-architecture.md#0-as-built-architecture--current-prototype-this-repo-2026-09-28)).
> The frontend is **frozen** — this table routes future work, it does not request prototype changes.
> Legend: ✅ covered · 🟡 partial / simulated · ❌ gap (v1 work) · 🔜 planned track.
> Statuses marked *visual* were verified by code inspection, not full QA.

### Site-wide & navigation (FR-1–11)

| IDs | Status | Note |
|-----|--------|------|
| FR-1 | 🟡 | Utility bar + EN/دری/پښتو switcher ✅; social icons unverified |
| FR-2 | ❌ | Switcher flips the dictionary in place; no locale URLs, no path preservation |
| FR-3 | ✅* | Home · About ▾ · Programs ▾ · News ▾ · Resources · Gallery · Partners · Contact + Donate CTA + mobile drawer |
| FR-4 | 🟡 | Dropdowns on About / Programs / News only; Resources has none |
| FR-5 | ✅* | Sticky frosted header + hamburger drawer |
| FR-6 | ✅ | Active nav highlighted |
| FR-7 | ❌ | Only a decorative breadcrumb-style header in Programs; no real breadcrumbs |
| FR-8 | ✅* | Full footer: brand, Initiatives/Organization columns, dispatch signup, legal band |
| FR-9 | ❌ | No verified focus-visible system |
| FR-10 | ❌ | No privacy/terms pages (O8 still open) |
| FR-11 | ❌ | Single route — no 404 handling |

### Home (FR-12–20)

| IDs | Status | Note |
|-----|--------|------|
| FR-12–16, FR-19 | ✅* | Hero, mission/vision/values, metric band, program preview, news teaser, CTA band all present |
| FR-17, FR-18 | 🟡 | Story teaser + partner strip present *visually*; permission-gating (O4) still open |
| FR-20 | ❌ | Stats are static text — no count-up (also FR-62: no localized digits) |

### About / Programs (FR-21–29)

| IDs | Status | Note |
|-----|--------|------|
| FR-21–23 | 🟡* | Who-We-Are, journey timeline, values band present; content ≈ static sample data (needs client sign-off) |
| FR-24 | 🟡 | `LEADERSHIP_TEAM` + leader-detail modal exist; publication still gated by O13 threat assessment |
| FR-25–29 | 🟡* | Program grid + detail modal (overview/objectives/activities/gallery) present; FR-28 impact sidebar + FR-29 CTA band to be verified item-by-item in v1 QA |

### News / Stories / Resources / Gallery / Partners (FR-30–47)

| IDs | Status | Note |
|-----|--------|------|
| FR-30, FR-31 | ✅* | News index + All/News/Events/Press filter pills + in-page search |
| FR-32 | 🟡 | Search is client-side over loaded items (global Cmd+K modal + in-page box); no build-time full-collection index, no URL state |
| FR-33 | ❌ | No pagination, no URL state (nothing shareable — follows from single-route arch) |
| FR-34, FR-35 | 🟡 | No dedicated news-detail route; rich body/related/calendar are v1 work |
| FR-36, FR-37 | 🟡* | Stories index + StoryReader modal (long-form + related program link) |
| FR-38 | ❌ | No anonymized-story variant handling (safety policy [04 §4] still to enforce) |
| FR-39, FR-40 | 🟡* | Resource filters + document cards with format/size + Download button; **downloads are simulated toasts** — no real files (O6) |
| FR-41 | ❌ | No file serving, no MIME/download tracking |
| FR-42, FR-43 | ✅* | Gallery category filters + responsive lazy grid |
| FR-44 | ❌ | No Load-More pagination |
| FR-45 | ✅* | Lightbox with caption + prev/next + keyboard nav |
| FR-46 | ✅* | Partners intro + logo grid + Become-a-Partner CTA |
| FR-47 | — | Process requirement; gated by O4 written permissions |

### Donate / Support (FR-48–54)

| IDs | Status | Note |
|-----|--------|------|
| FR-48 | 🟡 | Donate view + volunteer + partner modals exist; exact three-tab structure to be confirmed in v1 QA |
| FR-49, FR-50, FR-54 | ✅ | **Already compliant:** impact-framed amounts, no frequency toggle, informational ways-to-give + pledge form with certificate modal, no payments, no card data anywhere |
| FR-51–53 | 🟡* | Volunteer/partner inquiry paths exist as client-side modals; delivery is v1 work (FR-57 pipeline) |

### Contact & safety (FR-55–62)

| IDs | Status | Note |
|-----|--------|------|
| FR-55 | 🟡 | Info column + form UI present; city-only default respected (no map embed ✅); O13 still open |
| FR-56 | 🟡 | Client-side fields; accessible localized inline errors unverified |
| FR-57 | ❌ | **Submit is simulated** (toast + receipt code); no server delivery, no honeypot/rate-limit, no inbox (O12) |
| FR-58 | ❌ | No quick-exit control — **launch blocker, safety review** |
| FR-59 | ❌ | No safe-browsing guidance on Support/Contact/Stories — **launch blocker, safety review** |
| FR-60 | 🟡 | Form is general-inquiry shaped; safety-adjacent routing needs the O16 pathway decision |
| FR-61, FR-62 | ❌ | No localized empty states; no localized-digit count-ups |

### Non-functional (NFR-1–10)

| ID | Status | Note |
|----|--------|------|
| NFR-1 | ❌ | No budgets measured; remote placeholder images; `next/image` pipeline is v1 work |
| NFR-2 | ❌ | No axe/keyboard/contrast audit run |
| NFR-3 | 🟡 | 3 locales + RTL ✅; `document.documentElement.lang`/`dir` synced on switch ✅; fonts self-hosted from `public/fonts` via `@font-face` + `next/font/local` for the icon face — no Google request at build or runtime ✅; **gaps:** codes are `en/fa/ps` (spec: `fa-AF`), no Nastaliq, bidi isolation unverified |
| NFR-4 | ❌ | Single title/meta for the whole app; a `robots` meta + favicon/metadataBase exist, but no hreflang, `robots.txt`, sitemap or JSON-LD |
| NFR-5 | 🟡 | Baseline security headers now emitted by `next.config.ts` (`nosniff`, referrer policy, permissions policy; production-only `X-Frame-Options`, COOP and HSTS) ✅; **gaps:** no CSP yet, no audit in CI |
| NFR-6 | 🟡 | No cookies/tracking ✅; fonts self-hosted (no Google-Fonts round-trip) ✅; **watch:** `picsum`/`lh3` placeholder imagery is still a third-party request — self-host media at migration (O5) |
| NFR-7, NFR-8 | 🟡 | Evergreen-browser React app; no graceful-degradation or backup policy stated |
| NFR-9 | 🟡 | Content = one typed TS file (easy to edit, type-checked) but no zod schema validation at build |
| NFR-10 | 🟡* | Tailwind v4 `@theme` token layer present; full DESIGN.md fidelity pass is v1 work ([05](05-design-system.md)) |

### Admin backend (FR-63–72)

🔜 **Planned, not started.** The prototype's mock `AdminView` was removed 2026-09-28 (user
decision — mock CMS deleted: route, nav, footer, translation keys). All FR-63–72 route to the
Payload build in [11-admin-backend.md](11-admin-backend.md), Phase 2A.

### What this means for v1 sequencing

Biggest structural gaps (need the target arch, not prototype tweaks): locale routing + URLs
(FR-2/33, NFR-4), server delivery pipeline (FR-57), real files/media (FR-40/41, O5/O6),
and the Payload backend (FR-63–72). Biggest *content/process* gaps: safety blockers
(FR-58/59, O13/O15/O16), translations source (O9), and the O1–O17 open-item list — unchanged.
