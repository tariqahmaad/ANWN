'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROGRAMS_DATA, LIVELIHOOD_MODELS, Program } from '@/lib/data';
import { HYBRID_PROVINCE_COVERAGE, impactMetric } from '@/lib/strategy';
import { useToast } from '@/components/Toast';
import HybridDeliverySection from '@/components/sections/HybridDeliverySection';
import ReachExplorerSection from '@/components/sections/ReachExplorerSection';
import DonorValueSection from '@/components/sections/DonorValueSection';
import BrandImage from '@/components/BrandImage';

interface ProgramsViewProps {
  onNavigate: (path: string) => void;
  onSelectProgram: (programId: string) => void;
  onOpenJoin: () => void;
  /** Deep-linked tab from the nav (`programs?tab=ladder`). */
  initialTab?: ProgramsTab;
  /** Increments on every navigation, so re-requesting the same tab still works. */
  intentSeq?: number;
}

export type ProgramsTab = 'core' | 'livelihoods' | 'ladder' | 'calculator';

const PROGRAMS_TABS: ProgramsTab[] = ['core', 'livelihoods', 'ladder', 'calculator'];

export function isProgramsTab(value: string | null): value is ProgramsTab {
  return value !== null && (PROGRAMS_TABS as string[]).includes(value);
}

const LITERACY_LEVELS = [
  {
    level: 1,
    title: 'Digital Hygiene, Hardware Safety & Offline Tools',
    titleDari: 'بهداشت دیجیتال، امنیت دستگاه و ابزارهای آفلاین',
    duration: '4 Weeks',
    badge: 'Foundation Safety',
    description:
      'Teaches protective device encryption, private browsing, offline Wikipedia/Kiwix libraries, and physical device wiping in checkpoint zones.',
    tools: ['Tails OS', 'Encrypted USB Drives', 'Kiwix Offline', 'Solar Power Banks'],
    safetyScore: 'Safest • 100% Offline Compatible',
  },
  {
    level: 2,
    title: 'Encrypted Comms, Cloud Security & Discrete Research',
    titleDari: 'ارتباطات رمزگذاری شده، امنیت ابری و پژوهش امن',
    duration: '6 Weeks',
    badge: 'Private Collaboration',
    description:
      'Covers disappearing Signal messaging, ProtonMail aliases, onion-routed VPNs, and secure document sharing without cloud telemetry.',
    tools: ['Signal Messenger', 'Proton Suite', 'Tor Browser / Orbot', 'Cryptomator'],
    safetyScore: 'High Protection • E2E Encrypted',
  },
  {
    level: 3,
    title: 'Productivity, Remote Scribing & Virtual Administration',
    titleDari: 'مهارت‌های اداری، نویسندگی آنلاین و پردازش متن',
    duration: '8 Weeks',
    badge: 'Income Readiness',
    description:
      'Prepares students for remote employment: markdown scribing, audio transcription, financial spreadsheets, and asynchronous project coordination.',
    tools: ['LibreOffice Suite', 'Markdown / Obsidian', 'Jitsi Meet (Discrete)', 'Google Sheets via Proxy'],
    safetyScore: 'Medium Risk • Controlled Virtual Rooms',
  },
  {
    level: 4,
    title: 'Diaspora Micro-BPO, Web Operations & Archival Science',
    titleDari: 'خدمات برون‌سپاری دیاسپورا، مدیریت وب و آرشیوسازی',
    duration: '10 Weeks',
    badge: 'Sovereign Earning',
    description:
      'Advanced professional track linking graduates to verified commercial contracts with Afghan diaspora businesses in Europe, UAE, and North America.',
    tools: ['CRM Portals', 'Git & Markdown Archiving', 'Customer Support Ticketing', 'Bilingual Translation Engines'],
    safetyScore: 'Commercial Grade • Escrow Paid',
  },
];

export default function ProgramsView({
  onNavigate,
  onSelectProgram,
  onOpenJoin,
  initialTab = 'core',
  intentSeq = 0,
}: ProgramsViewProps) {
  const { showToast } = useToast();
  const [filter, setFilter] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<ProgramsTab>(initialTab);

  // The nav can request a tab after mount (e.g. "Track 2 Livelihood Models");
  // keying the effect on intentSeq keeps a repeat click of the same link live.
  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, intentSeq]);

  // Calculator State
  const [cohortSize, setCohortSize] = useState<number>(25);
  const [selectedCalcModelCode, setSelectedCalcModelCode] = useState<string>('M1');
  const [activeLadderLevel, setActiveLadderLevel] = useState<number>(1);

  const selectedCalcModel =
    LIVELIHOOD_MODELS.find((m) => m.code === selectedCalcModelCode) || LIVELIHOOD_MODELS[0];

  // Every figure below is sourced from the selected model (capitalCohort /
  // incomeTimeline / connectivity / safetyProfile). No per-woman or per-month
  // unit cost is computed here — those were invented and drifted (§4).

  const filteredPrograms = PROGRAMS_DATA.filter((p) => {
    if (filter === 'all') return true;
    return p.category === filter;
  });

  const handlePledgeCohortFromCalc = () => {
    showToast(
      `Pledge intent initialized for ${cohortSize} women in ${selectedCalcModel.code}!`,
      'success',
      'favorite'
    );
    onNavigate('donate');
  };

  return (
    <div className="flex flex-col w-full pb-20">
      {/* Introductory & Breadcrumb Context */}
      <section className="w-full bg-primary text-surface py-12 md:py-16 border-b border-primary-container">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-6">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-primary-fixed-dim font-label-sm text-xs">
            <button
              onClick={() => onNavigate('home')}
              className="hover:text-surface transition-colors cursor-pointer"
            >
              Home
            </button>
            <span>/</span>
            <span className="text-surface font-semibold">Programs & Livelihoods</span>
          </div>

          {/* Meta Tagline & Bilingual Badge */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed/20 border border-secondary-fixed/40 text-mint-soft font-label-sm text-xs font-semibold uppercase tracking-wider">
                <span className="material-symbols-outlined text-[15px]">verified</span>
                <span>Civic Programs & Livelihood Directory</span>
              </span>
              <span className="text-primary-fixed-dim/40">•</span>
              <span className="font-label-sm text-xs text-primary-fixed-dim tracking-wider uppercase font-semibold">
                National Implementation Network
              </span>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-primary-container text-surface-variant font-label-sm text-xs border border-secondary/30">
              <span className="material-symbols-outlined text-mint-soft text-[16px]">public</span>
              <span dir="rtl" className="font-semibold">افغانستان اومن نیشنل نیتورک</span>
            </div>
          </div>

          {/* Main Headline Block */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-2">
            <div className="max-w-3xl flex flex-col gap-3">
              <h1 className="font-headline-lg tracking-tight text-surface">
                Autonomous Programs & Livelihoods
              </h1>
              <p className="font-body-md text-surface-variant text-base md:text-lg leading-relaxed">
                Implementing community-anchored education, executive leadership fellowships, and Track 2 home-based
                job creation models (M1–M8) designed to thrive under mobility restrictions.
              </p>
            </div>

            {/* Quick Summary Stats Metric Chip */}
            <div className="flex items-center gap-6 p-4 rounded-xl bg-primary-container/90 border border-secondary/30 shadow-sm">
              <div className="flex flex-col">
                <span className="font-stat-counter text-2xl md:text-3xl text-mint-soft font-bold">
                  {HYBRID_PROVINCE_COVERAGE.total}
                </span>
                <span className="font-label-sm text-[11px] text-surface-variant uppercase tracking-wider font-semibold">
                  Provinces
                </span>
              </div>
              <div className="w-px h-10 bg-secondary/30" />
              <div className="flex flex-col">
                <span className="font-stat-counter text-2xl md:text-3xl text-surface font-bold">
                  {impactMetric('women-reached').value}
                </span>
                <span className="font-label-sm text-[11px] text-surface-variant uppercase tracking-wider font-semibold">
                  Women Reached
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIRECTIVE 01 — HYBRID DELIVERY OPERATIONAL MODEL (bifurcated routing) */}
      <HybridDeliverySection
        onNavigate={onNavigate}
        onSelectProgram={onSelectProgram}
      />

      {/* 34-PROVINCE REGIONAL REACH EXPLORER (moved from homepage) */}
      <ReachExplorerSection onNavigate={onNavigate} />

      {/* Program Mode Toggle Bar */}
      <section className="bg-surface-crisp border-b border-muted-border py-3 sticky top-[120px] z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex p-1 bg-surface-container rounded-2xl border border-muted-border flex-wrap gap-1">
            <button
              type="button"
              onClick={() => setActiveTab('core')}
              className={`px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'core'
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">domain</span>
              <span>Civic Programs</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('livelihoods')}
              className={`px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'livelihoods'
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">work</span>
              <span>Track 2 Models (M1–M8)</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('ladder')}
              className={`px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'ladder'
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">trending_up</span>
              <span>Digital Literacy Ladder</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('calculator')}
              className={`px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'calculator'
                  ? 'bg-teal-accent text-tertiary shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">calculate</span>
              <span>Cohort Calculator</span>
            </button>
          </div>

          {activeTab === 'core' && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
              {['all', 'leadership', 'education', 'economic', 'policy', 'livelihood'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-2.5 min-h-[44px] inline-flex items-center rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    filter === cat
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-surface-container text-on-surface-variant hover:text-primary'
                  }`}
                  type="button"
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Main Content Area based on Active Tab */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-10 w-full">
        {/* TAB 1: CORE PROGRAMS */}
        {activeTab === 'core' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPrograms.map((prog) => (
              <motion.article
                whileHover={{ y: -6 }}
                key={prog.id}
                className="bg-surface-crisp rounded-3xl border border-muted-border overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 bg-surface-container overflow-hidden">
                    <BrandImage
                      src={prog.image}
                      alt={prog.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 start-3 bg-surface-crisp/95 px-3 py-1 rounded-full text-[11px] font-bold text-primary shadow-sm">
                      {prog.categoryLabel}
                    </div>
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs text-on-surface-variant font-semibold">
                      <span className="flex items-center gap-1 text-tertiary-container">
                        <span className="material-symbols-outlined text-sm">{prog.statsIcon}</span>
                        <span>{prog.stats}</span>
                      </span>
                      <span>{prog.badge}</span>
                    </div>
                    <h3 className="font-headline-sm text-lg font-bold text-primary leading-snug">
                      {prog.title}
                    </h3>
                    <p className="text-xs text-secondary font-semibold" dir="rtl">
                      {prog.titleDari}
                    </p>
                    <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-3">
                      {prog.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 flex items-center justify-between border-t border-muted-border/60 mt-4">
                  <span className="text-xs text-on-surface-variant">{prog.location}</span>
                  <button
                    type="button"
                    onClick={() => onSelectProgram(prog.id)}
                    className="px-4 py-2 rounded-full bg-primary text-white text-xs font-bold hover:bg-secondary transition-colors inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>View Curriculum</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* TAB 2: TRACK 2 LIVELIHOOD MODELS (M1–M8) */}
        {activeTab === 'livelihoods' && (
          <div className="space-y-8">
            <div className="p-6 rounded-3xl bg-secondary-fixed/20 border border-secondary-fixed/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-widest text-secondary font-bold">
                  Track 2 Implementation Blueprint (Livelihood Models)
                </span>
                <h2 className="font-headline-sm text-xl sm:text-2xl font-bold text-primary mt-1">
                  8 Decentralized Income & Livelihood Pathways
                </h2>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1 max-w-2xl">
                  Each model is vetted for safety under mobility bans, requiring zero public visibility, utilizing offline mesh coordination, and paid via verified fiscal escrow channels.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('calculator')}
                className="px-5 py-2.5 rounded-full bg-teal-accent hover:bg-mint-soft text-tertiary font-bold text-xs shadow-md transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-sm">calculate</span>
                <span>Open Cohort Calculator</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {LIVELIHOOD_MODELS.map((model) => (
                <motion.div
                  whileHover={{ y: -4 }}
                  key={model.code}
                  className="bg-surface-crisp rounded-3xl p-6 sm:p-7 border border-muted-border shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-xl bg-primary text-white font-mono text-xs font-bold">
                        {model.code}
                      </span>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant">
                        {model.sector}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-headline-sm text-lg font-bold text-primary">
                        {model.title}
                      </h3>
                      <p className="text-xs text-secondary font-semibold mt-0.5" dir="rtl">
                        {model.titleDari}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      {model.description}
                    </p>

                    <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-surface-container text-xs">
                      <div>
                        <span className="text-on-surface-variant block text-[11px]">Earning Timeline:</span>
                        <span className="font-bold text-primary">{model.incomeTimeline}</span>
                      </div>
                      <div>
                        <span className="text-on-surface-variant block text-[11px]">Capital per Cohort:</span>
                        <span className="font-bold text-tertiary-container">{model.capitalCohort}</span>
                      </div>
                      <div>
                        <span className="text-on-surface-variant block text-[11px]">Connectivity Need:</span>
                        <span className="font-bold text-primary">{model.connectivity}</span>
                      </div>
                      <div>
                        <span className="text-on-surface-variant block text-[11px]">Safety Profile:</span>
                        <span className="font-bold text-secondary">{model.safetyProfile}</span>
                      </div>
                    </div>

                    <div className="pt-1">
                      <span className="text-[11px] text-on-surface-variant font-semibold uppercase block mb-1.5">
                        Core Competencies Taught:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {model.skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-2 py-0.5 rounded-lg bg-surface-container text-primary text-[11px] font-medium border border-muted-border"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-muted-border mt-5 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCalcModelCode(model.code);
                        setActiveTab('calculator');
                      }}
                      className="text-xs font-bold text-tertiary-container hover:underline cursor-pointer inline-flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-sm">calculate</span>
                      <span>Simulate Cohort</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('donate')}
                      className="px-4 py-2 rounded-full bg-primary hover:bg-secondary text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
                    >
                      Sponsor Model
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: 4-LEVEL DIGITAL LITERACY LADDER */}
        {activeTab === 'ladder' && (
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs uppercase tracking-widest text-secondary font-bold">
                Progressive Competency Architecture
              </span>
              <h2 className="font-headline-lg text-2xl sm:text-3xl font-bold text-primary">
                4-Level Digital Literacy Ladder
              </h2>
              <p className="text-xs sm:text-sm text-on-surface-variant">
                Designed to guide learners safely from zero computer knowledge to accredited international remote freelance and micro-BPO customer support operations.
              </p>
            </div>

            {/* Level Selector Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {LITERACY_LEVELS.map((lvl) => (
                <button
                  key={lvl.level}
                  type="button"
                  onClick={() => setActiveLadderLevel(lvl.level)}
                  className={`p-4 rounded-2xl border text-start transition-all cursor-pointer ${
                    activeLadderLevel === lvl.level
                      ? 'bg-primary text-white border-primary shadow-md'
                      : 'bg-surface-crisp border-muted-border text-primary hover:bg-surface-container'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold">Level {lvl.level}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-surface-container/60 text-secondary font-bold">
                      {lvl.duration}
                    </span>
                  </div>
                  <h3 className="text-xs font-bold leading-snug line-clamp-2">
                    {lvl.title}
                  </h3>
                </button>
              ))}
            </div>

            {/* Selected Level Deep Dive */}
            {(() => {
              const currentLvl =
                LITERACY_LEVELS.find((l) => l.level === activeLadderLevel) || LITERACY_LEVELS[0];
              return (
                <motion.div
                  key={currentLvl.level}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="bg-surface-crisp rounded-3xl p-6 sm:p-10 border border-muted-border shadow-sm space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-muted-border pb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-3 py-1 rounded-full bg-secondary-fixed text-primary font-mono text-xs font-bold">
                          LEVEL {currentLvl.level} • {currentLvl.duration}
                        </span>
                        <span className="text-xs text-tertiary-container font-semibold">
                          {currentLvl.badge}
                        </span>
                      </div>
                      <h3 className="font-headline-lg text-xl sm:text-2xl font-bold text-primary">
                        {currentLvl.title}
                      </h3>
                      <p className="text-xs text-secondary font-semibold mt-1" dir="rtl">
                        {currentLvl.titleDari}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-surface-container text-end sm:text-start border border-muted-border">
                      <span className="text-[11px] text-on-surface-variant block">Safety Rating</span>
                      <span className="text-xs font-bold text-tertiary-container">{currentLvl.safetyScore}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                      Curriculum Scope & Operational Objectives:
                    </h4>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {currentLvl.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
                      Tools & Workstations Mastered:
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {currentLvl.tools.map((tool, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-surface-container border border-muted-border flex items-center gap-2"
                        >
                          <span className="material-symbols-outlined text-secondary text-base">
                            check_circle
                          </span>
                          <span className="text-xs font-semibold text-primary">{tool}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-secondary-fixed/20 border border-secondary-fixed/40 flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-2 text-xs text-primary font-medium">
                      <span className="material-symbols-outlined text-secondary text-lg">school</span>
                      <span>Graduates receive dual-language cryptographic certificates verifiable via decentralized ledger.</span>
                    </div>
                    <button
                      type="button"
                      onClick={onOpenJoin}
                      className="px-5 py-2.5 rounded-full bg-primary hover:bg-secondary text-white text-xs font-bold shadow-md transition-colors cursor-pointer"
                    >
                      Request cohort enrolment
                    </button>
                  </div>
                </motion.div>
              );
            })()}
          </div>
        )}

        {/* TAB 4: INTERACTIVE COHORT SPONSORSHIP & IMPACT CALCULATOR */}
        {activeTab === 'calculator' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-3">
              <span className="text-xs uppercase tracking-widest text-tertiary-container font-bold">
                Interactive Donor & Ally Modeling Tool
              </span>
              <h2 className="font-headline-lg text-2xl sm:text-3xl font-bold text-primary">
                Sponsor an Autonomous Cohort
              </h2>
              <p className="text-xs sm:text-sm text-on-surface-variant max-w-xl mx-auto">
                Select a cohort size and a livelihood pathway to see that model's sourced capital range, earning timeline, connectivity need, and safety profile.
              </p>
            </div>

            <div className="bg-surface-crisp rounded-3xl p-6 sm:p-10 border border-muted-border shadow-md space-y-8">
              {/* Cohort Size Selector */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                    Step 1: Choose Cohort Size (Number of Women Supported)
                  </label>
                  <span className="text-lg font-bold text-primary">{cohortSize} Women</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[10, 25, 50, 100].map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setCohortSize(size)}
                      className={`py-3 rounded-2xl font-bold text-xs transition-all cursor-pointer ${
                        cohortSize === size
                          ? 'bg-primary text-white shadow-sm'
                          : 'bg-surface-container text-primary hover:bg-surface-container-high'
                      }`}
                    >
                      {size} Women
                    </button>
                  ))}
                </div>
              </div>

              {/* Livelihood Model Selector */}
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant block">
                  Step 2: Select Focus Livelihood Pathway
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {LIVELIHOOD_MODELS.map((model) => (
                    <button
                      key={model.code}
                      type="button"
                      onClick={() => setSelectedCalcModelCode(model.code)}
                      className={`p-3 rounded-2xl border text-start transition-all cursor-pointer ${
                        selectedCalcModelCode === model.code
                          ? 'bg-teal-accent text-tertiary border-teal-accent shadow-sm'
                          : 'bg-surface-crisp border-muted-border text-primary hover:bg-surface-container'
                      }`}
                    >
                      <span className="text-xs font-mono font-bold block">{model.code}</span>
                      <span className="text-[11px] font-semibold line-clamp-1 block">
                        {model.title}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sourced model facts. No per-woman or per-month unit cost is
                  computed or implied — those figures were invented. */}
              <div className="p-6 rounded-3xl bg-surface-container border border-muted-border space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-muted-border pb-4">
                  <div className="min-w-0">
                    <span className="text-xs text-on-surface-variant block break-words">
                      Model {selectedCalcModel.code} · {selectedCalcModel.title}
                    </span>
                    <span className="text-xl sm:text-3xl font-bold text-tertiary-container break-words block">
                      {selectedCalcModel.capitalCohort}
                    </span>
                    <span className="text-xs text-on-surface-variant block mt-1">
                      Capital per cohort (model-level range)
                    </span>
                    <span className="text-[11px] text-on-surface-variant block mt-1">
                      Exact cohort costing is confirmed by the fiscal sponsor before disbursement.
                    </span>
                  </div>
                  <div className="text-start sm:text-end">
                    <span className="text-xs text-on-surface-variant block">Cohort Size</span>
                    <span className="text-base font-bold text-primary">{cohortSize} Women</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="p-3.5 rounded-2xl bg-surface-crisp border border-muted-border">
                    <span className="text-on-surface-variant block mb-1">Earning Timeline:</span>
                    <span className="text-sm sm:text-base font-bold text-primary break-words">
                      {selectedCalcModel.incomeTimeline}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-surface-crisp border border-muted-border">
                    <span className="text-on-surface-variant block mb-1">Connectivity Need:</span>
                    <span className="text-sm sm:text-base font-bold text-secondary break-words">
                      {selectedCalcModel.connectivity}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-surface-crisp border border-muted-border">
                    <span className="text-on-surface-variant block mb-1">Safety Profile:</span>
                    <span className="text-sm sm:text-base font-bold text-primary break-words">
                      {selectedCalcModel.safetyProfile}
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-xs text-on-surface-variant">
                    All disbursements are managed under 501(c)(3) fiscal escrow; {impactMetric('direct-capital').value} of capital reaches programs directly. {impactMetric('direct-capital').sub}.
                  </span>
                  <button
                    type="button"
                    onClick={handlePledgeCohortFromCalc}
                    className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-primary hover:bg-secondary text-white font-bold text-xs shadow-md transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-base">favorite</span>
                    <span>Pledge This Cohort</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* DIRECTIVE 04 — DONOR VALUE TIERS (consistent sponsorship ladder) */}
      <DonorValueSection variant="tiers" onNavigate={onNavigate} />
    </div>
  );
}
