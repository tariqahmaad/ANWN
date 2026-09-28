# 04 — Content Strategy

**ANWN Website · Content model, trilingual policy, launch checklist**
Decision #2 applies: content lives in the repository as structured files (no CMS in v1).

---

## 1. Content types

Every type below is a **Payload collection** managed through the admin dashboard
([11-admin-backend.md](11-admin-backend.md)), implementing these field models; the launch set enters via
a one-time seed script from the brand kit (`samples/Binder1.pdf`). Items marked
`PLACEHOLDER — needs client input` are listed in [08-roadmap.md](08-roadmap.md).

### 1.1 `program`
Fields: `slug`, `title*`, `summary*`, `coverImage`, `icon` (from brand icon set), `overview*` (body), `objectives[]*`, `activities[]`, `impact[]{value,label,source?,asOf?}`, `gallery[]`, `order`
- Launch set (mockups p.16/p.26): `womens-leadership`, `training-capacity-building`, `advocacy-policy`, `economic-empowerment`, `community-development`, `research-publications`.
- Sample impact sidebar (p.25): 2,500+ women trained · 75+ leadership workshops · 34 provinces.

### 1.2 `news` (news / event / press-release share one type)
Fields: `slug`, `title*`, `category*` (`news` | `event` | `press-release`), `publishedAt*`, `author`, `coverImage`, `excerpt*`, `body*`, `location?`, `eventStart?` (events), `related[]` (auto if empty)
- Launch set (p.23): "Leadership Program Empowers Young Women in Kabul", "Training on Financial Literacy for Women Entrepreneurs", "ANWN Calls for Greater Investment in Education", "Community Dialogue on Women's Rights in Herat", "ANWN Annual Report 2024 Now Available" (`PLACEHOLDER — dates/authors need client input`).

### 1.3 `story` (success stories)
Fields: `slug`, `title*`, `personName*` (may be a pseudonym), `province*`, `photo?`, `excerpt*`, `body*`, `program` (related), `consentOnFile*` (must be `true` to publish — admin-enforced gate, see §4)
- Launch set (p.8): Fatima/Bamyan — leadership training → community advocate; Zarifa/Herat — tailoring business via economic empowerment; Shukria/Faryab — women's rights advocacy.

### 1.4 `resource`
Fields: `slug`, `title*`, `category*` (`report` | `publication` | `research` | `policy`), `file*` (PDF), `coverImage`, `publishedAt`, `description`
- Launch set (p.13): Annual Report 2023; Women's Rights in Afghanistan; Policy Brief on Gender Equality; Training Module: Leadership; Economic Empowerment Report; Research Report: Women & Work. `PLACEHOLDER — actual PDFs need client input`.

### 1.5 `galleryItem`
Fields: `id`, `type*` (`photo` | `video`), `category*` (`event` | `training` | `community` | `campaign`), `image*` (or video poster + embed URL), `caption`, `takenAt`, `consentOnFile*` (must be `true` to publish — same admin-enforced gate as stories)
- Seeded from brand-kit photography style (p.6 §21: authentic, respectful, empowering, natural light, inclusive).

### 1.6 `partner`
Fields: `name*`, `logo?`, `url?`, `tier` (`key` | `supporter`), `order`
- Mockup set (p.10): UN Women, USAID, Sida, CARE, UNDP, The World Bank — **publish only with written permission** (analysis R4).

### 1.7 Global/site content (single files, per locale)
- `site.json`: name, tagline, mission, vision, values, contact (phone, email, **city only** — street address/map published only after the threat assessment O13), socials, donate URL, stats for the metric band (FR-14) — **each stat carries `source` + `asOf`** for the evidence-discipline rule (§3). Mockup stats conflict (15,000+ / 11,500+ women; 30+ vs 34 provinces) → `PLACEHOLDER — reconcile with client`.
- `about.json`: journey timeline entries (2016 founding → 2023 12,000+ women), leadership/team.
- UI strings: `messages/{locale}.json` for all interface copy (nav, forms, buttons, a11y labels).

## 2. Trilingual content policy

**Structure (field model):** every localized field is keyed per locale — implemented natively via Payload field localization (see [11 §2](11-admin-backend.md#2-platform-decision-adr-011-supersedes-adr-004)):

```yaml
title:
  en: "Women's Leadership"
  fa-AF: "رهبری زنان"
  ps: "د ښځو مشري"
```

- **English is the source of truth.** Dari/Pashto translations are added per field; the build fails on *missing* English, *warns* on missing fa-AF/ps.
- **Fallback behavior:** a missing translation renders the English value beneath a small dismissible notice ("This section is not yet available in your language") — navigation, forms, and legal links are always fully translated. At most one notice per list page (FR-61). **Safety consideration:** on safety-adjacent pages an English fallback could itself be a signal for in-country users — the client confirms acceptable treatment per page (O17).
- **Slugs** are localized; the English slug is the canonical lookup key (see [03-information-architecture.md §1](03-information-architecture.md#1-locale-strategy--url-scheme)).
- **Translation workflow:** EN drafted → professional translator produces Dari + Pashto → ANWN leadership reviews → committed per-locale. One PR per content batch keeps review tractable.
- **Dates/numbers:** rendered with `Intl` per locale (Gregorian for EN; Dari/Pashto use Gregorian with localized month names and Eastern Arabic-Indic numerals where natural — confirm preference with client, `PLACEHOLDER`).

## 3. Voice & editorial guidelines

- **Tone (from DESIGN.md §Brand):** dignified, empowering, human-centered, hopeful. Institutional authority without coldness; women are **agents, not victims** — lead with agency ("leads", "builds", "advocates"), never pity framing.
- **Headlines:** sentence case, active verbs, concrete outcomes (mockup style: "Leadership Program Empowers Young Women in Kabul").
- **Evidence discipline:** every statistic on the site must have a source and year in the content file (`source` field, displayed in fine print); no unverifiable numbers.
- **Language mixing:** English body text may contain proper nouns in Dari/Pashto script with transliteration in parentheses.
- **Length targets:** program summaries ≤ 40 words; news excerpts ≤ 160 characters; story bodies 500–900 words.

## 4. Media & safety policy

1. **Consent:** any identifiable person requires documented, informed consent (`consentOnFile: true` is a build-enforced field on stories **and gallery items**). Consent forms stored offline by ANWN. **Withdrawal of consent triggers takedown (`git revert` + cache purge) within 24 hours.** Every story passes a **two-person combination review** — pseudonym + province + program must not jointly re-identify someone in tight community networks.
2. **Anonymization by default:** pseudonyms, no face photos, province-level location only, unless consent explicitly covers full identification. Published stories are monitored for re-identification or harassment of subjects (response runbook, O15).
3. **Dignity rule (p.6 §21 photography style):** authentic, respectful, empowering, natural light — no exploitative framing of suffering.
4. **Alt text** mandatory for every image; descriptive but never naming an unconsented individual.
5. **Image hygiene:** strip EXIF (GPS) on upload; serve via `next/image` (which re-encodes).
6. **Rights:** only ANWN-owned or licensed imagery; brand-kit assets (logos, patterns, mockup photos) are usable; AI-generated mockup photos must be replaced with real consented photography before representing real programs (`PLACEHOLDER — client to supply`).

## 5. Launch content checklist

| Content | Qty at launch | Owner | Status |
|---|---|---|---|
| UI strings (nav/forms/footer) ×3 locales | full set | dev + translator | EN from mockups; fa/ps `PLACEHOLDER` |
| Site global (mission, contact, stats) | 1 | ANWN | draft from mockups; stats need reconciliation |
| Programs | 6 ×3 locales | ANWN + translator | EN drafts from mockups p.16/25/26 |
| News posts | ≥ 6 | ANWN | mockup titles; bodies `PLACEHOLDER` |
| Success stories | 3 | ANWN | mockups p.8; consent confirmation required |
| Resources (PDFs) | ≥ 6 | ANWN | titles from p.13; files `PLACEHOLDER` |
| Gallery items | 12–18 | ANWN | consent + EXIF policy applies |
| Partners + logo permissions | 6 | ANWN | permission letters pending (R4) |
| Legal pages (privacy, terms) | 2 ×3 locales | ANWN/board | `PLACEHOLDER — needs client input` |
| Images: hero, about, program covers | ~15 | ANWN | mockup photos are AI-generated placeholders |

## 6. Content lifecycle (post-launch)

- News/gallery: at least monthly; program pages: quarterly review; stats band: annual (with the annual report); legal: on policy change.
- Content changes are made in the admin dashboard (draft → review → publish; roles per [11 §4](11-admin-backend.md#4-roles--permissions)) and go live within seconds via on-demand revalidation ([07 §2](07-architecture.md#2-rendering--routing)); code changes still ship via pull request with preview deploys. Consent withdrawal = unpublish in the dashboard (24-hour SLA).
