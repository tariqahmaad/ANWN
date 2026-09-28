'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LIVELIHOOD_MODELS } from '@/lib/data';
import PledgeCertificateModal from '@/components/modals/PledgeCertificateModal';
import { useToast } from '@/components/Toast';
import DonorValueSection from '@/components/sections/DonorValueSection';
import SecurityPrivacySection from '@/components/sections/SecurityPrivacySection';

interface DonateViewProps {
  onNavigate: (path: string) => void;
  onDonationSuccess: (details: {
    amount: number;
    frequency: string;
    donorName: string;
    email: string;
    anonymous: boolean;
    method: string;
  }) => void;
  onOpenDocument: (docType: string) => void;
  onOpenVolunteer: () => void;
  onOpenPartner: () => void;
}

const CURRENCIES = [
  { code: 'USD', symbol: '$', rate: 1.0 },
  { code: 'EUR', symbol: '€', rate: 0.92 },
  { code: 'GBP', symbol: '£', rate: 0.78 },
  { code: 'CAD', symbol: 'C$', rate: 1.36 },
  { code: 'AUD', symbol: 'A$', rate: 1.52 },
];

function generatePledgeCode() {
  return `ANWN-PLG-${Date.now().toString(36).toUpperCase()}`;
}

function getFormattedPledgeDate() {
  return new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

export default function DonateView({
  onNavigate,
  onDonationSuccess,
  onOpenDocument,
  onOpenVolunteer,
  onOpenPartner,
}: DonateViewProps) {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<'donate' | 'volunteer' | 'membership'>('donate');
  const [selectedCurrency, setSelectedCurrency] = useState(CURRENCIES[0]);
  const [selectedAmountUSD, setSelectedAmountUSD] = useState<number | 'custom'>(100);
  const [customAmountUSD, setCustomAmountUSD] = useState<string>('500');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [pledgeSubmitted, setPledgeSubmitted] = useState(false);
  const [certificateData, setCertificateData] = useState<{
    amount: number;
    currency: string;
    cohortName?: string;
    donorName: string;
    designation: string;
    date: string;
    refCode: string;
  } | null>(null);

  // Volunteer form state
  const [volName, setVolName] = useState('');
  const [volEmail, setVolEmail] = useState('');
  const [volSkills, setVolSkills] = useState('Curriculum & Digital Mentorship');
  const [volAvailability, setVolAvailability] = useState('2-4 hours/week');
  const [volSubmitted, setVolSubmitted] = useState(false);

  // Membership form state
  const [memOrg, setMemOrg] = useState('');
  const [memName, setMemName] = useState('');
  const [memEmail, setMemEmail] = useState('');
  const [memType, setMemType] = useState('Diaspora Professional Guild');
  const [memSubmitted, setMemSubmitted] = useState(false);

  const amountValues = [25, 50, 100, 250, 500];

  const currentUSDAmount =
    selectedAmountUSD === 'custom' ? parseFloat(customAmountUSD) || 100 : selectedAmountUSD;
  const currentConvertedAmount = Math.round(currentUSDAmount * selectedCurrency.rate);

  const getImpactMessage = () => {
    if (selectedAmountUSD === 25) {
      return (
        <>
          <strong className="font-semibold text-primary">
            {selectedCurrency.symbol}{Math.round(25 * selectedCurrency.rate)}
          </strong>{' '}
          supplies an encrypted offline educational text cache and solar flash drive for 2 home-based secondary students.
        </>
      );
    }
    if (selectedAmountUSD === 50) {
      return (
        <>
          <strong className="font-semibold text-primary">
            {selectedCurrency.symbol}{Math.round(50 * selectedCurrency.rate)}
          </strong>{' '}
          funds 1 woman&apos;s full seat in a 4-week Digital Literacy Cohort (Level 1–2 online safety & encrypted workflows).
        </>
      );
    }
    if (selectedAmountUSD === 100) {
      return (
        <>
          <strong className="font-semibold text-primary">
            {selectedCurrency.symbol}{Math.round(100 * selectedCurrency.rate)}
          </strong>{' '}
          provides 1 complete solar learning tablet with pre-loaded STEM curricula and 3 months of emergency data connectivity.
        </>
      );
    }
    if (selectedAmountUSD === 250) {
      return (
        <>
          <strong className="font-semibold text-primary">
            {selectedCurrency.symbol}{Math.round(250 * selectedCurrency.rate)}
          </strong>{' '}
          establishes an underground community study pod with a private cellular router, stationery supplies, and 60+ textbooks.
        </>
      );
    }
    if (selectedAmountUSD === 500) {
      return (
        <>
          <strong className="font-semibold text-primary">
            {selectedCurrency.symbol}{Math.round(500 * selectedCurrency.rate)}
          </strong>{' '}
          funds starter vocational toolkits (commercial sewing machines and cloth bundles) for a Track 2 Model M3 cooperative pod of 5 women.
        </>
      );
    }
    return (
      <>
        <strong className="font-semibold text-primary">
          {selectedCurrency.symbol}{currentConvertedAmount.toLocaleString()}
        </strong>{' '}
        directly finances verified cohort curricula, teacher stipends, and humanitarian mutual aid with zero administrative leakage.
      </>
    );
  };

  const handlePledgeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refCode = generatePledgeCode();
    const dateStr = getFormattedPledgeDate();

    const cert = {
      amount: currentConvertedAmount,
      currency: selectedCurrency.code,
      donorName: anonymous ? 'Anonymous Ally' : fullName || 'Valued Donor',
      designation: 'Decentralized Afghan Women Livelihoods & Education',
      date: dateStr,
      refCode,
    };

    setCertificateData(cert);
    setPledgeSubmitted(true);
    showToast('Pledge intent recorded! You can now view your official certificate.', 'success', 'verified');

    onDonationSuccess({
      amount: currentConvertedAmount,
      frequency: 'Pledge Intent for Direct Bank Transfer',
      donorName: fullName || 'Anonymous Supporter',
      email: email || 'confidential@pledge.anwn.af',
      anonymous,
      method: `Bank Wire via Fiscal Sponsor (${selectedCurrency.code})`,
    });
  };

  return (
    <div className="w-full pb-20">
      {/* Title Strip */}
      <section className="bg-primary text-surface py-12 md:py-16 border-b border-primary-container">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex items-center gap-2 text-primary-fixed-dim font-label-sm text-xs mb-3">
            <button
              onClick={() => onNavigate('home')}
              className="hover:text-surface transition-colors cursor-pointer"
            >
              Home
            </button>
            <span>/</span>
            <span className="text-surface font-semibold">Support Our Mission</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed/20 border border-secondary-fixed/40 text-mint-soft text-xs font-semibold uppercase tracking-wider mb-3">
                <span className="material-symbols-outlined text-[15px]">verified_user</span>
                Direct Impact Initiative • 100% Transparent
              </div>
              <h1 className="font-headline-lg text-3xl md:text-5xl font-bold tracking-tight text-surface">
                Invest in Afghan Women&apos;s Future
              </h1>
              <p className="font-body-md text-surface-variant max-w-2xl mt-3 text-base md:text-lg leading-relaxed">
                Direct community solidarity. Every dollar directly fuels encrypted digital classrooms,
                underground vocational cooperatives, and humanitarian relief across all 34 provinces.
              </p>
            </div>

            {/* Fiscal Sponsor Disclaimer (FR-50 & ADR-008) */}
            <div className="bg-primary-container/90 border border-secondary/30 rounded-2xl p-4 max-w-sm text-xs text-surface-variant leading-relaxed">
              <div className="flex items-center gap-2 text-mint-soft font-semibold mb-1">
                <span className="material-symbols-outlined text-[16px]">account_balance</span>
                501(c)(3) Fiscal Sponsorship
              </div>
              All tax-deductible wire contributions are received and screened by our registered US/EU partner,{' '}
              <strong>Afghan Women Educational Alliance (AWEHA)</strong>, in strict compliance with OFAC humanitarian
              regulations.
            </div>
          </div>
        </div>
      </section>

      {/* DIRECTIVE 04 — IMPACT + ALLOCATION + TIERS (donor decision context first) */}
      <DonorValueSection onNavigate={onNavigate} onOpenPartner={onOpenPartner} />

      {/* DIRECTIVE 03 — SECURITY & PRIVACY OVERVIEW (pledge with confidence) */}
      <SecurityPrivacySection onOpenDocument={onOpenDocument} />

      {/* Tab Switcher */}
      <section className="bg-surface-crisp border-b border-muted-border py-3 sticky top-[120px] z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-center">
          <div className="inline-flex p-1 bg-surface-container rounded-2xl border border-muted-border flex-wrap gap-1">
            <button
              type="button"
              onClick={() => setActiveTab('donate')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'donate'
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-outline hover:text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">favorite</span>
              <span>Ways to Give (Pledge)</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('volunteer')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'volunteer'
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-outline hover:text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">person_add</span>
              <span>Volunteer Your Skills</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('membership')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'membership'
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-outline hover:text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">handshake</span>
              <span>Institutional Alliance</span>
            </button>
          </div>
        </div>
      </section>

      {/* Tab 1: Ways to Give & Pledge Form */}
      {activeTab === 'donate' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Console: Pledge Amount & Form */}
            <div className="lg:col-span-7 bg-surface-crisp rounded-3xl border border-muted-border p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 pb-4 border-b border-muted-border gap-4">
                <div>
                  <h2 className="font-headline-sm text-xl font-bold text-primary">
                    Informational Pledge & Impact Calculator
                  </h2>
                  <p className="text-xs text-outline mt-0.5">
                    Select your preferred currency and tangible cohort impact milestone below
                  </p>
                </div>

                {/* Currency Switcher */}
                <div className="flex items-center gap-1 bg-surface-container p-1 rounded-xl border border-muted-border self-start sm:self-auto">
                  {CURRENCIES.map((cur) => (
                    <button
                      key={cur.code}
                      type="button"
                      onClick={() => setSelectedCurrency(cur)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        selectedCurrency.code === cur.code
                          ? 'bg-primary text-white shadow-xs'
                          : 'text-outline hover:text-primary'
                      }`}
                    >
                      {cur.code}
                    </button>
                  ))}
                </div>
              </div>

              {/* Amount Picker */}
              <div className="mb-6">
                <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-2.5">
                  Select Impact Tier ({selectedCurrency.code})
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                  {amountValues.map((amt) => {
                    const converted = Math.round(amt * selectedCurrency.rate);
                    return (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setSelectedAmountUSD(amt)}
                        className={`py-3 px-2 rounded-xl text-center font-bold text-xs sm:text-sm transition-all cursor-pointer border ${
                          selectedAmountUSD === amt
                            ? 'bg-primary text-white border-primary shadow-sm'
                            : 'bg-surface-container text-primary border-muted-border hover:border-secondary'
                        }`}
                      >
                        {selectedCurrency.symbol}{converted}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => setSelectedAmountUSD('custom')}
                    className={`py-3 px-2 rounded-xl text-center font-bold text-xs sm:text-sm transition-all cursor-pointer border col-span-3 sm:col-span-1 ${
                      selectedAmountUSD === 'custom'
                        ? 'bg-primary text-white border-primary shadow-sm'
                        : 'bg-surface-container text-primary border-muted-border hover:border-secondary'
                    }`}
                  >
                    Custom
                  </button>
                </div>

                {/* Custom Amount Input */}
                {selectedAmountUSD === 'custom' && (
                  <div className="mt-3 relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-outline text-sm">
                      {selectedCurrency.symbol}
                    </span>
                    <input
                      type="number"
                      min="10"
                      value={customAmountUSD}
                      onChange={(e) => setCustomAmountUSD(e.target.value)}
                      placeholder="Enter amount"
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-muted-border bg-surface-container font-bold text-sm text-primary focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                  </div>
                )}
              </div>

              {/* Dynamic Impact Summary Box */}
              <div className="p-4 rounded-2xl bg-secondary-fixed/20 border border-secondary/20 mb-6 text-xs sm:text-sm text-primary leading-relaxed">
                <div className="flex items-center gap-1.5 font-bold mb-1 text-secondary">
                  <span className="material-symbols-outlined text-base">spa</span>
                  <span>Direct Field Allocation:</span>
                </div>
                <p>{getImpactMessage()}</p>
              </div>

              {/* Pledge Form */}
              <form onSubmit={handlePledgeSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1">
                      Full Name or Pseudonym *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Maria Rahimi or Anonymous Ally"
                      className="w-full px-4 py-2.5 rounded-xl border border-muted-border bg-surface-container text-xs text-primary focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1">
                      Email for Tax Receipt *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="maria@example.org"
                      className="w-full px-4 py-2.5 rounded-xl border border-muted-border bg-surface-container text-xs text-primary focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="anon-check"
                    checked={anonymous}
                    onChange={(e) => setAnonymous(e.target.checked)}
                    className="w-4 h-4 rounded text-secondary focus:ring-secondary"
                  />
                  <label htmlFor="anon-check" className="text-xs text-outline cursor-pointer select-none">
                    Keep my contribution strictly confidential (do not display name in donor lists).
                  </label>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-7 py-3 rounded-full bg-primary hover:bg-secondary text-white font-bold text-xs shadow-md transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-base">check_circle</span>
                    <span>
                      Submit Pledge ({selectedCurrency.symbol}{currentConvertedAmount.toLocaleString()})
                    </span>
                  </button>

                  {certificateData && (
                    <button
                      type="button"
                      onClick={() => setCertificateData({ ...certificateData })}
                      className="w-full sm:w-auto px-5 py-3 rounded-full border border-secondary text-secondary hover:bg-surface-container font-bold text-xs transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5"
                    >
                      <span className="material-symbols-outlined text-base">print</span>
                      <span>View Pledge Slip</span>
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Right Column: Wire Transfer & Fiscal Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-surface-crisp rounded-3xl border border-muted-border p-6 sm:p-7 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-primary font-bold text-base">
                  <span className="material-symbols-outlined text-secondary text-xl">account_balance</span>
                  <h3>Direct Wire & Fiscal Sponsor Escrow</h3>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  In compliance with humanitarian banking regulations, all major grants and wire pledges are cleared through our 501(c)(3) fiscal sponsor with OFAC licenses.
                </p>

                <div className="space-y-2 text-xs p-4 rounded-2xl bg-surface-container border border-muted-border font-mono">
                  <div className="flex justify-between">
                    <span className="text-outline">Account Name:</span>
                    <span className="font-bold text-primary">AWEHA / ANWN Escrow</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-outline">Bank:</span>
                    <span className="font-bold text-primary">Civic Trust Global NY</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-outline">Swift / BIC:</span>
                    <span className="font-bold text-primary">CIVCUS33XXX</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-outline">Routing:</span>
                    <span className="font-bold text-primary">021000089</span>
                  </div>
                </div>

                <div className="text-[11px] text-outline flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-teal-accent text-sm">verified</span>
                  <span>100% of wire transfers reach verified community pods.</span>
                </div>
              </div>

              {/* Tax Exemption Box */}
              <div className="p-5 rounded-3xl bg-secondary-fixed/20 border border-secondary-fixed/40 text-xs text-primary space-y-2">
                <h4 className="font-bold flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-secondary text-base">receipt_long</span>
                  <span>Tax Exemption & Formal Receipts</span>
                </h4>
                <p className="text-slate-text/80 leading-relaxed">
                  Donors in the US and Europe receive official deductibility acknowledgment letters for IRS and European tax filings within 3 business days of wire confirmation.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Tab 2: Volunteer Application */}
      {activeTab === 'volunteer' && (
        <section className="max-w-3xl mx-auto px-4 sm:px-6 pt-10">
          <div className="bg-surface-crisp rounded-3xl border border-muted-border p-6 sm:p-10 shadow-sm space-y-6">
            <div className="text-center space-y-2">
              <span className="text-xs uppercase tracking-widest text-secondary font-bold">
                Join the Sovereign Volunteer Squad
              </span>
              <h2 className="font-headline-lg text-2xl font-bold text-primary">
                Lend Your Expertise to Afghan Women
              </h2>
              <p className="text-xs sm:text-sm text-on-surface-variant max-w-lg mx-auto">
                We are actively looking for remote mentors, STEM educators, legal translation reviewers, and digital security advisors.
              </p>
            </div>

            {volSubmitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-teal-accent/20 text-teal-accent flex items-center justify-center mx-auto">
                  <span className="material-symbols-outlined text-3xl">verified</span>
                </div>
                <h3 className="font-headline-sm text-lg font-bold text-primary">
                  Application Received with Gratitude
                </h3>
                <p className="text-xs text-outline max-w-md mx-auto">
                  Our volunteer coordination pod will connect with you via secure email within 5 business days.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setVolSubmitted(true);
                  showToast('Volunteer application submitted!', 'success', 'person_add');
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={volName}
                    onChange={(e) => setVolName(e.target.value)}
                    placeholder="Dr. Sima Hakimi"
                    className="w-full px-4 py-2.5 rounded-xl border border-muted-border bg-surface-container text-xs text-primary focus:outline-none focus:ring-2 focus:ring-secondary/40"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={volEmail}
                    onChange={(e) => setVolEmail(e.target.value)}
                    placeholder="sima@university.edu"
                    className="w-full px-4 py-2.5 rounded-xl border border-muted-border bg-surface-container text-xs text-primary focus:outline-none focus:ring-2 focus:ring-secondary/40"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">Core Skill Offering *</label>
                  <select
                    value={volSkills}
                    onChange={(e) => setVolSkills(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-muted-border bg-surface-container text-xs text-primary focus:outline-none focus:ring-2 focus:ring-secondary/40"
                  >
                    <option>Curriculum & Digital Mentorship</option>
                    <option>Human Rights Legal Translation (Dari/Pashto to EN)</option>
                    <option>Cybersecurity & Safe Comms Advisory</option>
                    <option>Diaspora Retail & Fair-Trade Logistics</option>
                    <option>Trauma-Informed Psychosocial Counseling</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">Time Availability *</label>
                  <select
                    value={volAvailability}
                    onChange={(e) => setVolAvailability(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-muted-border bg-surface-container text-xs text-primary focus:outline-none focus:ring-2 focus:ring-secondary/40"
                  >
                    <option>1–2 hours / week</option>
                    <option>2–4 hours / week</option>
                    <option>5+ hours / week (Cohort Mentor)</option>
                    <option>Project-based advisory</option>
                  </select>
                </div>
                <div className="pt-2 text-center">
                  <button
                    type="submit"
                    className="px-8 py-3 rounded-full bg-primary hover:bg-secondary text-white font-bold text-xs shadow-md transition-colors cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-base">send</span>
                    <span>Submit Volunteer Expression of Interest</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>
      )}

      {/* Tab 3: Institutional Membership */}
      {activeTab === 'membership' && (
        <section className="max-w-3xl mx-auto px-4 sm:px-6 pt-10">
          <div className="bg-surface-crisp rounded-3xl border border-muted-border p-6 sm:p-10 shadow-sm space-y-6">
            <div className="text-center space-y-2">
              <span className="text-xs uppercase tracking-widest text-teal-accent font-bold">
                Institutional Partnership & Grants
              </span>
              <h2 className="font-headline-lg text-2xl font-bold text-primary">
                Become an Institutional Strategic Ally
              </h2>
              <p className="text-xs sm:text-sm text-on-surface-variant max-w-lg mx-auto">
                Universities, humanitarian foundations, and diaspora networks can enter into programmatic consortia with ANWN.
              </p>
            </div>

            {memSubmitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-teal-accent/20 text-teal-accent flex items-center justify-center mx-auto">
                  <span className="material-symbols-outlined text-3xl">handshake</span>
                </div>
                <h3 className="font-headline-sm text-lg font-bold text-primary">
                  Partnership Dossier Initiated
                </h3>
                <p className="text-xs text-outline max-w-md mx-auto">
                  Our Executive Director and Governance Steering Council will review your proposal and schedule a secure introductory briefing.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setMemSubmitted(true);
                  showToast('Institutional inquiry registered!', 'success', 'handshake');
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">Organization / Foundation Name *</label>
                  <input
                    type="text"
                    required
                    value={memOrg}
                    onChange={(e) => setMemOrg(e.target.value)}
                    placeholder="Global Human Rights Institute"
                    className="w-full px-4 py-2.5 rounded-xl border border-muted-border bg-surface-container text-xs text-primary focus:outline-none focus:ring-2 focus:ring-secondary/40"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1">Lead Contact Person *</label>
                    <input
                      type="text"
                      required
                      value={memName}
                      onChange={(e) => setMemName(e.target.value)}
                      placeholder="Sarah Jenkins"
                      className="w-full px-4 py-2.5 rounded-xl border border-muted-border bg-surface-container text-xs text-primary focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1">Official Email *</label>
                    <input
                      type="email"
                      required
                      value={memEmail}
                      onChange={(e) => setMemEmail(e.target.value)}
                      placeholder="s.jenkins@ghri.org"
                      className="w-full px-4 py-2.5 rounded-xl border border-muted-border bg-surface-container text-xs text-primary focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">Alliance Category *</label>
                  <select
                    value={memType}
                    onChange={(e) => setMemType(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-muted-border bg-surface-container text-xs text-primary focus:outline-none focus:ring-2 focus:ring-secondary/40"
                  >
                    <option>Academic & Research Institution</option>
                    <option>International Humanitarian Donor</option>
                    <option>Diaspora Professional Association</option>
                    <option>Bilateral Aid Agency</option>
                  </select>
                </div>
                <div className="pt-2 text-center">
                  <button
                    type="submit"
                    className="px-8 py-3 rounded-full bg-teal-accent hover:bg-mint-soft text-white font-bold text-xs shadow-md transition-colors cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-base">send</span>
                    <span>Submit Alliance Proposal</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>
      )}

      {/* 501(c)(3) Printable Pledge Slip Modal */}
      <PledgeCertificateModal
        isOpen={Boolean(certificateData)}
        onClose={() => setCertificateData(null)}
        pledgeDetails={certificateData}
      />
    </div>
  );
}
