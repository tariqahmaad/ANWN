# 12 — Core Strategic Directives (Implementation Record)

**Source of truth:** [`lib/strategy.ts`](../lib/strategy.ts)
**Sections:** [`components/sections/`](../components/sections/) — `HybridDeliverySection`, `OurGoalSection`, `SecurityPrivacySection`, `DonorValueSection`

---

## Directive 1 — Hybrid Training Delivery Architecture (34 Provinces)

Bifurcated mechanism; every province served by at least one route.

### Online Delivery — criteria
- **Who:** urban / peri-urban women & girls with an active computer or smartphone and internet access (intermittent OK).
- **Threshold:** ≥2G connectivity ≥3 days/week + personal or shared device + Level-2 digital-safety clearance.
- **What:** virtual skill-building, 4-Level Digital Literacy Ladder (L1–L4), professional workshops (CV, client comms, micro-BPO simulations), online tutoring collectives.
- **Channels:** Telegram cohorts + low-bandwidth voice notes, discrete Jitsi rooms, download-when-live bundles + offline USB / printed workbooks, encrypted homework + peer review.
- **Primary Track 2 models:** M1 · M4 · M5 · M7.
- **Safety:** pseudonyms, E2E channels, quick-exit habits; M5 tutoring runs discreet-only.

### In-Person Delivery — criteria
- **Who:** remote / low-connectivity / blackout-area participants lacking reliable internet or facing strict mobility limits.
- **Threshold:** <2G / blackout OR no personal device + village shura / women-guild endorsement of a safe venue.
- **What:** localized field workshops with community-level trainers; offline resources (printed curricula, costing/hygiene guides, design templates); home production cooperatives; handicraft apprenticeships + agro kits.
- **Channels:** rotating private homes, shura-endorsed hubs, printed workbooks + Kiwix/solar kits, discreet-logistics starter toolkits.
- **Primary Track 2 models:** M2 (collection) · M3 · M6 · M8.
- **Safety:** safest class — fully offline, community-protected, producers aggregated anonymously under ANWN brand.

### Routing matrix (applied at intake; offline is the safe default)
| Signal | → Online | → In-Person |
|---|---|---|
| ≥2G, 3+ days/week | Enroll directly | Optional workbook supplement |
| <2G / blackout | USB + audio-only catch-up when live | Default — full offline track |
| Has device | Full virtual classroom | Shared solar-kit station if available |
| No personal device | Not eligible until kit issued | Eligible — paper + toolkit track |
| Needs income <3 mo | M4 micro-work / M5 tutoring | M3 cooperative / M6 piece-rate |
| High surveillance | Discreet E2E-only + pseudonym | Preferred — rotating homes, verbal coordination |

### Coverage guarantee
- **34/34 provinces.** Online hubs: Kabul, Herat, Balkh, Nangarhar + diaspora virtual rooms. Offline footprint: 362 safe learning pods & cooperative cells across 5 geographic zones.
- **UI:** `HybridDeliverySection` — **full on Programs only**. Home carries no D1 section; it
  links to Programs. Full variant includes the routing matrix + coverage card.

---

## Directive 2 — Core Mission & "Our Goal" Architecture

Interactive `OurGoalSection` callout answering **"Why did we start this initiative?"** — socioeconomic advancement, capability enhancement, sustainable self-reliance.

- **EN hero:** "Her skill. Her income. Her future — in all 34 provinces." / "Empowering Women, Building a Stronger Afghanistan."
- **FA hero:** «مهارت او. درآمد او. آینده او — در هر ۳۴ ولایت کشور.» / «توانمندسازی زنان، ساختن افغانستانی قوی‌تر.»
- **PS hero:** «د هغې مهارت. د هغې عاید. د هغې راتلونکی — په ټولو ۳۴ ولایتونو کې.» / «د ښځو پیاوړتیا، د پیاوړي افغانستان جوړول.»
- Full EN/FA/PS narrative + 3-bullet executive pitch block live in `OUR_GOAL_COPY` (copy buttons for hero-banner and pitch-deck reuse).
- **UI placement:** full on Home (after stats ribbon), compact on About.

---

## Directive 3 — Trust & Digital Security Disclosure

Donor-facing `SecurityPrivacySection` + signed `security-privacy-overview` document (DocumentModal + Footer link).

Technical assurances articulated:
1. **TLS transport encryption + encrypted at rest** — TLS 1.2+ (HTTPS) in transit; AES-256 at rest on servers outside high-risk jurisdictions; EXIF/GPS stripped, images re-encoded.
2. **Role-based data access controls** — least-privilege, named case handlers only; dual-custody ledgers + multi-signature escrow; 501(c)(3) fiscal-sponsor escrow with OFAC screening.
3. **Sensitive-data handling standards** — minimization, pseudonyms by default, province-level location only, no biometrics/cookies, zero-profiling analytics, two-person pre-publication review, 24-hour takedown on consent withdrawal, cryptographic shredding on request, independent annual audit.
4. Donor assurances: beneficiary stores segregated from web/donor systems; no identifiable data to vendors/analytics; aggregated anonymized reporting with source + year.

---

## Directive 4 — Donor Value Alignment & Call-to-Action

`DonorValueSection` rendered from one source: **full on Donate**; `tiers` on Programs, About and
Partners. Home renders no D4 section (it links to Donate), so the tiers click-path is
Programs/About/Partners → Donate.

- **Impact metrics (audited, sourced):** 15,000+ reached · 4,800+ certificates (42% earning) · 890+ micro-grants ($380K+, 98% retention) · 89.2% direct capital · 14 UN-cited dossiers · 362 pods/cells.
- **Allocation (FY 2023–24):** 42% education ($482K) · 28% cooperatives & aid ($321K) · 18% legal advocacy ($206K) · 12% wellness & ops integrity ($137K).
- **Partnership tiers:** Solidarity Ally ($25–249) · Learning Pod Sponsor ($250–999) · Cooperative Builder ($1K–4.5K, featured) · Cohort Co-Sponsor ($4.5K–10K, featured) · Strategic Alliance ($10K+, institutional) — each with description, benefits, and direct CTA.
- **CTA band:** "Your capital becomes her capacity." → Pledge a Cohort / Become a Partner.

---

## Page map (where each directive surfaces)

| Page | D1 Hybrid | D2 Our Goal | D3 Security | D4 Donor Value |
|---|---|---|---|---|
| Home | — (CTA → Programs) | compact | — (footer/modal disclosure only) | — (CTA → Donate) |
| Programs | full (+ ReachExplorer, moved from Home) | — | — | tiers |
| About | — | compact | compact | tiers |
| Donate | — | — | full | full |
| Partners | — | — | compact | tiers |
| Global (Footer/Modal) | — | — | signed disclosure link | — |

> Homepage slim-down: Mission/Vision/Values removed (owned by About), news grid replaced by a latest-dispatch strip (archive on News & Events), quote carousel replaced by a static spotlight (full stories on Stories).
