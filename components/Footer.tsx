'use client';

import React, { useState } from 'react';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenDocument: (docType: string) => void;
}

export default function Footer({ onNavigate, onOpenDocument }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="w-full bg-primary-container text-surface-container-high relative overflow-hidden border-t border-primary/50">
      {/* Subtle organic light plume */}
      <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-secondary/10 blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Info */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-mint-soft shadow-inner">
                <span className="material-symbols-outlined text-2xl">diversity_3</span>
              </div>
              <div>
                <div className="font-headline-sm text-headline-sm text-surface font-bold tracking-tight">
                  ANWN
                </div>
                <div className="font-label-sm text-label-sm text-primary-fixed-dim">
                  Afghanistan National Women&apos;s Network
                </div>
                <div className="font-label-sm text-[12px] text-mint-soft/80 mt-0.5" dir="rtl">
                  افغانستان اومن نیشنل نیتورک
                </div>
              </div>
            </div>

            <p className="font-body-sm text-body-sm text-surface-variant/80 leading-relaxed">
              Advancing civic advocacy, constitutional rights, educational access, and grassroots
              leadership across provincial networks. Dignified, independent, and dedicated to sovereign
              equity.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/80 self-start border border-mint-soft/30">
              <span className="material-symbols-outlined text-mint-soft text-[16px]">verified</span>
              <span className="font-label-sm text-[11px] text-surface font-medium">
                Officially Verified Civil Society NGO
              </span>
            </div>
          </div>

          {/* Initiatives Links */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <span className="font-label-md text-label-md text-surface tracking-wider uppercase font-semibold">
              Initiatives
            </span>
            <div className="flex flex-col gap-2 font-body-sm text-body-sm">
              <button
                onClick={() => onNavigate('programs')}
                className="text-left hover:text-mint-soft transition-colors cursor-pointer"
                type="button"
              >
                Legal Advocacy
              </button>
              <button
                onClick={() => onNavigate('programs')}
                className="text-left hover:text-mint-soft transition-colors cursor-pointer"
                type="button"
              >
                Safe Education Hubs
              </button>
              <button
                onClick={() => onNavigate('programs')}
                className="text-left hover:text-mint-soft transition-colors cursor-pointer"
                type="button"
              >
                Livelihoods & Guilds
              </button>
              <button
                onClick={() => onNavigate('donate')}
                className="text-left hover:text-mint-soft transition-colors cursor-pointer"
                type="button"
              >
                Emergency Solidarity
              </button>
              <button
                onClick={() => onNavigate('resources')}
                className="text-left hover:text-mint-soft transition-colors cursor-pointer"
                type="button"
              >
                Human Rights Dossiers
              </button>
            </div>
          </div>

          {/* Organization Links */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <span className="font-label-md text-label-md text-surface tracking-wider uppercase font-semibold">
              Organization
            </span>
            <div className="flex flex-col gap-2 font-body-sm text-body-sm">
              <button
                onClick={() => onNavigate('about-us')}
                className="text-left hover:text-mint-soft transition-colors cursor-pointer"
                type="button"
              >
                Our Mandate
              </button>
              <button
                onClick={() => onNavigate('stories')}
                className="text-left hover:text-mint-soft transition-colors cursor-pointer text-mint-soft font-semibold"
                type="button"
              >
                Success Stories (FR-36)
              </button>
              <button
                onClick={() => onNavigate('partners')}
                className="text-left hover:text-mint-soft transition-colors cursor-pointer"
                type="button"
              >
                Partners & Donors
              </button>
              <button
                onClick={() => onNavigate('about-us')}
                className="text-left hover:text-mint-soft transition-colors cursor-pointer"
                type="button"
              >
                Governing Council
              </button>
              <button
                onClick={() => onNavigate('admin')}
                className="text-left hover:text-mint-soft transition-colors cursor-pointer font-mono text-[11px] text-surface-variant/70"
                type="button"
              >
                Admin CMS Portal
              </button>
            </div>
          </div>

          {/* Solidarity Dispatch */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <span className="font-label-md text-label-md text-surface tracking-wider uppercase font-semibold">
              Solidarity Dispatch
            </span>
            <p className="font-body-sm text-body-sm text-surface-variant/80">
              Receive verified situational reports, field dispatches, and policy analysis directly.
            </p>

            {subscribed ? (
              <div className="bg-primary/80 border border-teal-accent/40 rounded-lg p-3.5 flex items-center gap-2.5 text-mint-soft">
                <span className="material-symbols-outlined text-xl">verified</span>
                <span className="font-body-sm text-[13px] text-surface">
                  Subscription verified. You are connected to encrypted dispatches.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
                <div className="flex items-center rounded-lg bg-surface p-1 shadow-inner focus-within:ring-2 focus-within:ring-mint-soft">
                  <input
                    className="w-full px-3 py-2 bg-transparent text-on-surface font-body-sm text-body-sm placeholder:text-outline focus:outline-none"
                    placeholder="Enter institutional or personal email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button
                    className="bg-secondary text-on-secondary px-4 py-2 rounded-md font-label-sm text-label-sm hover:bg-secondary-container hover:text-on-secondary-container transition-colors flex items-center justify-center cursor-pointer"
                    type="submit"
                    aria-label="Subscribe to Solidarity Dispatch"
                  >
                    <span className="material-symbols-outlined text-[18px]">send</span>
                  </button>
                </div>
                <span className="font-label-sm text-[11px] text-surface-container-high/60">
                  End-to-end encrypted dispatch lists. Zero profiling.
                </span>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal Band */}
        <div className="mt-12 pt-8 border-t border-primary/40 flex flex-col md:flex-row items-center justify-between gap-4 font-body-sm text-body-sm text-surface-variant/70">
          <div>
            © 2024 Afghanistan National Women&apos;s Network (ANWN). All civic rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <button
              onClick={() => onOpenDocument('secure-reporting')}
              className="hover:text-surface transition-colors cursor-pointer"
              type="button"
            >
              Secure Reporting
            </button>
            <button
              onClick={() => onOpenDocument('data-governance')}
              className="hover:text-surface transition-colors cursor-pointer"
              type="button"
            >
              Data Governance
            </button>
            <button
              onClick={() => onOpenDocument('accessibility')}
              className="hover:text-surface transition-colors cursor-pointer"
              type="button"
            >
              Accessibility Standards
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
