# 05 — Design System Implementation Spec

**"Dignity & Renewal" → Tailwind CSS v4 implementation**
Source of truth: `DESIGN.md` (repo root) + brand kit `samples/Binder1.pdf`. This document reconciles the
frontmatter tokens, the narrative hexes, and the brand-book palette into **one canonical token set**, then maps
every token and component to Tailwind v4 for implementation. No other hex value may appear in code.

---

## 1. Canonical color tokens

`DESIGN.md` carries two overlapping vocabularies (M3-style frontmatter tokens and narrative hexes like
`#0B8A8F` that don't appear in the frontmatter). Canonical mapping, with brand-book (p.5) as referee:

| Token (canonical) | Hex | Role | From |
|---|---|---|---|
| `--color-primary` | `#3C157B` | Royal purple — CTAs, active nav, grounding dark bands | brand p.5 / DESIGN.md narrative |
| `--color-primary-deep` | `#250058` | Darkest purple — display headings, dark anchors | DESIGN.md frontmatter `primary` |
| `--color-primary-container` | `#3c157b`→ merged with primary | — | (deduped) |
| `--color-violet` | `#7B4BD2` | Violet lavender — hovers, secondary indicators, motifs | brand p.5 |
| `--color-violet-glow` | `#8B5CF6` | Feather glow — gradients, icon vectors | frontmatter `feather-violet-glow` |
| `--color-teal` | `#0B8A8F` | Luminous teal — accent CTA, metric highlights, success | brand p.5 / narrative |
| `--color-teal-bright` | `#14B8A6` | Bright teal — gradients, progress | frontmatter `teal-accent` |
| `--color-teal-strong` | `#0A7D82` | Accent CTA fill — the only teal that carries white label text (4.92:1, AA); `#0B8A8F` is 4.16:1 and may **not** carry text | review (contrast fix) |
| `--color-mint` | `#79C9C7` | Soft mint — chips, stat descriptors on purple, focus aura | brand p.5 |
| `--color-background` | `#FDF8FF` | Page canvas (purple-tinted white) | frontmatter `background` |
| `--color-canvas-tinted` | `#F9F8FC` | Alt canvas (Level 0 ground) | frontmatter `canvas-tinted` |
| `--color-surface` | `#FFFFFF` | Cards/panels (`surface-crisp`) | frontmatter |
| `--color-surface-container` | `#F1EBFF` | Tonal fills | frontmatter |
| `--color-ink` | `#1E1B2E` | Body text (slate) | frontmatter `slate-text` |
| `--color-ink-secondary` | `#4A4551` | Secondary text (`on-surface-variant`) | frontmatter |
| `--color-muted-border` | `#E5E1F0` | Hairlines, card outlines, input frames | frontmatter |
| `--color-error` / `-container` / `on-error-container` | `#BA1A1A` / `#FFDAD6` / `#93000A` | Errors | frontmatter |
| `--color-inverse-surface` / `inverse-on-surface` | `#312E42` / `#F4EEFF` | Tooltips, code, inverse UI | frontmatter |

**Gradients (verbatim from DESIGN.md):**
- Feather Plume: `linear-gradient(135deg, #3C157B 0%, #7B4BD2 55%, #8B5CF6 100%)` — hero banners, high-profile cards.
- Branch of Hope: `linear-gradient(135deg, #0B8A8F 0%, #14B8A6 60%, #79C9C7 100%)` — metrics, progress meters, community highlights.

### Tailwind v4 `@theme` mapping

```css
/* app/globals.css */
@import "tailwindcss";

@theme {
  --color-primary: #3c157b;
  --color-primary-deep: #250058;
  --color-violet: #7b4bd2;
  --color-violet-glow: #8b5cf6;
  --color-teal: #0b8a8f;
  --color-teal-bright: #14b8a6;
  --color-teal-strong: #0a7d82;
  --color-mint: #79c9c7;
  --color-background: #fdf8ff;
  --color-canvas: #f9f8fc;
  --color-surface: #ffffff;
  --color-surface-container: #f1ebff;
  --color-ink: #1e1b2e;
  --color-ink-secondary: #4a4551;
  --color-muted-border: #e5e1f0;
  --color-error: #ba1a1a;
  --color-error-container: #ffdad6;

  --font-display: var(--font-playfair), Georgia, serif;      /* next/font */
  --font-sans: var(--font-montserrat), system-ui, sans-serif;
  --font-rtl-display: var(--font-nastaliq), var(--font-noto-arabic), serif;
  --font-rtl-body: var(--font-noto-arabic), system-ui, sans-serif;

  --radius-sm: 0.25rem;  /* 4px  */
  --radius-md: 0.5rem;   /* 8px  — inputs, primary buttons */
  --radius-lg: 0.75rem;  /* 12px — cards */
  --radius-xl: 1rem;     /* 16px — panels */
  --radius-2xl: 1.5rem;  /* 24px — feature banners, motif corners */
  --radius-full: 9999px; /* pills, badges */

  --shadow-level-1: 0 4px 20px -2px rgb(60 21 123 / 0.05);
  --shadow-level-2: 0 10px 28px -4px rgb(60 21 123 / 0.10);
  --shadow-level-3: 0 8px 30px rgb(30 27 46 / 0.06);
  --shadow-level-4: 0 24px 48px -8px rgb(60 21 123 / 0.25);

  /* DESIGN.md spacing scale */
  --spacing-xs: 0.375rem; --spacing-sm: 0.75rem; --spacing-md: 1.25rem;
  --spacing-lg: 2rem;     --spacing-xl: 3.5rem;
  --spacing-gutter: 1.5rem; --spacing-gutter-mobile: 1rem;
}
```

## 2. Typography

Fonts load via `next/font/google` (self-hosted, no layout shift): **Playfair Display** (display),
**Montserrat** (body/UI), **Noto Nastaliq Urdu** (Dari display), **Noto Naskh Arabic** (Pashto display —
Nastaliq is typographically atypical for Pashto media), **Noto Sans Arabic** (RTL body, covers Dari & Pashto).

| Style | Font | Size/Line | Usage |
|---|---|---|---|
| display-hero | Playfair 700 | 48/58, ls −0.01em | Home hero (32/40 mobile) |
| headline-lg | Playfair 700 | 36/44 (26/34 mobile) | Page titles |
| headline-md / -sm | Playfair 600 | 24/32 · 20/28 | Section / card titles |
| stat-counter | Montserrat 700 | 36/44, ls +0.02em | Metric band numbers |
| body-lg / -md / -sm | Montserrat 400 | 18/28 · 15/24 · 13/20 | Lead, body, fine print |
| label-md / -sm | Montserrat 600 | 14/20 ls .04em · 12/16 ls .06em | Buttons, chips, uppercase descriptors |

**RTL rules (NFR-3):** when `dir="rtl"`, display styles swap to `--font-rtl-display` and body to
`--font-rtl-body` with **line-height ×1.6** (unitless) across *all* display/headline/stat styles and
letter-spacing reset, per DESIGN.md §Typography. Implemented as:

```css
[dir="rtl"] { --font-display: var(--font-rtl-display); --font-sans: var(--font-rtl-body); }
/* DESIGN.md: 1.6 line-height for fluid diacritics — ALL display/headline/stat styles, not just the hero */
[dir="rtl"] :is(.text-display-hero, .text-headline-lg, .text-headline-md, .text-headline-sm, .text-stat-counter) {
  line-height: 1.6;          /* unitless */
  letter-spacing: 0;
  padding-block: 0.25em;     /* Nastaliq's tall line box (~2.0–2.6em) clips diacritics in overflow-hidden cards */
}
/* Latin tracking (0.04em/0.06em) breaks Arabic-script cursive joining; uppercase is a no-op in Arabic script */
[dir="rtl"] [class*="text-label"] { letter-spacing: 0; text-transform: none; }
```

**Fluid scale:** clamp() between the mobile and desktop values above (e.g., hero: `clamp(32px, 4vw+18px, 48px)`).

## 3. Layout, spacing, elevation

- Grid: 12-col fluid, max-width **1280px**, gutters 1.5rem (desktop) / 1rem (mobile); margins 3rem → 2rem (tablet) → 1.25rem (mobile). 8-col at 768–1023px; 4-col below 768px.
- Full-bleed bands (metric band, CTA, footer) extend edge-to-edge; inner content stays inside the grid (DESIGN.md §Layout).
- **Elevation levels** (tokens above): L0 canvas · L1 resting card `shadow-level-1` + `border-muted-border` · L2 hover lift −3px `shadow-level-2` + border `#7B4BD2` · L3 frosted header `bg-white/88 backdrop-blur-[12px] border-b border-violet/12 shadow-level-3` · L4 modal over `rgb(30 27 46 / 0.6)` scrim.

## 4. Component inventory

Every component is built once in `components/ui` with the states below. RTL mirrors automatically via
logical utilities (`ms-*, me-*, start-*, end-*`) — never `left/right` (NFR-3).

| Component | Spec (from DESIGN.md §Components + mockups) | States |
|---|---|---|
| **Button / primary** | `bg-primary text-white rounded-md px-6 h-11 label-md` | hover: 2-stop plume gradient `linear-gradient(135deg, #3C157B, #7B4BD2)` + `shadow-level-2` (the 3-stop plume is reserved for banners); focus: 2px solid `#3C157B` outline + decorative aura `rgb(60 21 123/.15)` |
| **Button / outlined** | transparent, `1.5px border-primary text-primary` | hover: 6% `#7B4BD2` wash |
| **Button / accent** | `bg-teal-strong text-white` (white ≥4.5:1; `#0B8A8F` may not carry text) | focus: 2px solid `#1E1B2E` outline + decorative aura `#79C9C7` @40% |
| **Chips / badges** | `rounded-full`, mint or lavender tint fill (15%/10%), 1px border, `label-sm` dark tone | news category, resource format (PDF · size), gallery filters |
| **Language switcher** | segmented pill; active segment `bg-primary text-white`, sliding thumb animation; labels: English · دری · پښتو | focus-visible, aria-pressed |
| **Impact metric band** | full-bleed `bg-primary` or plume gradient; 3–4 (up to 6) columns: line icon, `stat-counter` number (count-up), uppercase mint descriptor | mobile: 2-col grid |
| **Program/content card** | white, `border-muted-border rounded-lg shadow-level-1`; header zone with organic circular badge (quill/laurel motif in `#7B4BD2`); optional motif corners (opposing `rounded-2xl`) | hover: −3px, border `#7B4BD2`, `shadow-level-2` |
| **Stat callout (sidebar)** | icon + `stat-counter` value + `body-sm` label, mint divider | program "Impact So Far" |
| **Filigree divider** | hairline rule tapering to central feather/laurel knot SVG in `#7B4BD2` | section breaks |
| **Input / textarea / select** | `bg-white border-[1.5px] border-muted-border rounded-md`; label `label-md` above | focus: 2px solid `outline-primary` + ambient aura `rgb(60 21 123/.15)`; error: `border-error` + `on-error-container` panel; disabled |
| **Checkbox / toggle / radio** | selected fill `#3C157B`, white SVG check / pill thumb | focus ring as inputs |
| **Tabs** (news, resources, gallery, support) | pill tab list, active `bg-primary text-white`, inactive tonal; `role=tablist` + arrow-key nav | — |
| **Pagination** | numbered pills, current `bg-primary` | prev/next chevrons |
| **Breadcrumbs** | `body-sm`, `aria-label="Breadcrumb"`, `›` separator (mirrored in RTL) | — |
| **Header (L3)** | utility bar `bg-primary`; main bar frosted white/88 + blur 12px on scroll; mobile drawer slides from inline-start | drawer: focus trap, Esc close |
| **Footer** | `bg-primary` band; logo lockup white; link columns `body-sm`; tagline; socials | — |
| **Timeline (About)** | 4 milestone cards on a horizontal rule with circular icon nodes (p.22) | scroll-snap on mobile |
| **Lightbox (gallery)** | L4 scrim `rgb(30 27 46/.6)`, caption bar, prev/next, Esc; `dialog` semantics | — |
| **Notice (translation fallback)** | mint-tint chip-bar above content: "Not yet available in [language]" + dismiss | — |
| **Brand motifs** | SVG set from brand kit: feather, feather+branch submark, laurel sprig, knot divider, leaf pattern fills (purple/white/teal variants) — exported to `public/brand/` | decorative `aria-hidden` only |

**Iconography:** line icons via [lucide-react](https://lucide.dev) (stroke style matches the mockups' thin line icons), recolored to `--color-primary`/`--color-violet`/`--color-teal`. Brand feather/laurel glyphs are custom SVGs, never substituted.

**Motion:** 150–250 ms ease-out; count-up stats; language-switcher thumb slide; card lift. All gated by `prefers-reduced-motion: reduce` (FR-20).

## 5. Accessibility notes (NFR-2)

| Pair | Ratio (computed) | Verdict vs targets |
|---|---|---|
| `#1E1B2E` on `#FDF8FF` | ≈ 16.0:1 | ✅ AAA |
| `#4A4551` on `#FFFFFF` | ≈ 9.3:1 | ✅ AAA |
| `#FFFFFF` on `#3C157B` | ≈ 13.2:1 | ✅ AAA |
| `#79C9C7` on `#3C157B` (metric descriptors) | ≈ 6.9:1 | ✅ AA all text sizes; AAA-large ✅; AAA-normal ✗ by a hair — documented brand exception (mint descriptors are always large/uppercase) |
| `#0B8A8F` vs white (either direction) | ≈ 4.16:1 | ❌ **fails AA normal text** — accent buttons use `teal-strong #0A7D82` (4.92:1 ✅); `#0B8A8F` reserved for gradients, ≥24px text, non-text UI |
| `#7B4BD2` text on white | ≈ 5.6:1 | ✅ AA all sizes; AAA ✗ — avoid for small text |

- Hard rule: **no text below 4.5:1 anywhere**; mint/violet only as large text, icons, or on purple.
- Text over the **Branch-of-Hope gradient** only where the gradient is at its dark end (≤ its 55% stop) — white on `#79C9C7` is ≈1.9:1.
- Focus indicators: **2px solid outline, ≥3:1 contrast** (`#3C157B` on light surfaces, `#D3BBFF` on purple bands) plus the decorative aura — never suppressed.
- Target sizes ≥ 44×44 px for touch (mobile drawer, tabs, pagination).
- Dark band patterns (leaf texture) sit under text only at ≤ 8% opacity to preserve ratios.
- Screen-reader testing matrix: NVDA (Windows/EN) + VoiceOver (iOS/EN, RTL spot-checks).

## 6. Responsive breakpoints (per DESIGN.md §Layout)

| Breakpoint | Columns | Margins | Notes |
|---|---|---|---|
| `≥1280px` | 12 | 3rem | Max-width lock 1280px |
| `1024–1279px` | 12 | 3rem | Dropdowns → drawer at <1024px |
| `768–1023px` | 8 | 2rem, gutter 1.25rem | Cards 2-up; metric band 2×2 |
| `<768px` | 4 | 1.25rem | Stacks; bottom-sheet dialogs for filters/forms; drawer nav |

---

**Fidelity check:** any PR that introduces a color/size/shadow not in this document is rejected in review.
Tokens live in one file (`app/globals.css @theme`); components consume tokens only.
