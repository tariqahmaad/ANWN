# 08 — Delivery Roadmap

**ANWN Website · Phases, launch checklist, open items**
Estimates are focused working days for one developer, excluding client review time. Phases overlap with
content production ([04-content-strategy.md §5](04-content-strategy.md#5-launch-content-checklist)).

> **Starting point (2026-09-28):** the repo holds a frozen working prototype (as-built:
> [07 §0](07-architecture.md#0-as-built-architecture--current-prototype-this-repo-2026-09-28);
> coverage: [02 §15](02-requirements.md#15-implementation-coverage--current-prototype-2026-09-28)).
> Phases below build **from** it — views, modals, `lib/data.ts` collections, and the
> `TRANSLATIONS` dictionary migrate per the §0 pointers. No blank rewrite; no prototype edits
> except the migration itself.

---

## Phase 0 — Analysis & documentation ✅ (this suite)

Analysis, requirements, IA, content model, design-system spec, stack ADRs, architecture, roadmap.
**Exit:** client approves the docs (or annotates deltas).

## Phase 1 — Scaffold & design foundation (~3–4 d)

- Next.js 16 + TS strict + Tailwind v4 + next-intl scaffold per [07-architecture.md §1](07-architecture.md#1-project-structure)
  (including `proxy.ts` locale routing and Turbopack-default builds)
- `@theme` token layer, fonts (EN + RTL), elevation/gradient utilities — [05-design-system.md](05-design-system.md)
- Global shell: utility bar, header + dropdowns + drawer, footer, language switcher, breadcrumbs
- `ui/` primitives: buttons, chips, cards, inputs, tabs, metric band, dividers, notice
- CI: typecheck, lint, build; Vercel preview deploys live
- **Exit:** global shell navigable in 3 locales (LTR + RTL) with placeholder pages.

## Phase 2 — Core pages, English (~5–6 d)

- Home (hero, mission/vision/values, metric band, programs preview, news teaser, CTA band)
- About (Who We Are, journey timeline, values band)
- Programs index + program detail (impact sidebar, objectives/activities, gallery strip)
- Contact (info column, working server action form, map)
- Content loaders + zod schemas + seed content from mockups
- **Exit:** EN core journey complete end-to-end on preview URL.

## Phase 2A — Admin backend (Payload CMS) (~5–7 d)

- Payload 3 embedded in the app: collections + trilingual field localization; Neon Postgres + Vercel Blob ([11 §2–3](11-admin-backend.md#2-platform-decision-adr-011-supersedes-adr-004))
- Roles & access control; draft → review → publish workflow; consent gates + two-person rule (FR-63/64/66–68)
- Media pipeline: EXIF stripping, renditions, alt-text enforcement (FR-65); redirects collection
- On-demand revalidation hooks; one-time seed of brand-kit content into collections
- TOTP 2FA, login rate limiting, backups + restore rehearsal (FR-69–71)
- **Exit:** staff publish a trilingual news post + gallery images end-to-end on preview; the consent gate demonstrably blocks an unconsented story.

## Phase 3 — Content pages, English (~4–5 d)

- News & Events (tabs, search, pagination, detail + related)
- Success Stories (index + detail, anonymized-variant support)
- Resources (filters, document cards, PDF serving)
- Gallery (filters, grid, load more, accessible lightbox)
- Partners & Donors (text-first partner list pending logo permissions)
- Support/Donate (tabs, amount picker, PayPal handoff, volunteer/membership forms)
- Legal pages (client-supplied text), 404
- **Exit:** all 12 page types complete in EN; all M-priority FRs demonstrably working.

## Phase 4 — Trilingual & RTL (~4–5 d)

- UI strings ×fa-AF/ps; localized slugs; hreflang/sitemap alternates
- Dari/Pashto typography (Nastaliq headings, 1.6 line-height) and full RTL mirroring pass
- Locale-aware dates/numbers; translation-fallback notice
- Content: Dari/Pashto for nav, global, core pages (program summaries minimum at launch)
- **Exit:** every page correct in all three locales; RTL QA checklist passed (R2 mitigation).

## Phase 5 — Hardening, SEO & launch (~4–5 d)

- A11y audit & fixes (axe + keyboard + screen reader matrix), contrast report (NFR-2)
- Lighthouse CI budgets (NFR-1); security headers + CSP (nonce/`strict-dynamic`) verification (NFR-5)
- JSON-LD, OG images, RSS; hreflang validation
- E2E suite (Playwright) green ×(desktop, mobile) ×(EN, fa-AF) incl. RTL screenshot snapshots
- Real content swap-in as client batches arrive; imagery consent verification
- **Operational security verified:** 2FA (hardware key / authenticator — never SMS) on registrar, DNS,
  GitHub, Vercel, email, and all social accounts; ≥2 admins per platform; offline recovery codes
- **Resilience:** incident-response runbook written + tabletop exercised (O15); automated content backups verified (R9)
- **Email:** SPF/DKIM/DMARC enforced; form inbox hosted outside Afghan jurisdiction (O12)
- **Visitor safety:** quick-exit control + safe-browsing notices live (FR-58/59); no help-seeking via
  form (FR-60)
- DNS cutover of `anwn.af` to production; post-launch monitoring (form delivery check)
- **Exit:** [02-requirements.md §14](02-requirements.md#14-acceptance-criteria-site-level-definition-of-done) met → launch.

**Total build: ~26–32 working days** + client content/review cycles (typically the critical path; see R1).

## Phase-2 backlog (post-launch, not v1)

1. ~~Headless CMS (Sanity or Decap-on-git) for self-service publishing (decision #2)~~ — **superseded:** admin is Payload in v1 (decision #2 revised, Phase 2A). Phase-2 CMS work = hardening only (SSO, audit exports).
2. Online donations: sponsored payment gateway with recurring support, receipts, donation records (upgrades the informational give flow, ADR-008)
3. Newsletter signup + campaigns
4. Site-wide search (server-backed)
5. Member/beneficiary portal (auth-gated resources, applications)
6. Annual-report data visualizations (impact dashboards)
7. Dari/Pashto RSS + social auto-publishing
8. Marketplace module for women-made products ([10 §11](10-employment-livelihood-initiatives.md#11-website-integration-what-anwnaf-must-support))

## Open items needing client input

| # | Item | Blocks | Owner |
|---|------|--------|-------|
| O1 | ✅ **Resolved (2026-09-27):** canonical domain is **`anwn.af`** (email `info@anwn.af`, social `@anwn.af`); older samples showing `awnn.af` are outdated | — | ANWN |
| O2 | Official contact details (phone `+93 700 123 456` and ED name "Hawwa Ahmadi" appear to be samples) | contact page, footer | ANWN |
| O3 | Reconciled impact statistics for the metric band (mockups conflict: 15,000+ vs 11,500+; 30+ vs 34 provinces) | Home metric band | ANWN |
| O4 | Written permission for partner logos (UN Women, USAID, Sida, CARE, UNDP, World Bank) | Partners page, home strip | ANWN |
| O5 | Real photography replacing AI mockup imagery, with consent records | all imagery | ANWN |
| O6 | Resource PDFs (annual reports, policy briefs, training modules) | Resources page | ANWN |
| O7 | Program taxonomy sign-off: 6 core programs vs the 10 themes listed across mockups | nav dropdowns, programs | ANWN |
| O8 | Legal texts: privacy policy + terms (all 3 languages) | FR-10 | ANWN/board |
| O9 | Dari/Pashto translation source (professional translator arranged?) | Phase 4 | ANWN |
| O10 | Date/numeral preference for Dari/Pashto (Gregorian localized vs Solar Hijri; Arabic-Indic numerals) | i18n formatting | ANWN |
| O11 | **Donation receiving mechanism:** bank account details for "ways to give" (held by the fiscal sponsor/partner, sanctions-screened); name the pledge follow-up owner + response SLA | FR-49/50 | ANWN |
| O12 | Email inbox for form submissions + email-sending provider account (hosted outside Afghan jurisdiction) | FR-57 | ANWN + dev |
| O13 | **Staff-exposure threat assessment** before publishing any street address, map, hours, or staff names (FR-55 defaults to city-only) | Contact page, About team | ANWN leadership |
| O14 | **Fiscal sponsor / legal vehicle** for donations (US/EU 501(c)(3)-class partner), sanctions screening, and Donate-page disclaimers | FR-50, Donate credibility | ANWN/board |
| O15 | **Incident-response & harassment/doxxing runbook:** designated responder, evidence preservation, platform escalation, Access Now Digital Security Helpline / Front Line Defenders escalation paths, pre-drafted comms line | launch | ANWN + dev |
| O16 | **Sensitive-request pathway:** referral partners + monitored encrypted channel (e.g., staffed Signal number) for safety-adjacent requests — or omit help-seeking CTAs in v1 | FR-60 | ANWN |
| O17 | Confirm the **EN-fallback treatment** on safety-adjacent pages is acceptable in Dari/Pashto (a visible English fallback could itself be a signal) — or degrade to a translated summary there | Phase 4 | ANWN |

## Launch checklist (Phase 5 exit)

- [ ] All M-priority FRs pass QA in en / fa-AF / ps (LTR + RTL spot-checks)
- [ ] Lighthouse mobile: Perf ≥ 90, A11y ≥ 95, SEO ≥ 95 (home, program, news)
- [ ] axe: zero serious/critical; contrast report attached (AAA exceptions documented)
- [ ] Keyboard-only walkthrough: nav → donate → contact → gallery lightbox
- [ ] hreflang + sitemap + JSON-LD validated
- [ ] Contact + volunteer forms deliver to the O12 inbox; spam protection verified (Upstash/Firewall)
- [ ] Bank-transfer path verified end-to-end with a test donation through the sponsor account (O11); sponsor disclosure on the Donate page
- [ ] Quick-exit + safe-browsing notices live (FR-58/59); no help-seeking via form (FR-60)
- [ ] Admin dashboard: roles, consent gates, unpublish/rollback verified; TOTP 2FA for all staff accounts; backup restore rehearsed (FR-63–71)
- [ ] 2FA verified on all platform accounts; runbook rehearsed (O15); content backups verified (R9)
- [ ] SPF/DKIM/DMARC enforced on the sending domain (O12)
- [ ] Consent records on file for every published photo/story (safety policy)
- [ ] O1–O17 closed or explicitly deferred with ANWN sign-off
- [ ] Rollback plan: previous Vercel deployment pinned; content revert = `git revert`
