'use client';

import React from 'react';
import { PARTNERS_DATA, type Partner } from '@/lib/data';
import DonorValueSection from '@/components/sections/DonorValueSection';
import SecurityPrivacySection from '@/components/sections/SecurityPrivacySection';

interface PartnersViewProps {
  onNavigate: (path: string) => void;
  onOpenPartner: () => void;
  onOpenDocument: (docType: string) => void;
}

export default function PartnersView({
  onNavigate,
  onOpenPartner,
  onOpenDocument,
}: PartnersViewProps) {
  return (
    <div className="w-full pb-20">
      {/* Title Strip — same dark hero family as Programs / Donate / Stories */}
      <section className="bg-primary text-surface py-12 md:py-16 border-b border-primary-container">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-primary-fixed-dim font-label-sm text-xs mb-3">
            <button
              onClick={() => onNavigate('home')}
              className="hover:text-surface transition-colors cursor-pointer"
              type="button"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-surface font-semibold">
              Partners &amp; Donors
            </span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container border border-secondary/40 text-mint-soft font-label-sm uppercase tracking-wider mb-3">
                <span aria-hidden="true" className="material-symbols-outlined text-[15px]">
                  handshake
                </span>
                Institutional Solidarity &amp; Global Alliances
              </div>
              <h1 className="font-headline-lg text-surface tracking-tight break-words">
                Our Strategic Allies &amp; Partners
              </h1>
              <p className="font-body-md text-surface-variant max-w-2xl mt-3 text-base md:text-lg leading-relaxed">
                We collaborate with multilateral agencies, registered 501(c)(3) fiscal sponsors, humanitarian
                networks, and diaspora tech collectives to deliver verifiable, sanctions-compliant assistance.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenPartner}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-surface-crisp text-primary hover:bg-surface-container font-label-md text-sm font-bold shadow-lg transition-all self-start md:self-auto cursor-pointer shrink-0"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
                verified
              </span>
              Become an Institutional Partner
            </button>
          </div>
        </div>
      </section>

      {/* Compliance & Fiscal Sponsor Transparency Banner */}
      <section className="bg-surface-container border-b border-muted-border py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-on-surface-variant">
          <div className="flex items-start gap-2">
            <span aria-hidden="true" className="material-symbols-outlined text-tertiary-container text-[18px] mt-0.5 shrink-0">
              shield
            </span>
            <span>
              <strong className="text-on-surface">Compliance &amp; governance:</strong> partner listings follow a
              text-first model with no third-party logos. Formal agreements, screening records, and audit trails
              are shared with institutional donors during due diligence.
            </span>
          </div>
          <span className="font-label-sm text-[11px] bg-surface-crisp px-2.5 py-1 rounded-full border border-muted-border whitespace-nowrap">
            Fiscal sponsor: AWEHA 501(c)(3)
          </span>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-12">
        <h2 className="font-headline-md text-primary mb-6">Institutional Portfolio</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PARTNERS_DATA.map((partner: Partner) => (
            <article
              key={partner.id}
              className="bg-surface-crisp rounded-3xl border border-muted-border p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="px-2.5 py-1 rounded-full bg-primary-container text-surface-crisp font-label-sm text-[10px] font-bold tracking-wider uppercase">
                    {partner.logoText}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-tertiary-container text-[10px] font-semibold">
                    {partner.tier}
                  </span>
                </div>

                <h3 className="font-headline-sm text-lg text-on-surface mb-2">{partner.name}</h3>

                <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
                  {partner.description}
                </p>
              </div>

              <div className="pt-4 border-t border-muted-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <span className="text-on-surface-variant flex items-center gap-1">
                  <span aria-hidden="true" className="material-symbols-outlined text-[14px]">
                    location_on
                  </span>
                  {partner.location}
                </span>
                <span className="text-primary font-semibold">{partner.scope}</span>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-[11px] text-on-surface-variant leading-relaxed max-w-3xl">
          Prototype note: this portfolio is illustrative. Named alliances and fiscal-sponsor arrangements are
          disclosed only once a signed agreement is in place.
        </p>
      </section>

      {/* DIRECTIVE 04 — STRUCTURED PARTNERSHIP TIERS (consistent sponsorship ladder) */}
      <DonorValueSection variant="tiers" onNavigate={onNavigate} onOpenPartner={onOpenPartner} />

      {/* Partnership Model Blueprint */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-16">
        <div className="bg-feather-plume rounded-3xl p-8 md:p-12 text-surface relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-3xl">
            <span className="inline-flex px-3 py-1 rounded-full bg-surface-crisp/15 border border-white/20 text-mint-soft font-label-sm uppercase tracking-wider">
              Strategic Collaboration Tracks
            </span>
            <h2 className="font-headline-md text-surface-crisp mt-3 mb-4">How International Alliances Work With ANWN</h2>
            <p className="text-sm md:text-base text-surface-variant leading-relaxed mb-8">
              We provide verifiable, on-the-ground infrastructure with escrowed, traceable disbursement.
              Institutional partners can co-sponsor Track 2 cohorts, supply enterprise software licences, or
              engage our provincial research pods for human rights monitoring.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-4 rounded-2xl bg-primary-container/80 border border-secondary/30">
                <span aria-hidden="true" className="material-symbols-outlined text-mint-soft text-2xl mb-2">
                  groups
                </span>
                <h3 className="font-bold text-sm mb-1 text-surface-crisp">Cohort Co-Sponsorship</h3>
                <p className="text-xs text-surface-variant">
                  Fund discrete 25-woman cohorts in digital freelancing (M1) or tailoring cooperatives (M3).
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-primary-container/80 border border-secondary/30">
                <span aria-hidden="true" className="material-symbols-outlined text-mint-soft text-2xl mb-2">
                  terminal
                </span>
                <h3 className="font-bold text-sm mb-1 text-surface-crisp">Contract B2B Pipeline</h3>
                <p className="text-xs text-surface-variant">
                  Provide translation, transcription, or design subcontracts to graduated fellows.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-primary-container/80 border border-secondary/30">
                <span aria-hidden="true" className="material-symbols-outlined text-mint-soft text-2xl mb-2">
                  policy
                </span>
                <h3 className="font-bold text-sm mb-1 text-surface-crisp">Human Rights Evidence</h3>
                <p className="text-xs text-surface-variant">
                  Access peer-reviewed provincial reports for multilateral briefings and diplomatic advocacy.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={onOpenPartner}
                className="px-6 py-2.5 rounded-full bg-surface-crisp text-primary hover:bg-surface-container text-xs font-bold cursor-pointer transition-colors"
              >
                Submit Alliance Proposal
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-6 py-2.5 rounded-full border border-surface/40 hover:bg-surface/10 text-surface text-xs font-semibold cursor-pointer transition-colors"
              >
                Direct Diplomatic Inquiries
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* DIRECTIVE 03 — SECURITY & PRIVACY OVERVIEW (institutional due diligence) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-12">
        <SecurityPrivacySection variant="compact" onOpenDocument={onOpenDocument} />
      </div>
    </div>
  );
}
