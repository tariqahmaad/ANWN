'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { TRANSLATIONS } from '@/lib/data';
import type { Lang } from '@/components/LanguageSwitcher';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenDocument: (docType: string) => void;
  lang?: Lang;
}

export default function Footer({ onNavigate, onOpenDocument, lang = 'en' }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const t = TRANSLATIONS[lang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const initiativeLinks: { label: string; path: string }[] = [
    { label: t.initiativeAdvocacy, path: 'programs' },
    { label: t.initiativeEducation, path: 'programs' },
    { label: t.initiativeLivelihoods, path: 'programs' },
    { label: t.initiativeEmergency, path: 'donate' },
    { label: t.initiativeDossiers, path: 'resources' },
  ];

  const organizationLinks: { label: string; path: string }[] = [
    { label: t.orgMandate, path: 'about-us' },
    { label: t.orgStories, path: 'stories' },
    { label: t.orgPartners, path: 'partners' },
    { label: t.orgCouncil, path: 'about-us' },
  ];

  const legalLinks: { label: string; doc: string }[] = [
    { label: t.footerSecurity, doc: 'security-privacy-overview' },
    { label: t.footerReporting, doc: 'secure-reporting' },
    { label: t.footerGovernance, doc: 'data-governance' },
    { label: t.footerAccessibility, doc: 'accessibility' },
  ];

  return (
    <footer className="w-full bg-primary-container text-surface-container-high relative overflow-hidden border-t border-primary/50">
      {/* Subtle organic light plume */}
      <div
        aria-hidden="true"
        className="absolute -end-20 -bottom-20 w-80 h-80 rounded-full bg-secondary/10 blur-3xl pointer-events-none"
      />
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Info */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full overflow-hidden bg-surface-crisp shrink-0 ring-1 ring-mint-soft/30">
                <Image
                  src="/brand/anwn-logo.jpg"
                  alt="ANWN logo"
                  width={44}
                  height={44}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="font-headline-sm text-headline-sm text-surface font-bold tracking-tight truncate">
                  {t.brandName}
                </div>
                <div className="font-label-sm text-label-sm text-primary-fixed-dim leading-snug">
                  {t.brandSubTitle}
                </div>
                <div className="font-label-sm text-[12px] text-mint-soft/80 mt-0.5" dir="rtl">
                  {t.brandTagline}
                </div>
              </div>
            </div>

            <p className="font-body-sm text-body-sm text-surface-variant/85 leading-relaxed">
              {t.footerAbout}
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/80 self-start border border-mint-soft/30">
              <span aria-hidden="true" className="material-symbols-outlined text-mint-soft text-[16px]">
                verified
              </span>
              <span className="font-label-sm text-[11px] text-surface font-medium">{t.verifiedNgo}</span>
            </div>
          </div>

          {/* Initiatives Links */}
          <nav aria-label={t.footerInitiatives} className="lg:col-span-2 flex flex-col gap-3">
            <span className="font-label-md text-label-md text-surface tracking-wider uppercase font-semibold">
              {t.footerInitiatives}
            </span>
            <div className="flex flex-col gap-2 font-body-sm text-body-sm">
              {initiativeLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => onNavigate(link.path)}
                  className="inline-flex min-h-[44px] items-center text-start text-surface-variant/85 hover:text-mint-soft transition-colors cursor-pointer lg:min-h-0"
                  type="button"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </nav>

          {/* Organization Links */}
          <nav aria-label={t.footerOrganization} className="lg:col-span-2 flex flex-col gap-3">
            <span className="font-label-md text-label-md text-surface tracking-wider uppercase font-semibold">
              {t.footerOrganization}
            </span>
            <div className="flex flex-col gap-2 font-body-sm text-body-sm">
              {organizationLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => onNavigate(link.path)}
                  className="inline-flex min-h-[44px] items-center text-start text-surface-variant/85 hover:text-mint-soft transition-colors cursor-pointer lg:min-h-0"
                  type="button"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </nav>

          {/* Solidarity Dispatch */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <span className="font-label-md text-label-md text-surface tracking-wider uppercase font-semibold">
              {t.footerDispatch}
            </span>
            <p className="font-body-sm text-body-sm text-surface-variant/85">
              {t.newsletterNote}
            </p>

            {subscribed ? (
              <div
                role="status"
                className="bg-primary/80 border border-teal-accent/40 rounded-lg p-3.5 flex items-center gap-2.5 text-mint-soft"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-xl">
                  verified
                </span>
                <span className="font-body-sm text-[13px] text-surface">{t.newsletterSuccess}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
                <label htmlFor="footer-newsletter" className="sr-only">
                  {t.newsletterSubmit}
                </label>
                <div className="flex items-center rounded-lg bg-surface p-1 focus-within:ring-2 focus-within:ring-mint-soft">
                  <input
                    id="footer-newsletter"
                    name="email"
                    autoComplete="email"
                    className="w-full min-w-0 px-3 py-2 bg-transparent text-on-surface font-body-sm text-body-sm placeholder:text-on-surface-variant focus:outline-none"
                    placeholder={t.newsletterPlaceholder}
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button
                    className="min-h-[44px] bg-secondary text-on-secondary px-4 py-2 rounded-md font-label-sm text-label-sm hover:bg-secondary-container hover:text-on-secondary-container transition-colors flex items-center justify-center cursor-pointer"
                    type="submit"
                    aria-label={t.newsletterSubmit}
                    title={t.newsletterSubmit}
                  >
                    <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
                      send
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal Band */}
        <div className="mt-12 pt-8 border-t border-primary/40 flex flex-col lg:flex-row items-center justify-between gap-4 font-body-sm text-body-sm text-surface-variant/75">
          <div className="text-center lg:text-start">{t.copyright.replace('{year}', String(new Date().getFullYear()))}</div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {legalLinks.map((link, index) => (
              <button
                key={link.doc}
                onClick={() => onOpenDocument(link.doc)}
                className={`inline-flex min-h-[44px] items-center hover:text-surface transition-colors cursor-pointer lg:min-h-0 ${
                  index === 0 ? 'font-semibold text-mint-soft' : ''
                }`}
                type="button"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
