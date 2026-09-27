'use client';

import React, { useState } from 'react';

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

export default function DonateView({
  onNavigate,
  onDonationSuccess,
  onOpenDocument,
  onOpenVolunteer,
  onOpenPartner,
}: DonateViewProps) {
  const [activeTab, setActiveTab] = useState<'donate' | 'volunteer' | 'membership'>('donate');
  const [frequency, setFrequency] = useState<'onetime' | 'monthly'>('onetime');
  const [selectedAmount, setSelectedAmount] = useState<number | 'custom'>(100);
  const [customAmount, setCustomAmount] = useState<string>('150');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dedication, setDedication] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const amountValues = [25, 50, 100, 250];

  const getImpactMessage = () => {
    if (selectedAmount === 25) {
      return (
        <>
          <strong className="font-semibold text-primary">$25</strong> supplies offline educational
          text caches and digital storage pen-drives for 3 self-taught students.
        </>
      );
    }
    if (selectedAmount === 50) {
      return (
        <>
          <strong className="font-semibold text-primary">$50</strong> covers 2 weeks of emergency
          food stipends and heating coal for a displaced woman-headed household.
        </>
      );
    }
    if (selectedAmount === 100) {
      return (
        <>
          <strong className="font-semibold text-primary">$100</strong> provides 1 full month of
          secure distance learning kits, offline solar storage tablets, and vocational supplies for a
          student cohort.
        </>
      );
    }
    if (selectedAmount === 250) {
      return (
        <>
          <strong className="font-semibold text-primary">$250</strong> establishes an entire
          clandestine underground library pod with 60+ curriculum texts and a private mobile router.
        </>
      );
    }
    const val = parseFloat(customAmount) || 0;
    return (
      <>
        <strong className="font-semibold text-primary">${val > 0 ? val : 'Every single dollar'}</strong>{' '}
        is strategically converted into untraceable aid, distance education materials, and local emergency
        shelter across 34 provinces.
      </>
    );
  };

  const handleProcessDonation = (method: 'card' | 'paypal') => {
    const finalAmount =
      selectedAmount === 'custom' ? parseFloat(customAmount) || 50 : selectedAmount;
    if (!email.trim()) {
      alert('Please provide an email address for your confidential tax-deductible receipt.');
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onDonationSuccess({
        amount: finalAmount,
        frequency: frequency === 'onetime' ? 'One-time Solidarity Gift' : 'Monthly Recurring Sustainer',
        donorName: fullName || 'Anonymous Supporter',
        email,
        anonymous,
        method: method === 'card' ? 'Credit Card (Stripe Encrypted)' : 'PayPal Giving Fund',
      });
    }, 700);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Top Subtle Atmosphere */}
      <div className="relative w-full overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[850px] h-[340px] bg-gradient-to-b from-primary-fixed-dim/25 via-surface-variant/30 to-transparent blur-3xl pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 lg:py-14 relative z-10">
          {/* Editorial Page Heading */}
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed text-primary font-label-sm text-label-sm mb-4 border border-secondary-fixed-dim/40">
              <span className="material-symbols-outlined text-[16px] text-teal-accent">
                verified_user
              </span>
              <span className="font-semibold">Dignified Direct Support Initiative</span>
            </div>
            <h1 className="font-display-hero text-display-hero text-primary tracking-tight font-bold">
              Support Our Mission
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-3 leading-relaxed">
              Your support directly enables us to provide education, emergency relief, leadership
              training, and sustainable livelihood support to Afghan women and girls across all
              provinces.
            </p>
          </div>

          {/* Main Dual Column Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Interactive Donation Console */}
            <div className="lg:col-span-7 bg-surface-crisp rounded-xl shadow-[0_4px_24px_-4px_rgba(60,21,123,0.08)] p-6 sm:p-9 relative border border-muted-border">
              {/* Mode Tabs (Donate / Volunteer / Membership) */}
              <div className="flex items-center gap-2 bg-surface-container-low p-1.5 rounded-full max-w-md mb-8 border border-muted-border">
                <button
                  type="button"
                  onClick={() => setActiveTab('donate')}
                  className={`flex-1 py-2 px-4 rounded-full font-label-md text-label-md text-center transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    activeTab === 'donate'
                      ? 'bg-primary-container text-on-primary shadow-sm font-bold'
                      : 'text-on-surface-variant hover:text-primary hover:bg-surface-crisp/60'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">favorite</span>
                  <span>Donate</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('volunteer');
                    onOpenVolunteer();
                  }}
                  className={`flex-1 py-2 px-4 rounded-full font-label-md text-label-md text-center transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    activeTab === 'volunteer'
                      ? 'bg-primary-container text-on-primary shadow-sm font-bold'
                      : 'text-on-surface-variant hover:text-primary hover:bg-surface-crisp/60'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">group_add</span>
                  <span>Volunteer</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('membership');
                    onOpenPartner();
                  }}
                  className={`flex-1 py-2 px-4 rounded-full font-label-md text-label-md text-center transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    activeTab === 'membership'
                      ? 'bg-primary-container text-on-primary shadow-sm font-bold'
                      : 'text-on-surface-variant hover:text-primary hover:bg-surface-crisp/60'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">shield_person</span>
                  <span>Membership</span>
                </button>
              </div>

              {/* Donation Form Body */}
              <form className="space-y-7" onSubmit={(e) => e.preventDefault()}>
                {/* Frequency Selector */}
                <div>
                  <label className="block font-label-md text-label-md text-on-surface mb-2.5 font-semibold">
                    Giving Frequency
                  </label>
                  <div className="grid grid-cols-2 gap-3 max-w-sm">
                    <button
                      type="button"
                      onClick={() => setFrequency('onetime')}
                      className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-label-md text-label-md transition-colors cursor-pointer ${
                        frequency === 'onetime'
                          ? 'text-primary bg-surface-container-high font-bold border border-secondary/30'
                          : 'text-on-surface-variant bg-surface-container-low hover:bg-surface-container-high hover:text-primary'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[18px]">bolt</span>
                      <span>One-time</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFrequency('monthly')}
                      className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-label-md text-label-md transition-colors cursor-pointer ${
                        frequency === 'monthly'
                          ? 'text-primary bg-surface-container-high font-bold border border-secondary/30'
                          : 'text-on-surface-variant bg-surface-container-low hover:bg-surface-container-high hover:text-primary'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[18px]">autorenew</span>
                      <span>Monthly Giving</span>
                    </button>
                  </div>
                </div>

                {/* Amount Selector Grid */}
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <label className="font-label-md text-label-md text-on-surface font-semibold">
                      Select Amount (USD)
                    </label>
                    <span className="font-label-sm text-label-sm text-teal-accent flex items-center gap-1 font-semibold">
                      <span className="material-symbols-outlined text-[15px]">lock_reset</span> Tax
                      Deductible
                    </span>
                  </div>

                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 mb-3">
                    {amountValues.map((amt) => {
                      const isSelected = selectedAmount === amt;
                      return (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => setSelectedAmount(amt)}
                          className={`py-3 px-2 rounded-lg font-label-md text-label-md text-center transition-all cursor-pointer font-bold ${
                            isSelected
                              ? 'bg-primary-container text-on-primary shadow-md'
                              : 'bg-surface-container-low text-on-surface hover:bg-surface-container border border-muted-border'
                          }`}
                        >
                          ${amt}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => setSelectedAmount('custom')}
                      className={`py-3 px-2 rounded-lg font-label-md text-label-md text-center transition-all cursor-pointer font-bold ${
                        selectedAmount === 'custom'
                          ? 'bg-primary-container text-on-primary shadow-md'
                          : 'bg-surface-container-low text-on-surface hover:bg-surface-container border border-muted-border'
                      }`}
                    >
                      Other
                    </button>
                  </div>

                  {/* Contextual Impact Statement */}
                  <div className="p-3.5 rounded-lg bg-surface-container-low flex items-start gap-2.5 border border-muted-border">
                    <span className="material-symbols-outlined text-teal-accent text-[20px] shrink-0 mt-0.5">
                      auto_awesome
                    </span>
                    <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                      {getImpactMessage()}
                    </p>
                  </div>

                  {/* Custom Amount Input */}
                  {selectedAmount === 'custom' && (
                    <div className="mt-3 relative rounded-lg bg-surface-container-low p-1 border border-secondary/40">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-headline-sm text-headline-sm text-primary font-bold">
                        $
                      </span>
                      <input
                        type="number"
                        min="5"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        placeholder="Enter custom amount in USD"
                        className="w-full pl-9 pr-4 py-2.5 bg-transparent font-headline-sm text-headline-sm text-primary placeholder:text-outline focus:outline-none font-bold"
                      />
                    </div>
                  )}
                </div>

                {/* Donor Identification Details */}
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-label-sm text-label-sm text-on-surface mb-1.5 font-semibold">
                        Full Name *
                      </label>
                      <input
                        className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-outline focus:bg-surface-crisp focus:outline-none shadow-inner border border-muted-border"
                        placeholder="e.g., Soraya Tarzi"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block font-label-sm text-label-sm text-on-surface mb-1.5 font-semibold">
                        Email Address *
                      </label>
                      <input
                        className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-outline focus:bg-surface-crisp focus:outline-none shadow-inner border border-muted-border"
                        placeholder="donor@institution.org"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-label-sm text-label-sm text-on-surface mb-1.5 font-semibold">
                      Dedication Note (Optional)
                    </label>
                    <textarea
                      className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-outline focus:bg-surface-crisp focus:outline-none shadow-inner resize-none border border-muted-border"
                      placeholder="In memory of, in honor of, or a message of solidarity to Afghan youth..."
                      rows={2}
                      value={dedication}
                      onChange={(e) => setDedication(e.target.value)}
                    />
                  </div>

                  {/* Anonymous Toggle */}
                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={anonymous}
                      onChange={(e) => setAnonymous(e.target.checked)}
                      className="w-4 h-4 rounded bg-surface-container text-primary-container accent-primary"
                    />
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Keep my contribution anonymous in public donor registers
                    </span>
                  </label>
                </div>

                {/* Payment Action Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => handleProcessDonation('card')}
                    disabled={isSubmitting}
                    className="flex-1 bg-gradient-to-r from-primary-container to-secondary text-on-primary font-label-md text-label-md py-3.5 px-6 rounded-lg shadow-md hover:shadow-xl hover:from-primary hover:to-secondary-container transition-all flex items-center justify-center gap-2 cursor-pointer font-bold disabled:opacity-50"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[20px]">credit_card</span>
                    <span>{isSubmitting ? 'Securing Transaction...' : 'Donate Now with Card'}</span>
                  </button>

                  <button
                    onClick={() => handleProcessDonation('paypal')}
                    disabled={isSubmitting}
                    className="sm:w-1/3 bg-secondary-fixed text-primary font-label-md text-label-md py-3.5 px-5 rounded-lg hover:bg-secondary-fixed-dim transition-all flex items-center justify-center gap-2 cursor-pointer font-bold border border-secondary-fixed-dim"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[20px] text-teal-accent">payments</span>
                    <span>PayPal</span>
                  </button>
                </div>

                {/* Security Footprint */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-outline">
                  <div className="flex items-center gap-1.5 font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-mint-soft text-[16px]">lock</span>
                    <span>256-Bit Bank Encryption</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-mint-soft text-[16px]">policy</span>
                    <span>Audit Transparency</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-mint-soft text-[16px]">
                      assured_workload
                    </span>
                    <span>Afghan-Led 501(c)(3) Partnered</span>
                  </div>
                </div>
              </form>
            </div>

            {/* Right Column: Featured Beneficiary & Human Rights Voice */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Beneficiary Feature Card */}
              <div className="bg-surface-crisp rounded-xl shadow-[0_4px_24px_-4px_rgba(60,21,123,0.08)] overflow-hidden flex flex-col border border-muted-border">
                <div className="relative h-72 sm:h-80 w-full overflow-hidden">
                  <img
                    className="w-full h-full object-cover object-top"
                    alt="Parisa H. - Vocational Computer Literacy Coordinator"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0AgnyS6eaEFsotAyQm08MyOOXRRqTao5xrK-uZF5swSsePvBDlMAr1PQ_9y18_kA2d-iKq5Uy_B9nkzkEfjrVb79XihRN9kQ7vPPQI_RKKwPfJPI7I10tuve8hTJyIEEU6A1QPSs9LCoM4HtNZ8e18N3LzpkKoR9T9uoUYXmrDtk9gfirFAF6lDZh4XnQefZxa2qtQzlT1oV2aoNiVImaex8GbeWDIQE85piv8Iv_pemem5_wBUdS"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-text/90 via-slate-text/30 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <span className="bg-primary-container/90 text-surface font-label-sm text-label-sm px-3 py-1 rounded-full backdrop-blur-md border border-white/20 font-semibold">
                      Field Testimonial
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-5 right-5 text-on-primary">
                    <div className="font-headline-sm text-headline-sm text-surface tracking-tight font-bold">
                      Parisa H.
                    </div>
                    <div className="font-label-sm text-label-sm text-mint-soft">
                      Vocational Computer Literacy Coordinator • Herat
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-7 flex flex-col gap-4">
                  <div className="flex gap-3 text-secondary">
                    <span className="material-symbols-outlined text-3xl opacity-60">format_quote</span>
                    <blockquote className="font-headline-sm text-headline-sm text-on-surface font-normal italic leading-snug">
                      “Because of ANWN supporters, our clandestine digital classrooms continued when
                      darkness fell. I now mentor forty younger girls who refuse to forget their voice.”
                    </blockquote>
                  </div>

                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    Despite national restrictions on formal secondary and tertiary schools, community
                    networks sustain decentralized learning pods equipped with offline servers and peer
                    tutors. Your contribution covers data security, safe transit subsidies, and learning
                    materials.
                  </p>

                  {/* Progress / Cohort tracker mini-bar */}
                  <div className="bg-surface-container-low rounded-lg p-3.5 space-y-2 border border-muted-border">
                    <div className="flex items-center justify-between font-label-sm text-label-sm">
                      <span className="text-on-surface font-bold">Q2 Herat Learning Cohort</span>
                      <span className="text-teal-accent font-bold">84% Funded</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-teal-accent to-secondary rounded-full"
                        style={{ width: '84%' }}
                      />
                    </div>
                    <div className="flex items-center justify-between font-body-sm text-body-sm text-outline">
                      <span>$25,200 raised</span>
                      <span>Goal: $30,000</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Trust Card: Direct Grassroots Transfer Guarantee */}
              <div className="bg-surface-container rounded-xl p-6 flex items-start gap-4 border border-muted-border">
                <div className="w-12 h-12 rounded-xl bg-primary-container text-surface flex items-center justify-center shrink-0 shadow-sm">
                  <span className="material-symbols-outlined text-mint-soft text-2xl">account_balance</span>
                </div>
                <div>
                  <h2 className="font-headline-sm text-headline-sm text-primary mb-1 font-bold">
                    Direct Grassroots Transfer Guarantee
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    Over 92% of funds flow directly through verified, vetted grassroots mutual aid
                    circuits, safe-houses, and local women collectives with complete quarterly ledger
                    reconciliations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Impact Statistics Ribbon (Full Bleed, High Contrast Royal Purple Band) */}
      <section className="w-full bg-primary-container text-on-primary py-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 text-center">
            {/* Stat 1 */}
            <div className="flex flex-col items-center text-center p-3">
              <div className="w-10 h-10 rounded-full bg-primary/60 flex items-center justify-center mb-2 text-mint-soft">
                <span className="material-symbols-outlined text-xl">map</span>
              </div>
              <span className="font-stat-counter text-stat-counter text-surface font-bold tracking-tight">
                34 / 34
              </span>
              <span className="font-label-sm text-label-sm text-mint-soft mt-1 tracking-wider uppercase font-semibold">
                Provinces Reached
              </span>
            </div>

            {/* Stat 2 */}
            <div className="flex flex-col items-center text-center p-3">
              <div className="w-10 h-10 rounded-full bg-primary/60 flex items-center justify-center mb-2 text-mint-soft">
                <span className="material-symbols-outlined text-xl">school</span>
              </div>
              <span className="font-stat-counter text-stat-counter text-surface font-bold tracking-tight">
                12,400+
              </span>
              <span className="font-label-sm text-label-sm text-mint-soft mt-1 tracking-wider uppercase font-semibold">
                Girls in Active Learning
              </span>
            </div>

            {/* Stat 3 */}
            <div className="flex flex-col items-center text-center p-3">
              <div className="w-10 h-10 rounded-full bg-primary/60 flex items-center justify-center mb-2 text-mint-soft">
                <span className="material-symbols-outlined text-xl">volunteer_activism</span>
              </div>
              <span className="font-stat-counter text-stat-counter text-surface font-bold tracking-tight">
                92.4%
              </span>
              <span className="font-label-sm text-label-sm text-mint-soft mt-1 tracking-wider uppercase font-semibold">
                Direct Aid Allocation
              </span>
            </div>

            {/* Stat 4 */}
            <div className="flex flex-col items-center text-center p-3">
              <div className="w-10 h-10 rounded-full bg-primary/60 flex items-center justify-center mb-2 text-mint-soft">
                <span className="material-symbols-outlined text-xl">diversity_1</span>
              </div>
              <span className="font-stat-counter text-stat-counter text-surface font-bold tracking-tight">
                450+
              </span>
              <span className="font-label-sm text-label-sm text-mint-soft mt-1 tracking-wider uppercase font-semibold">
                Community Advocates
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Secondary Pathways to Support (3 Bento Cards) */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20 w-full">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-label-sm text-label-sm text-secondary tracking-widest uppercase font-semibold">
            Diverse Solidarities
          </span>
          <h2 className="font-headline-lg text-headline-lg text-primary mt-2 font-bold">
            More Ways to Stand With Us
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-2">
            Financial capital is one pillar; human collaboration, institutional partnership, and amplified
            advocacy are equally transformative.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Card 1: Volunteer */}
          <div className="bg-surface-crisp rounded-xl shadow-[0_4px_20px_-2px_rgba(60,21,123,0.06)] p-8 flex flex-col justify-between hover:shadow-[0_10px_28px_-4px_rgba(60,21,123,0.12)] transition-all border border-muted-border">
            <div>
              <div className="w-12 h-12 rounded-xl bg-secondary-fixed text-primary flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-2xl text-secondary">handshake</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3 font-bold">
                Become a Volunteer
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed mb-6">
                Offer your specialized skills in online mentoring, English language tutoring, digital
                security instruction, or Dari/Pashto translation services.
              </p>
            </div>
            <div>
              <button
                onClick={() => onOpenVolunteer()}
                className="inline-flex items-center gap-1.5 font-label-md text-label-md text-secondary hover:text-primary transition-colors cursor-pointer font-bold"
                type="button"
              >
                <span>Apply to Volunteer</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* Card 2: Corporate Partnership */}
          <div className="bg-surface-crisp rounded-xl shadow-[0_4px_20px_-2px_rgba(60,21,123,0.06)] p-8 flex flex-col justify-between hover:shadow-[0_10px_28px_-4px_rgba(60,21,123,0.12)] transition-all border border-muted-border">
            <div>
              <div className="w-12 h-12 rounded-xl bg-tertiary-fixed text-tertiary flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-2xl text-teal-accent">corporate_fare</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3 font-bold">
                Corporate Partnership
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed mb-6">
                Sponsor entire regional community centers, match employee solidarity giving, donate
                enterprise cloud licenses, or supply hardware cohorts safely.
              </p>
            </div>
            <div>
              <button
                onClick={() => onOpenPartner()}
                className="inline-flex items-center gap-1.5 font-label-md text-label-md text-teal-accent hover:text-tertiary-container transition-colors cursor-pointer font-bold"
                type="button"
              >
                <span>Institutional Dialogue</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* Card 3: Spread the Word */}
          <div className="bg-surface-crisp rounded-xl shadow-[0_4px_20px_-2px_rgba(60,21,123,0.06)] p-8 flex flex-col justify-between hover:shadow-[0_10px_28px_-4px_rgba(60,21,123,0.12)] transition-all border border-muted-border">
            <div>
              <div className="w-12 h-12 rounded-xl bg-surface-container-high text-primary flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-2xl text-primary">campaign</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3 font-bold">
                Spread the Word
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed mb-6">
                Download our verified field advocacy toolkits, host a community film or discussion salon,
                and share authentic Afghan women voices across your networks.
              </p>
            </div>
            <div>
              <button
                onClick={() => onOpenDocument('campaign-kit')}
                className="inline-flex items-center gap-1.5 font-label-md text-label-md text-secondary hover:text-primary transition-colors cursor-pointer font-bold"
                type="button"
              >
                <span>Access Campaign Kit</span>
                <span className="material-symbols-outlined text-[18px]">download</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Hawala & Transparent Auditing Guarantee Banner */}
      <section className="w-full bg-surface-container-low py-12 border-t border-muted-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="bg-surface-crisp rounded-2xl p-8 lg:p-10 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-8 border border-muted-border">
            <div className="flex items-start gap-5">
              <div className="w-14 h-14 rounded-2xl bg-secondary-fixed text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-3xl text-secondary">verified</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                  Independent Fiscal Transparency & Auditing
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1.5 max-w-2xl leading-relaxed">
                  We operate through zero-leakage, dual-custody verification. Annual independent external
                  audit dossiers and itemized provincial ledger statements are accessible to verified
                  institutional donors upon request.
                </p>
              </div>
            </div>
            <div className="shrink-0 flex items-center gap-3 w-full lg:w-auto">
              <button
                onClick={() => onOpenDocument('audit-2023')}
                className="w-full lg:w-auto px-6 py-3 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-label-md text-label-md transition-colors flex items-center justify-center gap-2 cursor-pointer font-semibold border border-muted-border"
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">description</span>
                <span>2023 Financial Audit</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
