# 01 — Project Analysis

**ANWN Website · Pre-implementation analysis**
Date: 2026-09-27 · Status: Approved basis for requirements & design

---

## 1. Background

The **Afghanistan National Women's Network (ANWN)** (Dari: شبکه ملی زنان افغانستان) is a civic
organization founded in **2016** by a group of Afghan women leaders, based in **Kabul, Afghanistan**.
It is dedicated to empowering Afghan women through **education, leadership, innovation, advocacy,
and sustainable development**.

Brand facts (from `samples/Binder1.pdf`):

- **Tagline:** Solidarity · Empowerment · Prosperity (همبستگی · توانمندی · پیشرفت)
- **Slogans:** "Empowering Women, Building a Stronger Afghanistan" · "Together We Rise. Together We Lead." · "Together, We Rise. Together, We Change."
- **Emblem:** a purple feather forming a woman's profile, cradled by a teal laurel/olive branch — the origin of the entire visual language in `DESIGN.md`.
- **Contact assets:** phone `+93 700 123 456`, email `info@anwn.af`, web `www.anwn.af`, Kabul, Afghanistan; Executive Director **Hawwa Ahmadi** (appears to be sample data — see Open Items).
- **Social channels:** Facebook, X, Instagram, LinkedIn, YouTube (`@anwn.af`).
- The "Coming Soon" posters in the samples indicate the organization is **pre-launch**: the website is its primary public digital presence.

> ✅ **Domain confirmed (2026-09-27):** the website is **`anwn.af`** (email `info@anwn.af`, social `@anwn.af`).
> `awnn.af` appearing in some older samples is outdated — any such materials or links should be updated or redirected.

## 2. Problem & opportunity

ANWN has a complete offline brand identity but **no digital home**. Without a website it cannot:

- publish its mission, programs, and evidence of impact to donors and partners;
- recruit members, volunteers, and beneficiaries at scale;
- distribute reports and policy work to journalists, researchers, and policymakers;
- collect donations and partnership inquiries;
- control its own narrative at a time when Afghan women's voices are suppressed offline.

**Opportunity:** launch a fast, dignified, trilingual (English / Dari / Pashto) website that gives
ANWN institutional credibility with international stakeholders while remaining accessible to users
in Afghanistan on slow, metered connections.

## 3. Goals & success criteria

| # | Goal | Success measure (first 6 months post-launch) |
|---|------|----------------------------------------------|
| G1 | Establish institutional credibility for donors & partners | Site live in 3 languages; partner logos & reports published; donation/partnership inquiries received |
| G2 | Make programs & impact discoverable | All 6+ programs published with detail pages; impact metrics band present site-wide |
| G3 | Serve Afghan audiences in their own languages | Full Dari + Pashto navigation and core content, correct RTL rendering |
| G4 | Perform on low-bandwidth connections | LCP ≤ 2.5 s on Slow-4G; total JS ≤ ~150 KB gzip on content pages |
| G5 | Be accessible & safe | WCAG 2.2 AA minimum, AAA contrast where feasible (per DESIGN.md); beneficiary photo/consent policy applied (see §7) |
| G6 | Be maintainable by a small team | Adding a news post = one content file + pull request, no code changes |

## 4. Target audiences & personas

**P1 — International donor / philanthropist** (EN)
Evaluates credibility before giving. Needs: mission & vision, impact numbers, success stories,
financial/annual reports, a frictionless Donate page. Success = reaches Donate and completes intent
(via PayPal link or contact).

**P2 — Partner organization program officer** (EN; some Dari) — UN Women, USAID, Sida, CARE, UNDP,
World Bank class of partners shown in the mockups. Needs: program portfolio, evidence of reach
(provinces, beneficiaries), reports/policy briefs, a partnership contact path. Success = finds
programs + resources, submits partnership inquiry.

**P3 — Afghan woman (in-country or diaspora)** (Dari/Pashto primarily) — seeks training, leadership
programs, membership, or support services (e.g., GBV support). Needs: program catalog in her
language, clear eligibility/contact info, low-bandwidth performance, privacy. Success = finds a
program and a way to enroll or make contact safely.

**P4 — Journalist / researcher / policymaker** (EN) — needs data, publications, positions, press
releases, and media contact. Success = finds Resources/News, downloads a report, contacts press.

**P5 — Volunteer / diaspora professional** (EN or Dari) — wants to contribute skills. Needs:
volunteering options (the Donate page's "Become a Volunteer" tab), transparency, contact path.

> **Safety note (P3 & any beneficiary-identifying content):** under current conditions in
> Afghanistan, identifiable photos/stories of women can pose real risks. The content policy
> ([04-content-strategy.md § Media policy](04-content-strategy.md#media--safety-policy)) requires
> documented consent, and offers anonymized-story and no-photo variants by default.
> **Visitor safety matters as much as content safety:** the site ships with a persistent **quick-exit
> control**, localized safe-browsing guidance, and no path that pushes an at-risk woman into an
> unencrypted email intake — safety-adjacent requests route to referral information instead
> (FR-58–FR-60).

## 5. Stakeholders

| Stakeholder | Role in project |
|---|---|
| ANWN leadership (Executive Director) | Content authority; approves copy, imagery, legal pages |
| ANWN communications focal point | Supplies trilingual content, news, photos; future content owner |
| Development team (us) | Analysis, design implementation, build, deployment, handover |
| Donor/partner organizations | Indirect: logo & name usage requires written permission (Open Items) |
| Beneficiaries | Must never be endangered by content; consent-driven media |

## 6. Scope

**In scope (v1)**
- 12 core page types defined by the mockups: Home, About, Programs index, Program detail, News & Events index, News detail, Success Stories, Resources, Gallery, Partners & Donors, Donate/Support, Contact — plus legal/utility pages (privacy, 404).
- Trilingual EN / Dari / Pashto with full RTL.
- Admin backend (Payload CMS on Postgres) with role-based CRUD over all content, a media library,
  trilingual editing, consent gates, and a publishing workflow ([11-admin-backend.md](11-admin-backend.md)).
- Donation UI with PayPal outbound link; contact form (server-side delivery to email).
- Design system implementation of `DESIGN.md` ("Dignity & Renewal").
- SEO foundation: hreflang, sitemaps, structured data, per-page metadata — in all locales.

**Out of scope (v1)** — see phase-2 backlog in [08-roadmap.md](08-roadmap.md)
- Online payment processing (donations are informational in v1 — ADR-008); newsletter engine;
  site-wide full-text search; member/beneficiary portal; job board; multilingual blog comments;
  mobile apps.

## 7. Assumptions, constraints, considerations

**Assumptions**
- ANWN can supply (or approve) trilingual copy; English is drafted first, Dari/Pashto translations follow with a professional translator.
- Sample contact details in the brand kit are placeholders until confirmed.
- No user accounts / PII storage beyond contact-form messages in v1.

**Constraints**
- **Connectivity:** much of the audience is on slow/unstable connections — and Afghanistan has suffered
  nationwide internet shutdowns (most recently September 2025) → aggressive performance budget (NFR-1)
  **and in-country reach cannot be the primary success metric**: diaspora/international audiences and
  offline-tolerant channels (PDF toolkits, messaging-app broadcasts) carry distribution (R11).
- **No cookies-by-default:** privacy-friendly analytics only, or none, until a policy exists (NFR-6).
- **Design fidelity:** UI must implement `DESIGN.md` tokens faithfully (WCAG AAA contrast target per that document; we target AAA contrast ratios with AA as the hard floor — documented exceptions in [05-design-system.md § Accessibility](05-design-system.md#accessibility-notes)).

**Ethical & legal considerations**
- **Beneficiary safety & consent** (see §4 note): consent forms for photos/stories; anonymization option; avoid location detail that could identify individuals.
- **Partner logos** (UN Women, USAID, Sida, CARE, UNDP, World Bank) shown in mockups may not be used without permission → written approval or removal.
- **Sanctions/compliance:** there are **no online payment rails in v1** (PayPal withdrawn; PayPal also
  does not operate in Afghanistan). Donations are received by bank transfer through a **US/EU fiscal
  sponsor or registered partner entity** that performs sanctions screening (OFAC Afghanistan-related
  program) and is named on the Donate page. Online giving is a phase-2 decision (O14).
- **Staff exposure:** the office street address, map pin, working hours, and staff names in the brand
  kit are **not published by default**; the contact page shows at most city + monitored channels,
  pending a leadership threat assessment (O13).
- **Operational security:** credential phishing is the top attack vector against human-rights
  organizations. Hardware-key or authenticator-app 2FA (**never SMS**) is mandatory on registrar, DNS,
  GitHub, Vercel, email, and all social accounts, with ≥2 admins per platform and offline recovery
  codes — verified as a launch-checklist item (Phase 5).
- **Legal pages:** privacy policy + terms required before launch (must also cover form-data retention
  and processor agreements); `PLACEHOLDER — needs client input`.

## 8. Risk register

| # | Risk | Likelihood | Impact | Mitigation |
|---|------|-----------|--------|------------|
| R1 | Trilingual content not ready at launch (translation bottleneck) | High | High | Launch EN-complete; Dari/Pashto ship locale-complete for navigation + core pages, content falls back to English behind a visible notice (see [04-content-strategy.md § Fallback](04-content-strategy.md#fallback-behavior)) |
| R2 | RTL quality issues (mirroring, Nastaliq line-height, mixed-direction text) | Medium | High | RTL is a first-class requirement (NFR-3) with dedicated QA pass in Phase 4; use logical CSS properties from day one |
| R3 | Legacy `awnn.af` materials/links still in circulation causing brand confusion | Low | Low | Canonical `anwn.af` published everywhere; claim/redirect `awnn.af` if available; env-driven site URL |
| R4 | Partner logo permission refused/delayed | Medium | Low | Ship Partners page with "text-first" partner list; logos added when approved |
| R5 | Hostile attention / imagery backlash (a base-rate condition for a visible women's-rights org under this regime, not an edge case) | Medium | Critical | Media & safety policy: consent + anonymized defaults; leadership sign-off on all imagery; harassment/doxxing response runbook (O15) |
| R6 | Donor friction without online payments (every gift needs manual follow-up) | Medium | Medium | Pledge form with a 48-hour response SLA; transparency content on the Donate page; phase-2 sponsored gateway (O14) |
| R7 | Single-developer bus factor / maintenance gap | Medium | Medium | File-based content, conventional Next.js structure, documented handover (docs/) |
| R8 | Scope creep (CMS, payments, portal demanded mid-build) | Medium | Medium | This documentation freezes v1 scope; new asks go to the phase-2 backlog |
| R9 | Single-host/hosting failure taking the public site offline | Low | Medium | Git repo as code archive; Vercel deploy history; automated content backups (FR-71) |
| R10 | Form-inbox compromise or subpoena exposing submitter PII | Medium | High | Minimal form fields; 12-month retention with deletion; no help-seeking intake over email (FR-60) |
| R11 | Nationwide internet shutdown cutting off the in-country audience (occurred Sept 2025) | Medium | High | Success metrics weight diaspora/international reach; PDF toolkits + messaging-app channels for distribution; newsletter pulled forward if client confirms |

## 9. What the mockups define (traceability index)

| Mockup (Binder1.pdf page) | Defines |
|---|---|
| p.15, p.17, p.24 | Homepage: hero, mission/vision/values, stats band, programs strip, news teaser |
| p.22 | About: Who We Are, Our Journey timeline (2016→2023), values band |
| p.26, p.16 | Programs index: 6-program card grid + CTA band |
| p.25 | Program detail: hero image, Impact sidebar, objectives, activities, gallery |
| p.23, p.19 | News & Events index (search, tabs, pagination) + News detail (related news) |
| p.8 | Success Stories index (photo + excerpt cards) |
| p.13 | Resources: filter tabs, document cards (PDF · size · Download) |
| p.14 | Gallery: filter tabs, masonry-ish grid, Load More |
| p.10 | Partners & Donors: logo grid, "Become a Partner" CTA |
| p.11, p.20 | Donate/Support: tabs (Donate/Volunteer/Membership), amount picker, frequency, PayPal |
| p.12 | Contact: info column, form, office map |
| p.6 | Global: top utility bar (language + socials), main nav, Donate button |

Pages p.9 (ID card), p.18 (primary logo), and p.21 (launch poster) are **brand assets, not page
mockups**; the 13 rows above are the complete mockup set.
