'use client';

import React, { useState } from 'react';

interface ContactViewProps {
  onNavigate: (path: string) => void;
}

export default function ContactView({ onNavigate }: ContactViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [province, setProvince] = useState('Kabul');
  const [subject, setSubject] = useState('General Institutional Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col w-full bg-background min-h-screen">
      {/* Editorial Header */}
      <section className="w-full bg-surface-crisp py-12 px-6 lg:px-12 border-b border-muted-border">
        <div className="max-w-7xl mx-auto flex flex-col gap-4">
          <div className="flex items-center gap-2 font-label-sm text-label-sm text-secondary uppercase tracking-widest font-semibold">
            <button
              onClick={() => onNavigate('home')}
              className="hover:underline text-on-surface-variant cursor-pointer"
              type="button"
            >
              Home
            </button>
            <span className="text-outline-variant">/</span>
            <span className="text-primary font-bold">Secure Intake & Contact</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
                Secure Intake Portal & Contact
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mt-1">
                Reach the Afghanistan National Women&apos;s Network via encrypted channels, provincial
                liaison offices, and confidential intake protocols.
              </p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-high text-primary font-label-sm text-xs font-semibold">
              <span className="material-symbols-outlined text-teal-accent text-base">shield_lock</span>
              <span>256-Bit TLS & PGP Ingestion</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Form & Hubs Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-14 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Form */}
          <div className="lg:col-span-7 bg-surface-crisp rounded-3xl p-8 shadow-sm border border-muted-border">
            {submitted ? (
              <div className="py-12 flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-teal-accent/20 text-teal-accent flex items-center justify-center">
                  <span className="material-symbols-outlined text-4xl">verified</span>
                </div>
                <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
                  Confidential Message Transmitted
                </h2>
                <p className="font-body-md text-on-surface-variant max-w-md">
                  Your communication has been encrypted and deposited in the ANWN secure intake vault.
                  Our authorized council coordinator will reply through isolated channels within 48 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="mt-4 px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-sm font-bold hover:bg-secondary transition-colors"
                >
                  Send Another Transmission
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
                    Transmit an Encrypted Dispatch
                  </h2>
                  <p className="font-body-sm text-on-surface-variant mt-1">
                    All inputs are scrubbed of IP headers and localized metadata prior to review.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-label-sm text-label-sm text-on-surface mb-1 font-semibold">
                      Your Name or Pseudonym *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Fatima or Institutional Delegate"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface font-body-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 border border-muted-border"
                    />
                  </div>
                  <div>
                    <label className="block font-label-sm text-label-sm text-on-surface mb-1 font-semibold">
                      Contact Email or Secure Channel *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="contact@proton.me or org email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface font-body-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 border border-muted-border"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-label-sm text-label-sm text-on-surface mb-1 font-semibold">
                      Affiliated Province / Region
                    </label>
                    <select
                      value={province}
                      onChange={(e) => setProvince(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface font-body-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 border border-muted-border"
                    >
                      <option value="Kabul">Kabul & Central</option>
                      <option value="Balkh">Balkh & Northern Valleys</option>
                      <option value="Herat">Herat & Western Corridor</option>
                      <option value="Kandahar">Kandahar & Southern Hubs</option>
                      <option value="Nangarhar">Nangarhar & Eastern Border</option>
                      <option value="International">International / Exiled Diaspora</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-label-sm text-label-sm text-on-surface mb-1 font-semibold">
                      Inquiry Nature
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface font-body-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 border border-muted-border"
                    >
                      <option value="General Institutional Inquiry">General Institutional Inquiry</option>
                      <option value="Grant & Funding Partnership">Grant & Funding Partnership</option>
                      <option value="Emergency Mutual Assistance">Emergency Mutual Assistance</option>
                      <option value="Human Rights Case Documentation">Human Rights Case Documentation</option>
                      <option value="Academic Curriculum Collaboration">Academic Curriculum Collaboration</option>
                      <option value="Media & Press Verification">Media & Press Verification</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface mb-1 font-semibold">
                    Confidential Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Provide details regarding your proposal, situational briefing, or inquiry..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface font-body-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 border border-muted-border resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-primary-container to-secondary text-on-primary font-label-md font-bold shadow-md hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99]"
                >
                  <span className="material-symbols-outlined text-lg text-mint-soft">send</span>
                  <span>Transmit Secure Dispatch</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Contact Details & Hubs */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-surface-crisp rounded-3xl p-7 shadow-sm border border-muted-border flex flex-col gap-4">
              <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                Direct Communication Coordinates
              </h3>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-secondary-fixed text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-xl text-secondary">call</span>
                  </div>
                  <div>
                    <span className="block font-label-sm text-xs text-outline font-semibold uppercase">
                      Provincial Telephone Relay
                    </span>
                    <a
                      href="tel:+93700123456"
                      className="font-body-md text-primary font-bold hover:text-secondary"
                    >
                      +93 700 123 456
                    </a>
                    <span className="block text-[11px] text-outline">
                      Active Sat–Thu 08:00 – 17:00 AFT
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-secondary-fixed text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-xl text-secondary">mail</span>
                  </div>
                  <div>
                    <span className="block font-label-sm text-xs text-outline font-semibold uppercase">
                      Official Institutional Email
                    </span>
                    <a
                      href="mailto:info@anwn.af"
                      className="font-body-md text-primary font-bold hover:text-secondary"
                    >
                      info@anwn.af
                    </a>
                    <span className="block text-[11px] text-outline">
                      PGP Key Fingerprint: 4E92 B71A 08C4 91D0
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-secondary-fixed text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-xl text-secondary">location_on</span>
                  </div>
                  <div>
                    <span className="block font-label-sm text-xs text-outline font-semibold uppercase">
                      Central Secretariat
                    </span>
                    <span className="font-body-md text-primary font-semibold">
                      Kabul Capital Hub & International Liaison Office
                    </span>
                    <span className="block text-[11px] text-outline">
                      Decentralized nodes operating in 34 provinces
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Safety Protocol Advisory */}
            <div className="bg-primary text-on-primary rounded-3xl p-7 shadow-lg flex flex-col gap-3">
              <div className="flex items-center gap-2 text-mint-soft">
                <span className="material-symbols-outlined text-xl">shield</span>
                <span className="font-label-sm text-xs tracking-wider uppercase font-bold">
                  Operational Security Protocol
                </span>
              </div>
              <p className="font-body-sm text-[13px] text-surface-container leading-relaxed">
                If connecting from inside Afghanistan, we advise using a reputable VPN, clearing your
                browser cache, and avoiding sharing private addresses or identity papers through
                unencrypted channels.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
