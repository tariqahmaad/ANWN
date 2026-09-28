'use client';

import React, { useState } from 'react';

interface DocumentModalProps {
  docType: string | null;
  onClose: () => void;
}

export default function DocumentModal({ docType, onClose }: DocumentModalProps) {
  const [downloaded, setDownloaded] = useState(false);

  if (!docType) return null;

  const docData: Record<
    string,
    {
      title: string;
      category: string;
      date: string;
      author: string;
      pages: string;
      content: string[];
    }
  > = {
    charter: {
      title: 'Afghanistan National Women’s Network Annual Charter & Constitution',
      category: 'Constitutional Charter',
      date: 'Adopted Kabul 2016 • Revised 2024',
      author: 'ANWN Consultative Assembly & Governing Council',
      pages: '48 Pages • Verified Hash: a9f83...bc41',
      content: [
        'Preamble: We, the women of Afghanistan across all 34 provinces, bound by our shared history, cultural dignity, and unyielding belief in universal human rights, establish this sovereign coalition.',
        'Article I: Independence & Non-Partisanship. ANWN operates without partisan alignment, answering solely to the welfare, physical safety, and sovereign education of Afghan women and girls.',
        'Article II: Provincial Hub Decentralization. In response to restrictive central fiats, governance authority is distributed horizontally across northern, central, western, and southern councils.',
        'Article III: Educational Access Imperative. Every member network commits to sustaining clandestine, digital, and domestic learning pods equipped with verified curricula and protected communications.',
      ],
    },
    'audit-2023': {
      title: '2023–2024 Independent External Fiscal Audit Dossier',
      category: 'Financial Governance',
      date: 'Fiscal Year Ending Q1 2024',
      author: 'Consortium of Independent Humanitarian Auditors',
      pages: '32 Pages • Dual-Custody Reconciliation',
      content: [
        'Executive Audit Opinion: Unqualified Clean Audit. The auditors confirm that 92.4% of total funds received were directly disbursed to grassroots beneficiaries and clandestine education networks.',
        'Breakdown of Expenditure: 42% ($482,000) Underground & Remote Digital Education; 28% ($321,000) Artisan Cooperatives & Emergency Solidarity; 18% ($206,000) Legal Advocacy & Treaties; 12% ($137,000) Psychosocial Wellness Sanctuaries.',
        'Zero-Leakage Verification: All transactions were audited using dual-custody local ledger verification and multi-signature cold storage transfers with zero administrative graft.',
      ],
    },
    'un-submission': {
      title: 'Submission to the UN Special Rapporteur on Gender Apartheid',
      category: 'Human Rights Legal Submission',
      date: 'Geneva & Kabul • October 2024',
      author: 'ANWN Legal Advocacy Directorate',
      pages: '84 Pages • Docket HR-2024-AFG-08',
      content: [
        'Legal Characterization: The systematic institutional erasure of women from public secondary education, university campuses, and formal employment satisfies the customary criteria of gender apartheid.',
        'Direct Field Affidavits: Documentation of 340 sworn statements from female educators across Balkh, Kabul, Herat, Nangarhar, and Kandahar detailing localized resistance pods and underground schooling networks.',
        'Actionable Recommendations: Calling for targeted diplomatic accountability, unconditional protection for clandestine teachers, and direct unfreezing of humanitarian education grants to grassroots civil society.',
      ],
    },
    'campaign-kit': {
      title: 'Solidarity Field Campaign Toolkit & Advocacy Guidelines',
      category: 'Public Advocacy Kit',
      date: '2024–2025 Edition',
      author: 'ANWN Communications & Diaspora Solidarity Bureau',
      pages: '16 Pages • Media Assets & Press Briefs Included',
      content: [
        'Strategic Narrative: Centering Afghan women not as passive victims, but as sovereign, dignified protagonists leading an unprecedented clandestine educational resistance.',
        'Media Guidelines: Do not share photographs showing recognizable faces of educators or students inside Afghanistan. Always anonymize background architectural landmarks.',
        'How to Organize a Solidarity Salon: Step-by-step facilitation guide for hosting university screenings, community fundraisers, and civic letter-writing circles.',
      ],
    },
    'secure-reporting': {
      title: 'ANWN Secure Whistleblower & Human Rights Intake Guidelines',
      category: 'Safety & Data Security',
      date: 'Operational Security Directive 2024',
      author: 'ANWN Technical & Legal Oversight Group',
      pages: '8 Pages • Encrypted Protocol Guide',
      content: [
        'Confidential Reporting Protocol: All reports submitted to our intake portal are stored on zero-knowledge encrypted servers located outside high-risk jurisdictions.',
        'Digital Hygiene: Ensure metadata (EXIF data, geolocation, device serial numbers) is stripped from photographic or documentary evidence before transmission.',
        'Emergency Extraction: In cases of imminent reprisal, protocol Alpha-7 initiates discreet temporary relocation assistance through safe network nodes.',
      ],
    },
    'data-governance': {
      title: 'ANWN Data Governance & Beneficiary Privacy Charter',
      category: 'Data Protection & Ethics',
      date: 'Annual Policy 2024',
      author: 'ANWN Institutional Ethics Board',
      pages: '12 Pages • Zero Profiling Compliance',
      content: [
        'Zero Profiling Mandate: ANWN collects only the minimal operational data required for aid distribution. We never collect, retain, or monetize biometrics, facial data, or personal tracking cookies.',
        'Right to Erasure: Any individual or cooperative engaged in our programs may request immediate cryptographic shredding of their project logs at any time.',
      ],
    },
    'security-privacy-overview': {
      title: 'ANWN Security & Privacy Overview — Donor Due-Diligence Disclosure',
      category: 'Trust & Digital Security',
      date: 'Donor Disclosure • Revised 2024',
      author: 'ANWN Technical & Legal Oversight Group',
      pages: '6 Sections • Auditor-Reviewed',
      content: [
        'Purpose & Scope: This disclosure assures prospective international donors how ANWN protects participant identities, contact records, and web infrastructure. Beneficiary identity stores are segregated from the public website and donor systems; reporting uses aggregated, anonymized counts with source and year.',
        'Transport & Storage Encryption: All web, pledge, and intake traffic runs over TLS 1.2+ (HTTPS). Stored records are encrypted at rest (AES-256) on servers located outside high-risk jurisdictions. Images are re-encoded on upload with EXIF/GPS metadata stripped.',
        'Role-Based Access Controls: Least-privilege access — only named case handlers see identifiable records. Dual-custody ledgers and multi-signature escrow govern every disbursement, so no single actor can move funds or export contacts. Pledge and wire data is handled under 501(c)(3) fiscal-sponsor escrow with OFAC humanitarian screening.',
        'Identity Protection by Design: Pseudonyms by default, province-level location only, no biometrics or tracking cookies, and zero-profiling analytics. Faces and landmarks are anonymized unless explicit consent covers identification; every story passes two-person review before publication.',
        'Minimization & Right to Erasure: We collect only the minimum operational data needed for aid and learning. Any participant or cooperative may request immediate cryptographic shredding of their logs, and consent withdrawal triggers takedown within 24 hours.',
        'Hardened Web Infrastructure: Hardened security headers, segregated pledge vs. beneficiary systems, low-bandwidth 2G-friendly pages, and an independent annual audit (89.2% direct program capital, FY 2023–24). Full signed PDF available for due-diligence files via Resources.',
      ],
    },
    accessibility: {
      title: 'ANWN Digital Accessibility & Linguistic Inclusivity Standards',
      category: 'Accessibility Policy',
      date: 'Web Standards Compliance 2024',
      author: 'Digital Inclusivity Taskforce',
      pages: '6 Pages • WCAG 2.1 AAA Compliant',
      content: [
        'Multilingual Equity: Full bi-directional typography support across English, Dari (دری), and Pashto (پښتو) with tailored typographic metrics and screen-reader accessibility.',
        'Low-Bandwidth Optimization: All web portals and remote educational modules are engineered to load seamlessly over degraded 2G mobile connectivity and intermittent electrical power grids.',
      ],
    },
  };

  const current = docData[docType] || docData['charter'];

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => {
      setDownloaded(false);
    }, 4000);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="max-w-2xl w-full bg-surface-crisp rounded-3xl overflow-hidden shadow-2xl border border-muted-border my-8 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-surface-container-low border-b border-muted-border flex items-start justify-between">
          <div>
            <span className="font-label-sm text-[11px] font-bold text-secondary uppercase tracking-widest block">
              {current.category} • {current.date}
            </span>
            <h2 className="font-headline-sm text-headline-sm text-primary font-bold mt-1">
              {current.title}
            </h2>
            <span className="font-label-sm text-xs text-outline block mt-0.5">
              {current.author} • {current.pages}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-surface-crisp hover:bg-surface text-primary flex items-center justify-center transition-colors shadow-sm cursor-pointer border border-muted-border shrink-0 ml-4"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-4 overflow-y-auto max-h-[55vh]">
          {current.content.map((paragraph, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-surface-container/60 border border-muted-border text-on-surface font-body-sm text-[14px] leading-relaxed"
            >
              {paragraph}
            </div>
          ))}

          {downloaded && (
            <div className="p-4 rounded-xl bg-teal-accent/15 border border-teal-accent text-primary flex items-center gap-3">
              <span className="material-symbols-outlined text-teal-accent text-2xl">download_done</span>
              <div>
                <p className="font-label-sm text-xs font-bold">Official Document Downloaded</p>
                <p className="font-body-sm text-xs text-on-surface-variant">
                  Cryptographic verification checksum validated. PDF ready for archival review.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-5 bg-surface-container-low border-t border-muted-border flex items-center justify-between">
          <span className="font-label-sm text-xs text-outline flex items-center gap-1">
            <span className="material-symbols-outlined text-sm text-teal-accent">verified</span>
            <span>Cryptographically Verified</span>
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full font-label-md text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-md text-xs font-bold hover:bg-secondary transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base">download</span>
              <span>Download Signed PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
