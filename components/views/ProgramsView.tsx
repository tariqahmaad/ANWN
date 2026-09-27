'use client';

import React, { useState } from 'react';
import { PROGRAMS_DATA, Program } from '@/lib/data';

interface ProgramsViewProps {
  onNavigate: (path: string) => void;
  onSelectProgram: (programId: string) => void;
  onOpenJoin: () => void;
}

export default function ProgramsView({
  onNavigate,
  onSelectProgram,
  onOpenJoin,
}: ProgramsViewProps) {
  const [filter, setFilter] = useState<string>('all');

  const filteredPrograms = PROGRAMS_DATA.filter((p) => {
    if (filter === 'all') return true;
    return p.category === filter;
  });

  return (
    <div className="flex flex-col w-full">
      {/* Introductory & Breadcrumb Context */}
      <section className="w-full bg-canvas-tinted py-10 lg:py-14 border-b border-muted-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-6">
          {/* Meta Tagline & Bilingual Badge */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary font-label-sm text-label-sm border border-secondary-fixed">
                <span className="material-symbols-outlined text-[15px] text-teal-accent">verified</span>
                <span>Civic Programs Directory 2024–2025</span>
              </span>
              <span className="text-outline/40">•</span>
              <span className="font-label-sm text-label-sm text-outline tracking-wider uppercase font-semibold">
                National Implementation Network
              </span>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-surface-crisp shadow-sm text-on-surface-variant font-label-sm text-label-sm border border-muted-border">
              <span className="material-symbols-outlined text-secondary text-[16px]">public</span>
              <span dir="rtl" className="font-semibold">افغانستان اومن نیشنل نیتورک</span>
            </div>
          </div>

          {/* Main Headline Block */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-4">
            <div className="max-w-3xl flex flex-col gap-3">
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
                Our Programs
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                We implement community-driven programs that empower women, strengthen voices, and build
                sustainable futures across Afghanistan.
              </p>
            </div>

            {/* Quick Summary Stats Metric Chip */}
            <div className="flex items-center gap-6 p-4 rounded-xl bg-surface-crisp shadow-sm border border-muted-border">
              <div className="flex flex-col">
                <span className="font-stat-counter text-stat-counter text-primary leading-none font-bold">
                  34
                </span>
                <span className="font-label-sm text-[11px] text-outline uppercase tracking-wider mt-1 font-semibold">
                  Provinces Reached
                </span>
              </div>
              <div className="w-px h-10 bg-muted-border" />
              <div className="flex flex-col">
                <span className="font-stat-counter text-stat-counter text-secondary leading-none font-bold">
                  12.5k+
                </span>
                <span className="font-label-sm text-[11px] text-outline uppercase tracking-wider mt-1 font-semibold">
                  Women Supported
                </span>
              </div>
            </div>
          </div>

          {/* Filter Tabs Navigation */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none pt-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-full font-label-md text-label-md transition-all whitespace-nowrap cursor-pointer ${
                filter === 'all'
                  ? 'bg-primary text-on-primary shadow-sm font-bold'
                  : 'bg-surface-crisp text-on-surface-variant hover:text-primary hover:bg-surface-container border border-muted-border'
              }`}
              type="button"
            >
              All Initiatives
            </button>
            <button
              onClick={() => setFilter('leadership')}
              className={`px-4 py-2 rounded-full font-label-md text-label-md transition-all whitespace-nowrap cursor-pointer ${
                filter === 'leadership'
                  ? 'bg-primary text-on-primary shadow-sm font-bold'
                  : 'bg-surface-crisp text-on-surface-variant hover:text-primary hover:bg-surface-container border border-muted-border'
              }`}
              type="button"
            >
              Civic & Leadership
            </button>
            <button
              onClick={() => setFilter('economic')}
              className={`px-4 py-2 rounded-full font-label-md text-label-md transition-all whitespace-nowrap cursor-pointer ${
                filter === 'economic'
                  ? 'bg-primary text-on-primary shadow-sm font-bold'
                  : 'bg-surface-crisp text-on-surface-variant hover:text-primary hover:bg-surface-container border border-muted-border'
              }`}
              type="button"
            >
              Economic Empowerment
            </button>
            <button
              onClick={() => setFilter('education')}
              className={`px-4 py-2 rounded-full font-label-md text-label-md transition-all whitespace-nowrap cursor-pointer ${
                filter === 'education'
                  ? 'bg-primary text-on-primary shadow-sm font-bold'
                  : 'bg-surface-crisp text-on-surface-variant hover:text-primary hover:bg-surface-container border border-muted-border'
              }`}
              type="button"
            >
              Education & Tech
            </button>
            <button
              onClick={() => setFilter('policy')}
              className={`px-4 py-2 rounded-full font-label-md text-label-md transition-all whitespace-nowrap cursor-pointer ${
                filter === 'policy'
                  ? 'bg-primary text-on-primary shadow-sm font-bold'
                  : 'bg-surface-crisp text-on-surface-variant hover:text-primary hover:bg-surface-container border border-muted-border'
              }`}
              type="button"
            >
              Legal & Policy
            </button>
            <button
              onClick={() => setFilter('marketing')}
              className={`px-4 py-2 rounded-full font-label-md text-label-md transition-all whitespace-nowrap cursor-pointer ${
                filter === 'marketing'
                  ? 'bg-primary text-on-primary shadow-sm font-bold'
                  : 'bg-surface-crisp text-on-surface-variant hover:text-primary hover:bg-surface-container border border-muted-border'
              }`}
              type="button"
            >
              Business Marketing (بازاریابي د سوداګرۍ لپاره)
            </button>
          </div>
        </div>
      </section>

      {/* 6-Card Program Grid Section */}
      <section className="w-full bg-background py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPrograms.map((prog) => (
              <article
                key={prog.id}
                className="group flex flex-col bg-surface-crisp rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-muted-border"
              >
                <div className="relative w-full h-56 overflow-hidden bg-surface-container">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt={prog.title}
                    src={prog.image}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <span className="w-9 h-9 rounded-full bg-surface-crisp/95 backdrop-blur-md flex items-center justify-center text-primary shadow-md">
                      <span className="material-symbols-outlined text-[20px]">
                        {prog.category === 'education'
                          ? 'laptop_mac'
                          : prog.category === 'policy'
                          ? 'gavel'
                          : prog.category === 'economic'
                          ? 'storefront'
                          : prog.category === 'marketing'
                          ? 'hub'
                          : 'groups'}
                      </span>
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-primary/90 backdrop-blur-md text-on-primary font-label-sm text-[11px] tracking-wide font-semibold">
                      {prog.categoryLabel}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between gap-6">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="font-label-sm text-label-sm text-secondary font-semibold uppercase tracking-wider">
                        {prog.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 font-label-sm text-[12px] text-outline font-semibold">
                        <span className="material-symbols-outlined text-[15px] text-teal-accent">
                          {prog.statsIcon}
                        </span>
                        {prog.stats}
                      </span>
                    </div>

                    <h2
                      onClick={() => onSelectProgram(prog.id)}
                      className="font-headline-md text-headline-md text-primary group-hover:text-secondary transition-colors cursor-pointer font-bold leading-snug"
                    >
                      {prog.title}
                    </h2>

                    <p className="font-body-sm text-[12px] text-secondary font-semibold" dir="rtl">
                      {prog.titleDari}
                    </p>

                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed text-[14px]">
                      {prog.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 bg-surface-container-low -mx-6 -mb-6 px-6 py-4 border-t border-muted-border/60">
                    <button
                      onClick={() => onSelectProgram(prog.id)}
                      className="inline-flex items-center gap-1.5 font-label-md text-label-md text-primary font-semibold hover:text-secondary transition-colors cursor-pointer"
                      type="button"
                    >
                      <span>Learn More</span>
                      <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                        arrow_forward
                      </span>
                    </button>
                    <span className="font-label-sm text-[11px] text-outline font-medium">
                      {prog.location}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Callout Banner matching mockup */}
      <section className="w-full bg-primary-container text-on-primary py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-2 max-w-2xl text-center md:text-left">
            <h2 className="font-headline-lg text-headline-lg text-surface tracking-tight font-bold">
              Be a Leader. Inspire Change.
            </h2>
            <p className="font-body-md text-body-md text-surface-container-high/90">
              Join our active programs and make a tangible difference across communities in
              Afghanistan.
            </p>
          </div>
          <div className="flex items-center gap-4 flex-shrink-0">
            <button
              onClick={() => onOpenJoin()}
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-surface-crisp text-primary font-label-md text-label-md font-bold hover:bg-surface hover:text-secondary shadow-lg hover:shadow-xl transition-all cursor-pointer hover:scale-105 active:scale-95"
              type="button"
            >
              Join Us Today
            </button>
          </div>
        </div>
      </section>

      {/* Strategic Focus Pillars Ribbon (from mockup footer block) */}
      <section className="w-full bg-canvas-tinted py-14 lg:py-16 border-t border-muted-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-10">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-2">
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-semibold">
              Institutional Alignment
            </span>
            <h3 className="font-headline-md text-headline-md text-primary font-bold">
              Strategic Focus Pillars
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Pillar 1 */}
            <div className="flex flex-col items-center text-center p-8 rounded-xl bg-surface-crisp shadow-sm hover:shadow-md transition-shadow gap-4 border border-muted-border">
              <div className="w-14 h-14 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[28px]">trending_up</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h4 className="font-headline-sm text-headline-sm text-primary font-bold">
                  Economic Empowerment
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Supporting sustainable financial independence through cooperatives and direct
                  commerce.
                </p>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="flex flex-col items-center text-center p-8 rounded-xl bg-surface-crisp shadow-sm hover:shadow-md transition-shadow gap-4 border border-muted-border">
              <div className="w-14 h-14 rounded-full bg-surface-container-high flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[28px]">health_and_safety</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h4 className="font-headline-sm text-headline-sm text-primary font-bold">
                  Health & Wellbeing
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Providing psychosocial support, community wellness education, and emergency
                  healthcare relief.
                </p>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="flex flex-col items-center text-center p-8 rounded-xl bg-surface-crisp shadow-sm hover:shadow-md transition-shadow gap-4 border border-muted-border">
              <div className="w-14 h-14 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[28px]">balance</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h4 className="font-headline-sm text-headline-sm text-primary font-bold">
                  Human Rights Advocacy
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Vocal civic defense and international treaty monitoring to preserve fundamental
                  constitutional equity.
                </p>
              </div>
            </div>

            {/* Pillar 4 */}
            <div className="flex flex-col items-center text-center p-8 rounded-xl bg-surface-crisp shadow-sm hover:shadow-md transition-shadow gap-4 border border-muted-border">
              <div className="w-14 h-14 rounded-full bg-surface-container-high flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[28px]">volunteer_activism</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h4 className="font-headline-sm text-headline-sm text-primary font-bold">
                  Humanitarian Response
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Rapid mutual aid, seasonal survival kits, and emergency provisions during periods of
                  regional shock.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
