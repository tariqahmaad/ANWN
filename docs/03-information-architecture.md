# 03 — Information Architecture

**ANWN Website · Sitemap, navigation model, URL scheme**
Derived from the 13 page mockups in `samples/Binder1.pdf` and the nav structure visible in them (p.6, p.10–26).

---

## 1. Locale strategy & URL scheme

All routes are prefixed with a locale segment; the site is generated in three locales:

| Locale | Code | Direction | Notes |
|--------|------|-----------|-------|
| English | `en` | LTR | Primary working language; source content |
| Dari | `fa-AF` | RTL | Afghan Persian (Dari); Noto Nastaliq headings |
| Pashto | `ps` | RTL | Noto Naskh/Arabic-script body per DESIGN.md |

- Root `/` **temporarily** redirects (307) to `/en` (default) unless a locale-preference cookie (set only on explicit switch) or `Accept-Language` indicates otherwise. The redirect must stay temporary — a cached permanent (308) redirect would pin one locale and defeat later negotiation. The locale cookie is functional, disclosed in the privacy policy (NFR-6).
- Locale switching preserves the current path: `/en/programs/women-in-leadership` ⇄ `/fa-AF/programs/…` ⇄ `/ps/…`.
- Slugs are **localized** (each content item carries per-locale slugs, see [04-content-strategy.md](04-content-strategy.md)); English slugs are the canonical key.

```
/                        → redirect to /en (307)
/admin                   → Payload admin dashboard (noindex; outside locale routing)
/{locale}                → Home
/{locale}/about          → About (Who We Are, Journey, Values)
/{locale}/programs       → Programs index
/{locale}/programs/[slug]→ Program detail
/{locale}/news           → News & Events index
/{locale}/news/[slug]    → News / Event / Press-release detail
/{locale}/stories        → Success Stories index
/{locale}/stories/[slug] → Story detail
/{locale}/resources      → Resources index
/{locale}/gallery        → Gallery index
/{locale}/partners       → Partners & Donors
/{locale}/support        → Donate / Volunteer / Membership
/{locale}/contact        → Contact
/{locale}/privacy        → Privacy policy
/{locale}/terms          → Terms of use
/sitemap.xml, /robots.txt, /rss.xml (en)  → generated
```

## 2. Sitemap tree (with nav membership)

```
ANWN
├── Home                                          (nav, logo, footer)
├── About Us ▾                                    (nav dropdown)
│   ├── Who We Are            → /about
│   ├── Our Journey           → /about#journey
│   └── Success Stories       → /stories
├── Programs ▾                                    (nav dropdown, auto from content)
│   ├── All Programs          → /programs
│   ├── Women's Leadership    → /programs/womens-leadership
│   ├── Training & Capacity Building
│   ├── Advocacy & Policy
│   ├── Economic Empowerment
│   ├── Community Development
│   └── Research & Publications
├── News & Events ▾                               (nav dropdown)
│   ├── All News & Events     → /news
│   ├── News                  → /news?type=news
│   ├── Events                → /news?type=event
│   └── Press Releases        → /news?type=press-release
├── Resources ▾                                   (nav dropdown)
│   ├── All Resources         → /resources
│   ├── Reports               → /resources?type=report
│   ├── Publications          → /resources?type=publication
│   ├── Research              → /resources?type=research
│   └── Policy Documents      → /resources?type=policy
├── Gallery                                       (nav)
├── Contact                                       (nav)
├── Donate Now                                    (nav CTA button → /support)
└── Footer utility: Partners (/partners) · Support (/support) · Privacy · Terms · socials
```

> Dropdown entries under Programs and Resources are **content-driven**: they render automatically
> from the content collections, so new programs/resources appear in the nav without code edits
> (supports NFR-9).

## 3. Global navigation model

Three layers, as in every mockup:

1. **Utility bar** (royal purple, full-bleed): left/inline — language switcher (segmented pill: English | دری | پښتو); right — social icons. (FR-1)
2. **Main bar** (frosted white, sticky): logo (secondary lockup) · nav items with dropdowns · **Donate Now** solid-purple button. Collapses to a drawer under 1024 px. (FR-3, FR-5)
3. **Footer** (royal purple band per p.1/p.7 language): logo + mission line · link columns (Explore, Programs, Resources, Contact) · social icons · tagline "Empowering Women, Building a Stronger Afghanistan". (FR-8)

**Breadcrumbs** on all inner pages: `Home / Section / Page` (FR-7), rendered as `BreadcrumbList` JSON-LD.

## 4. Page inventory (traceability)

| # | Page | Route | Mockup | Key blocks (see 02-requirements) |
|---|------|-------|--------|----------------------------------|
| 1 | Home | `/{locale}` | p.15, 17, 24 | Hero (FR-12) · Mission/Vision/Values (FR-13) · Metric band (FR-14) · Programs preview (FR-15) · News teaser (FR-16) · Story teaser (FR-17) · Partners strip (FR-18) · CTA band (FR-19) |
| 2 | About | `/{locale}/about` | p.22 | Who We Are (FR-21) · Journey timeline (FR-22) · Values band (FR-23) |
| 3 | Programs index | `/{locale}/programs` | p.26, 16 | Card grid (FR-25) · CTA band (FR-29) |
| 4 | Program detail | `/{locale}/programs/[slug]` | p.25 | Overview/Objectives/Activities (FR-27) · Impact sidebar (FR-28) · Gallery strip |
| 5 | News & Events index | `/{locale}/news` | p.23 | Tabs (FR-31) · search (FR-32) · cards (FR-30) · pagination (FR-33) |
| 6 | News detail | `/{locale}/news/[slug]` | p.19 | Article body (FR-34) · Related news |
| 7 | Success Stories | `/{locale}/stories` | p.8 | Story cards (FR-36) |
| 8 | Story detail | `/{locale}/stories/[slug]` | p.8 | Long-form + quote (FR-37) |
| 9 | Resources | `/{locale}/resources` | p.13 | Tabs (FR-39) · document cards (FR-40) |
| 10 | Gallery | `/{locale}/gallery` | p.14 | Tabs (FR-42) · grid (FR-43) · Load More (FR-44) |
| 11 | Partners | `/{locale}/partners` | p.10 | Logo grid (FR-46) · Become a Partner CTA |
| 12 | Support / Donate | `/{locale}/support` | p.11, 20 | Tabs (FR-48) · impact amount picker (FR-49) · ways-to-give + pledge form (FR-50, no PayPal) · support cards (FR-53) |
| 13 | Contact | `/{locale}/contact` | p.12 | Info column + form + map (FR-55) |
| 14 | Privacy / Terms | `/{locale}/privacy`, `/terms` | — | Legal text (FR-10, `PLACEHOLDER`) |
| 15 | 404 | `not-found.tsx` (per locale) + root fallback | — | Branded not-found (FR-11) |

## 5. Navigation rules

- Max 7 top-level items + Donate CTA (mockups hold this line — keep it).
- Dropdowns open on click/tap and on hover-intent on desktop; `aria-expanded` managed; Escape closes; focus trapped in mobile drawer while open.
- "Gallery" and "Contact" are direct links (no dropdown), per mockups p.14/p.12.
- The **Donate Now** button is reachable from every page without scrolling (utility of P1 donors) — it stays in the sticky header and repeats in the footer and in the final CTA band of content pages.
- Every inner page ends with a contextual next step ( donate / join / contact ) mirroring the mockups' CTA bands — no dead ends.
- **Volunteer and Membership journeys must not be mislabeled as "Donate":** the footer carries a **Get Involved** column (Volunteer · Membership · Partnerships · Contact) linking directly to the Support page's tabs, and Home's CTA band links all three support modes (FR-53).
