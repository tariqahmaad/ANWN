'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useToast } from '@/components/Toast';
import { copyText } from '@/lib/utils';

interface ContactViewProps {
  onNavigate: (path: string) => void;
}

/**
 * Documented sample number (docs/08 O2) — not a verified secure channel.
 * docs/07 §0: no PGP key or Signal fingerprint is published in the prototype.
 */
const PROTOTYPE_PHONE = '+93 700 123 456';

function generateDispatchCode() {
  return `DISPATCH-${Date.now().toString(36).toUpperCase()}`;
}

export default function ContactView({ onNavigate }: ContactViewProps) {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [province, setProvince] = useState('Kabul');
  const [subject, setSubject] = useState('General Institutional Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [dispatchReceipt, setDispatchReceipt] = useState<string>('');

  // Live Afghanistan Time (AFT is UTC+4:30). One update per minute is enough
  // for a clock and avoids a permanent 1s re-render of the whole page on the
  // low-bandwidth phones this site targets.
  const [aftTime, setAftTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kabul',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      };
      setAftTime(new Intl.DateTimeFormat('en-GB', options).format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 60_000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const receiptCode = generateDispatchCode();
    setDispatchReceipt(receiptCode);
    setSubmitted(true);
    showToast(`Secure dispatch submitted! Tracking ID: ${receiptCode}`, 'success', 'verified');
  };

  const handleCopyNumber = async () => {
    // Prototype number only (docs/08 O2): never claim a verified secure channel.
    const copied = await copyText(PROTOTYPE_PHONE);
    showToast(
      copied ? 'Prototype contact number copied — not a verified secure line.' : 'Could not copy the number.',
      copied ? 'success' : 'warning',
      'chat'
    );
  };

  return (
    <div className="flex flex-col w-full bg-background min-h-screen pb-20">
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
            <span className="text-muted-border">/</span>
            <span className="text-primary font-bold">Secure Intake & Contact</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-headline-lg text-primary tracking-tight">
                Secure Intake Portal & Coordinates
              </h1>
              <p className="font-body-lg text-sm sm:text-base text-on-surface-variant max-w-2xl mt-1">
                Reach the Afghanistan National Women&apos;s Network via encrypted channels, provincial
                liaison offices, and confidential intake protocols.
              </p>
            </div>

            {/* Live Kabul Clock */}
            <div className="flex items-center gap-3 bg-surface-container px-4 py-2 rounded-2xl border border-muted-border">
              <span className="material-symbols-outlined text-secondary text-xl">schedule</span>
              <div>
                <span className="text-[10px] text-on-surface-variant font-semibold uppercase block">
                  Kabul HQ Time (AFT UTC+4:30)
                </span>
                <span className="font-mono text-sm font-bold text-primary">
                  {aftTime || 'Loading...'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Form & Hubs Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Form */}
          <div className="lg:col-span-7 bg-surface-crisp rounded-3xl p-6 sm:p-8 shadow-sm border border-muted-border">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                role="status"
                aria-live="polite"
                className="py-12 flex flex-col items-center text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-teal-accent/20 text-tertiary-container flex items-center justify-center">
                  <span aria-hidden="true" className="material-symbols-outlined text-4xl">draft</span>
                </div>
                <h2 className="font-headline-sm text-xl sm:text-2xl text-primary font-bold">
                  Message recorded — prototype demo
                </h2>
                <div className="p-3 bg-surface-container rounded-xl font-mono text-xs font-bold text-secondary border border-muted-border">
                  Reference: {dispatchReceipt}
                </div>
                <p className="font-body-md text-xs sm:text-sm text-on-surface-variant max-w-md">
                  This prototype has no server, so nothing was transmitted. On the live site this message
                  would be encrypted in transit and handled by the intake team. For anything urgent, email{' '}
                  <a href="mailto:info@anwn.af" className="font-semibold text-primary underline underline-offset-2">
                    info@anwn.af
                  </a>{' '}
                  directly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="mt-4 px-6 py-2.5 rounded-full bg-primary text-white text-xs font-bold hover:bg-primary-container transition-colors cursor-pointer min-h-[44px]"
                >
                  Write another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="font-headline-sm text-lg sm:text-xl text-primary font-bold">
                    Send a message
                  </h2>
                  <p className="font-body-sm text-xs text-on-surface-variant mt-1">
                    Prototype form: submissions stay in this browser and are not delivered. Please do not
                    enter sensitive personal details here.
                  </p>
                </div>

                {/* Sensitive-Request Notice */}
                <div className="p-4 rounded-2xl bg-secondary-fixed/20 border border-secondary-fixed/40 text-primary text-xs leading-relaxed flex items-start gap-3">
                  <span aria-hidden="true" className="material-symbols-outlined text-secondary text-xl shrink-0 mt-0.5">
                    security
                  </span>
                  <div>
                    <strong className="block font-semibold mb-0.5">Notice on urgent protective assistance:</strong>
                    This form is intended for general institutional, academic, and media inquiries only.
                    If you are an at-risk woman seeking urgent emergency protection or legal defense, do <strong>NOT</strong> transmit sensitive personal identity details over open web channels. Email{' '}
                    <a href="mailto:info@anwn.af" className="font-semibold underline underline-offset-2">
                      info@anwn.af
                    </a>{' '}
                    and ask the intake team for the current secure-channel instructions. No verified encrypted
                    channel or safety number is published on this prototype.
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs text-primary mb-1 font-semibold">
                      Your Name or Pseudonym *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      type="text"
                      required
                      placeholder="e.g. Fatima or Institutional Delegate"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-surface-container text-sm text-primary focus:outline-none focus:ring-2 focus:ring-secondary/40 border border-muted-border font-medium"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs text-primary mb-1 font-semibold">
                      Contact Email or Secure Channel *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      autoComplete="email"
                      type="email"
                      required
                      placeholder="contact@proton.me or org email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-surface-container text-sm text-primary focus:outline-none focus:ring-2 focus:ring-secondary/40 border border-muted-border font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-province" className="block text-xs text-primary mb-1 font-semibold">
                      Affiliated Province / Region
                    </label>
                    <select
                      id="contact-province"
                      name="province"
                      value={province}
                      onChange={(e) => setProvince(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-surface-container text-sm text-primary focus:outline-none focus:ring-2 focus:ring-secondary/40 border border-muted-border font-medium"
                    >
                      <option value="Kabul">Kabul & Central Zone</option>
                      <option value="Balkh">Balkh & Northern Corridors</option>
                      <option value="Herat">Herat & Western Hubs</option>
                      <option value="Kandahar">Kandahar & Southern Valleys</option>
                      <option value="Nangarhar">Nangarhar & Eastern Highlands</option>
                      <option value="International">International / Diaspora Ally</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="block text-xs text-primary mb-1 font-semibold">
                      Inquiry Nature
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-surface-container text-sm text-primary focus:outline-none focus:ring-2 focus:ring-secondary/40 border border-muted-border font-medium"
                    >
                      <option value="General Institutional Inquiry">General Institutional Inquiry</option>
                      <option value="Grant & Funding Partnership">Grant & Funding Partnership</option>
                      <option value="Human Rights Case Documentation">Human Rights Case Documentation</option>
                      <option value="Academic Curriculum Collaboration">Academic Curriculum Collaboration</option>
                      <option value="Media & Press Verification">Media & Press Verification</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs text-primary mb-1 font-semibold">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Provide details regarding your proposal, situational briefing, or inquiry..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-surface-container text-sm text-primary focus:outline-none focus:ring-2 focus:ring-secondary/40 border border-muted-border resize-none font-medium"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-full bg-primary hover:bg-primary-container text-white text-xs font-bold shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 min-h-[44px]"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-base">send</span>
                  <span>Send message (demo)</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Contact Details & Hubs */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-surface-crisp rounded-3xl p-6 sm:p-7 shadow-sm border border-muted-border flex flex-col gap-4">
              <h2 className="font-headline-sm text-base sm:text-lg text-primary font-bold">
                Direct Communication Coordinates
              </h2>
              <p className="text-[11px] text-on-surface-variant leading-relaxed">
                Prototype details: the final hotline, encryption keys and secure-channel safety numbers are
                issued by the client before launch. The number below is the documented sample, not a live line.
              </p>

              <div className="space-y-4 pt-1">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-secondary-fixed/40 text-primary flex items-center justify-center shrink-0">
                    <span aria-hidden="true" className="material-symbols-outlined text-xl text-secondary">call</span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-on-surface-variant font-semibold uppercase">
                      Direct Voice Hotline
                    </span>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <a
                        href={`tel:${PROTOTYPE_PHONE.replace(/\s/g, '')}`}
                        className="text-sm text-primary font-bold hover:text-secondary"
                      >
                        {PROTOTYPE_PHONE}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyNumber}
                        className="inline-flex min-h-[44px] items-center text-[11px] text-secondary font-bold underline underline-offset-2 hover:text-primary cursor-pointer"
                      >
                        Copy number
                      </button>
                    </div>
                    <span className="block text-[11px] text-on-surface-variant">
                      Sat–Thu 08:00 – 17:00 AFT · prototype placeholder (O2) — not a live line
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-secondary-fixed/40 text-primary flex items-center justify-center shrink-0">
                    <span aria-hidden="true" className="material-symbols-outlined text-xl text-secondary">mail</span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-on-surface-variant font-semibold uppercase">
                      Official Institutional Email
                    </span>
                    <a
                      href="mailto:info@anwn.af"
                      className="text-sm text-primary font-bold hover:text-secondary"
                    >
                      info@anwn.af
                    </a>
                    <span className="block text-[11px] text-on-surface-variant">
                      General and institutional inquiries
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-secondary-fixed/40 text-primary flex items-center justify-center shrink-0">
                    <span aria-hidden="true" className="material-symbols-outlined text-xl text-secondary">key</span>
                  </div>
                  <div className="w-full">
                    <span className="block text-[11px] text-on-surface-variant font-semibold uppercase">
                      PGP Public Key
                    </span>
                    <a
                      href="mailto:info@anwn.af?subject=PGP%20public%20key%20request"
                      className="text-sm text-primary font-bold hover:text-secondary"
                    >
                      Request the current key
                    </a>
                    <span className="block text-[11px] text-on-surface-variant">
                      No key is published in this prototype; keys are issued on request and rotated quarterly.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Safety Protocol Advisory */}
            <div className="bg-primary text-white rounded-3xl p-6 sm:p-7 shadow-lg flex flex-col gap-3">
              <div className="flex items-center gap-2 text-mint-soft">
                <span className="material-symbols-outlined text-xl">shield</span>
                <span className="text-xs tracking-wider uppercase font-bold">
                  Operational Security Protocol
                </span>
              </div>
              <p className="text-xs text-white/80 leading-relaxed">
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
