'use client';

import React from 'react';
import { PARTNERS_DATA, Partner } from '@/lib/data';
import DonorValueSection from '@/components/sections/DonorValueSection';
import SecurityPrivacySection from '@/components/sections/SecurityPrivacySection';

interface PartnersViewProps {
  onNavigate: (path: string) => void;
  onOpenPartner: () => void;
}

export default function PartnersView({ onNavigate, onOpenPartner }: PartnersViewProps) {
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
            <span className="text-surface font-semibold">Partners & Donors</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet/30 border border-violet-glow/40 text-mint text-xs font-semibold uppercase tracking-wider mb-3">
                <span className="material-symbols-outlined text-[15px]">handshake</span>
                Institutional Solidarity & Global Alliances (FR-46)
              </div>
              <h1 className="font-display text-display-hero text-3xl md:text-5xl font-bold tracking-tight text-surface">
                Our Strategic Allies & Partners
              </h1>
              <p className="font-body-md text-surface-variant max-w-2xl mt-3 text-base md:text-lg leading-relaxed">
                We collaborate with multilateral agencies, registered 501(c)(3) fiscal sponsors, humanitarian
                networks, and diaspora tech collectives to deliver verifiable, sanctions-compliant assistance.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenPartner}
              className="px-6 py-3 rounded-md bg-teal-strong hover:bg-teal text-white font-label-md text-sm font-bold shadow-level-2 flex items-center gap-2 self-start md:self-auto cursor-pointer transition-all"
            >
              <span className="material-symbols-outlined text-[18px]">verified</span>
              Become an Institutional Partner
            </button>
          </div>
        </div>
      </section>

      {/* Compliance & Fiscal Sponsor Transparency Banner (O4 & O14) */}
      <section className="bg-surface-container border-b border-muted-border py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-secondary">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-teal text-[18px]">shield</span>
            <span>
              <strong>Compliance & Governance Notice:</strong> In accordance with our safety policy (Open Item O4),
              all partner listings follow a verified text-first model with full OFAC humanitarian general license screening.
            </span>
          </div>
          <span className="font-mono text-[11px] bg-surface px-2.5 py-1 rounded border border-muted-border">
            Fiscal Sponsor: AWEHA 501(c)(3)
          </span>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PARTNERS_DATA.map((partner: Partner) => (
            <div
              key={partner.id}
              className="bg-surface rounded-xl border border-muted-border p-6 shadow-level-1 hover:shadow-level-2 hover:-translate-y-1 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-2.5 py-1 rounded-md bg-primary-container text-primary-fixed font-mono text-[10px] font-bold tracking-wider uppercase">
                    {partner.logoText}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-teal text-[10px] font-semibold">
                    {partner.tier}
                  </span>
                </div>

                <h3 className="font-headline-sm text-lg font-bold text-ink mb-2">
                  {partner.name}
                </h3>

                <p className="text-xs text-ink-secondary leading-relaxed mb-4">
                  {partner.description}
                </p>
              </div>

              <div className="pt-4 border-t border-muted-border flex items-center justify-between text-xs">
                <span className="text-ink-secondary flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">location_on</span>
                  {partner.location}
                </span>
                <span className="text-primary font-semibold">{partner.scope}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DIRECTIVE 04 — STRUCTURED PARTNERSHIP TIERS (consistent sponsorship ladder) */}
      <DonorValueSection variant="tiers" onNavigate={onNavigate} onOpenPartner={onOpenPartner} />

      {/* Partnership Model Blueprint */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-16">
        <div className="bg-primary rounded-2xl p-8 md:p-12 text-surface relative overflow-hidden shadow-level-3">
          <div className="relative z-10 max-w-3xl">
            <span className="px-3 py-1 rounded-full bg-violet/40 text-mint text-xs font-semibold uppercase tracking-wider">
              Strategic Collaboration Tracks
            </span>
            <h2 className="font-display text-2xl md:text-4xl font-bold mt-3 mb-4">
              How International Alliances Work With ANWN
            </h2>
            <p className="text-sm md:text-base text-surface-variant leading-relaxed mb-8">
              We provide verifiable, on-the-ground infrastructure with zero intermediary dissipation.
              Institutional partners can co-sponsor Track 2 cohorts, supply enterprise software licenses, or
              engage our provincial research pods for human rights monitoring.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-4 rounded-xl bg-primary-container/80 border border-violet/30">
                <span className="material-symbols-outlined text-mint text-2xl mb-2">groups</span>
                <h4 className="font-bold text-sm mb-1">Cohort Co-Sponsorship</h4>
                <p className="text-xs text-surface-variant">
                  Fund discrete 25-woman cohorts in digital freelancing (M1) or tailoring cooperatives (M3).
                </p>
              </div>

              <div className="p-4 rounded-xl bg-primary-container/80 border border-violet/30">
                <span className="material-symbols-outlined text-mint text-2xl mb-2">terminal</span>
                <h4 className="font-bold text-sm mb-1">Contract B2B Pipeline</h4>
                <p className="text-xs text-surface-variant">
                  Provide translation, transcription, or design subcontracts to graduated female fellows.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-primary-container/80 border border-violet/30">
                <span className="material-symbols-outlined text-mint text-2xl mb-2">policy</span>
                <h4 className="font-bold text-sm mb-1">Human Rights Evidence</h4>
                <p className="text-xs text-surface-variant">
                  Access peer-reviewed provincial reports for multilateral briefings and diplomatic advocacy.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={onOpenPartner}
                className="px-6 py-2.5 rounded-md bg-teal-strong hover:bg-teal text-white text-xs font-bold cursor-pointer"
              >
                Submit Alliance Proposal
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-6 py-2.5 rounded-md border border-surface/40 hover:bg-surface/10 text-surface text-xs font-semibold cursor-pointer"
              >
                Direct Diplomatic Inquiries
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* DIRECTIVE 03 — SECURITY & PRIVACY OVERVIEW (institutional due diligence) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-12">
        <SecurityPrivacySection variant="compact" />
      </div>
    </div>
  );
}
