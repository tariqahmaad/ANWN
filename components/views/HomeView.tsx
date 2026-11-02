'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  LATEST_NEWS,
  NEWS_STORIES,
  PROGRAMS_DATA,
  SUCCESS_STORIES,
  TRANSLATIONS,
  type NewsItem,
} from '@/lib/data';
import { DONOR_IMPACT_METRICS, impactMetric } from '@/lib/strategy';
import { copyText } from '@/lib/utils';
import { useToast } from '@/components/Toast';
import OurGoalSection from '@/components/sections/OurGoalSection';
import BrandImage from '@/components/BrandImage';

interface HomeViewProps {
  lang: 'en' | 'fa' | 'ps';
  onNavigate: (path: string) => void;
  onSelectProgram: (programId: string) => void;
  onSelectNews: (news: NewsItem) => void;
  onOpenDocument: (docType: string) => void;
  onOpenPartner: () => void;
}

/**
 * Home is deliberately slim (docs/12 page map): hero → impact ribbon → goal
 * → three programme entries → one beneficiary voice → latest dispatch →
 * bridges → CTA. Mission/vision/values live on About; the full story archive
 * lives on Stories; the full dispatch archive on News.
 */
export default function HomeView({
  lang,
  onNavigate,
  onSelectProgram,
  onSelectNews,
  onOpenDocument,
  onOpenPartner,
}: HomeViewProps) {
  const { showToast } = useToast();
  const reduceMotion = useReducedMotion();
  const t = TRANSLATIONS[lang];
  const isRTL = lang !== 'en';

  // One canonical story, one canonical dispatch — never a re-typed copy.
  const featuredStory = SUCCESS_STORIES[0];
  const latestDispatch = LATEST_NEWS;
  const featuredProgram = PROGRAMS_DATA.find((p) => p.id === featuredStory.programId);
  const podsMetric = impactMetric('learning-pods');
  const previewPrograms = PROGRAMS_DATA.slice(0, 3);

  const handleCopyQuote = async () => {
    const copied = await copyText(
      `"${featuredStory.pullQuote}" — ${featuredStory.personName}, Afghanistan National Women's Network`
    );
    if (copied) {
      showToast('Quote copied to clipboard!', 'success', 'format_quote');
    } else {
      showToast('Copy blocked by browser — select the quote manually.', 'warning', 'info');
    }
  };

  const exploreBridges: {
    icon: string;
    title: string;
    detail: string;
    target: string;
    doc?: string;
  }[] = [
    {
      icon: 'flag',
      title: 'Our Identity',
      detail: 'Mission, vision, values and the journey since 2016.',
      target: 'about-us',
    },
    {
      icon: 'route',
      title: 'Delivery & Reach',
      detail: 'Hybrid online/offline training across all 34 provinces.',
      target: 'programs',
    },
    {
      icon: 'shield_lock',
      title: 'Trust & Transparency',
      detail: 'Security practices, audited allocation and donor tiers.',
      target: 'donate',
      doc: 'security-privacy-overview',
    },
    {
      icon: 'handshake',
      title: 'Allies & Partners',
      detail: 'Fiscal sponsors, humanitarian networks, diaspora tech.',
      target: 'partners',
    },
  ];

  return (
    <div className="flex min-w-0 w-full flex-col">
      {/* HERO SECTION WITH ASYMMETRIC BOTANICAL CURVE & EDITORIAL WEIGHT */}
      <section className="relative w-full min-w-0 overflow-hidden bg-surface-container-low pt-12 pb-20 lg:py-24">
        {/* Ambient plume & leaf botanical glow. Infinite loops are decoration
            only, so they are disabled when the OS asks for reduced motion. */}
        <motion.div
          aria-hidden="true"
          animate={reduceMotion ? undefined : { scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={reduceMotion ? undefined : { duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 -start-20 w-96 h-96 rounded-full bg-secondary-fixed/50 blur-3xl pointer-events-none"
        />
        <motion.div
          aria-hidden="true"
          animate={reduceMotion ? undefined : { scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={reduceMotion ? undefined : { duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 end-1/4 w-[500px] h-[500px] max-w-full rounded-full bg-tertiary-fixed-dim/20 blur-[100px] pointer-events-none"
        />

        <div className="max-w-7xl min-w-0 mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
          <div className="grid min-w-0 grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Hero Typography & Mission Narrative */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.6 }}
              className="lg:col-span-6 flex min-w-0 w-full flex-col items-start space-y-6"
            >
              {/* Bilingual Top Ribbon & Trust Badge */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-crisp shadow-sm text-primary font-label-sm border border-muted-border">
                  <span aria-hidden="true" className="material-symbols-outlined text-tertiary-container text-[17px]">
                    eco
                  </span>
                  <span>{t.estdBadge}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-crisp/80 shadow-sm text-primary font-label-sm border border-muted-border">
                  <span aria-hidden="true" className="material-symbols-outlined text-tertiary-container text-[16px]">
                    verified_user
                  </span>
                  <span>{t.badgeVerified}</span>
                </span>
                {!isRTL && (
                  <span className="hidden sm:inline text-secondary font-label-md text-[13px] tracking-wide font-semibold" dir="rtl" lang="fa">
                    {t.brandTagline}
                  </span>
                )}
              </div>

              {/* Master Headline with Classical Serif Contrast */}
              <div className="space-y-3">
                <h1 className="font-display-hero text-primary tracking-tight leading-[1.12] break-words">
                  {t.heroTitle}
                </h1>
                <p
                  className="font-body-md text-slate-text/85 text-[16px] leading-relaxed max-w-xl font-medium"
                  dir="rtl"
                  lang={lang === 'ps' ? 'ps' : 'fa'}
                >
                  {t.heroSubtitleDari}
                </p>
              </div>

              {/* Body Description with Editorial Rigor */}
              <p className="font-body-md text-on-surface-variant text-[15px] leading-relaxed max-w-lg">
                {t.heroDescription}
              </p>

              {/* Primary & Secondary CTA Group */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  onClick={() => onNavigate('donate')}
                  className="inline-flex w-full sm:w-auto justify-center items-center gap-2 bg-primary hover:bg-primary-container text-white font-label-md text-sm font-bold px-7 py-3.5 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  type="button"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-mint-soft group-hover:scale-110 transition-transform">
                    favorite
                  </span>
                  <span>{t.donateBtn}</span>
                </button>

                <button
                  onClick={() => onNavigate('about-us')}
                  className="inline-flex w-full sm:w-auto justify-center items-center gap-2 bg-surface-crisp hover:bg-surface-container text-primary font-label-md text-sm font-bold px-6 py-3.5 rounded-full shadow-sm hover:shadow-md border border-muted-border hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  type="button"
                >
                  <span>{t.exploreMandate}</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-[18px] rtl:rotate-180">
                    arrow_forward
                  </span>
                </button>

                <button
                  onClick={onOpenPartner}
                  className="inline-flex w-full sm:w-auto justify-center items-center gap-2 bg-surface-crisp hover:bg-surface-container text-tertiary-container font-label-md text-sm font-semibold px-5 py-3.5 rounded-full shadow-sm hover:shadow-md border border-muted-border hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  type="button"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
                    handshake
                  </span>
                  <span>{t.partnerCta}</span>
                </button>
              </div>

              {/* Grassroots Proof Indicators */}
              <div className="pt-6 grid grid-cols-2 gap-4 w-full max-w-md min-w-0">
                <div className="flex min-w-0 items-center gap-3.5 p-3.5 rounded-xl bg-surface-crisp/80 backdrop-blur-sm shadow-sm border border-muted-border">
                  <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-primary shrink-0">
                    <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
                      explore
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-col">
                    <span className="font-label-md text-primary font-bold">{t.statProvinces}</span>
                    <span className="font-body-sm text-[12px] text-on-surface-variant">
                      {t.statProvincesSub}
                    </span>
                  </div>
                </div>

                <div className="flex min-w-0 items-center gap-3.5 p-3.5 rounded-xl bg-surface-crisp/80 backdrop-blur-sm shadow-sm border border-muted-border">
                  <div className="w-10 h-10 rounded-full bg-tertiary-fixed-dim/40 flex items-center justify-center text-tertiary-container shrink-0">
                    <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
                      group_add
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-col">
                    <span className="font-label-md text-primary font-bold">{t.statWomen}</span>
                    <span className="font-body-sm text-[12px] text-on-surface-variant">
                      {t.statWomenSub}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Hero Visual Mosaic: Arching Feather Emblem & Leadership Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.15 }}
              className="lg:col-span-6 relative min-w-0 w-full"
            >
              <div className="relative mx-auto w-full min-w-0 max-w-lg lg:max-w-none">
                {/* Organic curved backdrop shape */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 bg-gradient-to-tr from-primary-container/10 via-secondary-container/20 to-mint-soft/20 rounded-[2.5rem] rotate-1 blur-lg pointer-events-none"
                />

                {/* Image Frame with Editorial Curvature */}
                <div className="relative w-full min-w-0 rounded-3xl overflow-hidden shadow-2xl bg-surface-crisp aspect-[16/11]">
                  <BrandImage
                    alt={t.heroImageAlt}
                    className="w-full h-full min-w-0 max-w-full object-cover object-center hover:scale-105 transition-transform duration-700"
                    src="/brand/hero-cohort.jpg"
                    width={625}
                    height={430}
                    decoding="async"
                    fetchPriority="high"
                    loading="eager"
                  />
                </div>

                {/* Floating Micro Metric Badge — rendered only when the
                    canonical metric exists, so no figure is re-typed here. */}
                {podsMetric && (
                  <motion.div
                    whileHover={reduceMotion ? undefined : { y: -4 }}
                    className="absolute -bottom-6 start-0 sm:start-6 bg-surface-crisp p-4 rounded-2xl shadow-xl flex items-center gap-4 z-20 max-w-xs border border-muted-border"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary-container text-mint-soft flex items-center justify-center shrink-0">
                      <span aria-hidden="true" className="material-symbols-outlined text-[26px]">
                        {podsMetric.icon}
                      </span>
                    </div>
                    <div className="flex min-w-0 flex-col">
                      <span className="font-stat-counter text-3xl text-primary font-bold leading-none">
                        {podsMetric.value}
                      </span>
                      <span className="font-body-sm text-[12px] text-on-surface-variant font-medium mt-1">
                        {podsMetric.label}
                      </span>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FILIGREE MOTIF EDITORIAL DIVIDER */}
      <div className="w-full flex items-center justify-center py-8 bg-background">
        <div className="flex items-center gap-4 max-w-xl w-full px-4 sm:px-6">
          <div aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent to-secondary/30" />
          <div className="flex items-center gap-2 text-secondary">
            <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
              psychiatry
            </span>
            <span className="font-label-sm text-[11px] tracking-widest uppercase text-on-surface-variant font-semibold text-center">
              Solidarity • Empowerment • Prosperity
            </span>
            <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
              psychiatry
            </span>
          </div>
          <div aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-transparent to-secondary/30" />
        </div>
      </div>

      {/* IMPACT STATISTICS RIBBON (FULL-BLEED DEEP PURPLE BAND) */}
      <section className="w-full bg-primary-container text-on-primary py-12 lg:py-16 shadow-inner relative overflow-hidden">
        {/* Faint background decorative elements */}
        <div aria-hidden="true" className="absolute inset-0 opacity-5 pointer-events-none flex justify-around items-center">
          <span className="material-symbols-outlined text-[200px]">spa</span>
          <span className="material-symbols-outlined text-[260px]">clock_loader_40</span>
          <span className="material-symbols-outlined text-[220px]">spa</span>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-8 text-center">
            {DONOR_IMPACT_METRICS.map((metric) => (
              <div key={metric.label} className="flex flex-col items-center gap-2 p-2">
                <div className="w-10 h-10 rounded-full bg-primary/60 flex items-center justify-center text-mint-soft">
                  <span aria-hidden="true" className="material-symbols-outlined text-[22px]">
                    {metric.icon}
                  </span>
                </div>
                <div className="font-stat-counter text-3xl sm:text-4xl text-surface-crisp font-bold tracking-tight">
                  {metric.value}
                </div>
                <div className="font-label-sm text-mint-soft tracking-wider uppercase font-semibold">
                  {metric.label}
                </div>
                <div className="font-body-sm text-[11px] text-surface-container-high/75 leading-snug">
                  {metric.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIRECTIVE 02 — OUR GOAL TEASER (full narrative lives on About) */}
      <OurGoalSection variant="compact" locale={lang} onNavigate={onNavigate} />

      {/* CORE PROGRAM DIRECTORY PREVIEW — derived from PROGRAMS_DATA (§4) */}
      <section className="w-full py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-3">
              <span className="font-label-sm uppercase tracking-widest text-secondary font-bold">
                Impact Pathways
              </span>
              <h2 className="font-headline-lg text-primary">Civic Initiatives & Community Models</h2>
            </div>
            <button
              onClick={() => onNavigate('programs')}
              className="inline-flex items-center gap-2 text-primary hover:text-secondary font-label-md font-bold self-start md:self-auto transition-colors cursor-pointer"
              type="button"
            >
              <span>Explore All Programs & Models</span>
              <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
                east
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {previewPrograms.map((program) => (
              <motion.div
                key={program.id}
                whileHover={reduceMotion ? undefined : { y: -6 }}
                className="bg-surface-crisp rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-muted-border flex flex-col group"
              >
                <div className="relative h-56 overflow-hidden">
                  <BrandImage
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={program.image}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                  <div className="absolute bottom-4 start-4 bg-surface-crisp/95 px-3 py-1 rounded-full text-primary font-label-sm text-[11px] font-bold">
                    {program.categoryLabel}
                  </div>
                </div>
                <div className="p-7 flex flex-col flex-1 justify-between space-y-5">
                  <div className="space-y-2">
                    <h3 className="font-headline-sm text-primary group-hover:text-secondary transition-colors">
                      {program.title}
                    </h3>
                    {lang === 'en' && (
                      <p className="font-body-sm text-[12px] text-secondary font-semibold" dir="rtl" lang="fa">
                        {program.titleDari}
                      </p>
                    )}
                    <p className="font-body-sm text-on-surface-variant leading-relaxed text-[13px] pt-1">
                      {program.description}
                    </p>
                  </div>
                  <div className="pt-4 flex items-center justify-between gap-3 border-t border-muted-border/60">
                    <span className="font-label-sm text-[12px] text-tertiary-container font-semibold">
                      {program.stats}
                    </span>
                    <button
                      onClick={() => onSelectProgram(program.id)}
                      className="text-primary hover:text-secondary font-label-sm font-bold flex items-center gap-1 cursor-pointer"
                      type="button"
                      aria-label={`${t.details}: ${program.title}`}
                    >
                      <span>{t.details}</span>
                      <span aria-hidden="true" className="material-symbols-outlined text-[16px]">
                        arrow_right_alt
                      </span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFICIARY VOICE SPOTLIGHT (static — full stories live on Stories) */}
      <section className="w-full py-16 bg-surface-container-low border-b border-muted-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-surface-crisp rounded-3xl p-8 sm:p-12 shadow-sm border border-muted-border relative">
            <span className="text-xs uppercase tracking-widest text-secondary font-bold flex items-center gap-1.5 mb-6">
              <span aria-hidden="true" className="material-symbols-outlined text-lg">
                format_quote
              </span>
              <span>Voices of Autonomous Resilience</span>
            </span>

            <div className="space-y-6">
              <p className="font-serif italic text-lg sm:text-2xl text-primary font-medium leading-relaxed">
                {featuredStory.pullQuote}
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-4 border-t border-muted-border gap-4">
                <div>
                  <h3 className="font-headline-sm text-base text-primary">{featuredStory.personName}</h3>
                  <p className="text-xs text-on-surface-variant">
                    {featuredStory.province} • {featuredProgram?.title ?? featuredStory.category} ({featuredStory.date})
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyQuote}
                    className="px-3.5 py-2 rounded-full border border-muted-border text-xs font-semibold text-primary hover:bg-surface-container transition-colors inline-flex items-center gap-1.5 cursor-pointer min-h-[44px]"
                  >
                    <span aria-hidden="true" className="material-symbols-outlined text-sm">
                      content_copy
                    </span>
                    <span>Copy Quote</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('stories')}
                    className="px-4 py-2 rounded-full bg-primary hover:bg-primary-container text-white text-xs font-bold transition-colors inline-flex items-center gap-1 cursor-pointer min-h-[44px]"
                  >
                    <span>Read Full Stories</span>
                    <span aria-hidden="true" className="material-symbols-outlined text-sm">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LATEST DISPATCH STRIP (full archive lives on News & Events) */}
      <section className="w-full py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="w-full bg-surface-crisp rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-all border border-muted-border flex flex-col sm:flex-row sm:items-center gap-4">
            <span className="px-3 py-1 rounded-full bg-surface-container text-primary font-label-sm text-[11px] font-bold whitespace-nowrap self-start">
              {latestDispatch.category}
            </span>
            <button
              onClick={() => onSelectNews(latestDispatch)}
              type="button"
              className="flex-1 min-w-0 text-start cursor-pointer group"
            >
              <span className="block font-headline-sm text-base text-primary group-hover:text-secondary transition-colors leading-snug">
                {latestDispatch.title}
              </span>
              <span className="block text-xs text-on-surface-variant mt-1">
                {latestDispatch.date} • {NEWS_STORIES.length} recent dispatches in the archive
              </span>
            </button>
            <button
              onClick={() => onNavigate('news-events')}
              type="button"
              className="inline-flex items-center gap-1.5 text-secondary hover:text-primary font-label-sm font-semibold whitespace-nowrap cursor-pointer transition-colors self-start sm:self-center min-h-[44px]"
            >
              <span>{t.readMore}</span>
              <span aria-hidden="true" className="material-symbols-outlined text-[16px]">
                east
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* CONTINUE EXPLORING — one-line bridges to subpage depth */}
      <section className="w-full pb-4 pt-2 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {exploreBridges.map((bridge) => (
              <button
                key={bridge.title}
                type="button"
                onClick={() => (bridge.doc ? onOpenDocument(bridge.doc) : onNavigate(bridge.target))}
                className="text-start bg-surface-crisp rounded-2xl p-5 border border-muted-border shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group"
              >
                <span className="w-9 h-9 rounded-xl bg-secondary-fixed text-primary flex items-center justify-center mb-3">
                  <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
                    {bridge.icon}
                  </span>
                </span>
                <span className="block text-[13px] font-bold text-primary group-hover:text-secondary transition-colors">
                  {bridge.title}
                </span>
                <span className="block text-[12px] text-on-surface-variant leading-relaxed mt-1">
                  {bridge.detail}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-tertiary-container mt-2.5">
                  <span>{t.explore}</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-[14px]">
                    arrow_forward
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SOLIDARITY CALL-TO-ACTION BANNER (RICH DEEP PURPLE WITH PLUME MOTIF) */}
      <section className="w-full pb-20 pt-6 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="relative bg-feather-plume rounded-3xl overflow-hidden p-8 sm:p-10 lg:p-16 text-on-primary shadow-2xl">
            {/* Feather Plume & Leaf Decorative SVG Background */}
            <div aria-hidden="true" className="absolute end-0 bottom-0 opacity-15 pointer-events-none translate-x-12 translate-y-12">
              <svg fill="currentColor" height="420" viewBox="0 0 200 200" width="420">
                <path d="M190 10C100 10 30 80 30 170C30 176 34 180 40 180C46 180 50 176 50 170C50 105 105 50 170 50C176 50 180 46 180 40C180 34 176 30 170 30C177 30 183 24 183 17C183 13 187 10 190 10Z" />
              </svg>
            </div>

            <div className="relative z-10 max-w-2xl space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-crisp/20 backdrop-blur-md text-mint-soft font-label-sm font-bold tracking-wider uppercase border border-white/20">
                <span aria-hidden="true" className="material-symbols-outlined text-[16px]">
                  all_inclusive
                </span>
                <span>Join the Global Alliance</span>
              </span>
              <h2 className="font-headline-lg text-surface-crisp leading-tight">
                Together, We Rise.
                <br />
                Together, We Safeguard the Future.
              </h2>
              <p className="font-label-md text-surface-variant font-medium text-[16px]" dir="rtl" lang="ps">
                یوځای، موږ بریا ته رسیږو. په ګډه، موږ د سبا روښانه راتلونکی جوړوو.
              </p>
              <p className="font-body-md text-surface-variant/90 text-[15px] leading-relaxed">
                Stand in active solidarity with Afghan female educators, students, and human rights
                defenders. Your contribution provides protected bandwidth, educational stipends, and
                emergency mutual assistance.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={() => onNavigate('donate')}
                  className="bg-teal-accent hover:bg-mint-soft text-tertiary font-label-md px-8 py-4 rounded-full shadow-lg transition-all duration-300 font-bold flex items-center gap-2 cursor-pointer hover:scale-105 active:scale-95"
                  type="button"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
                    volunteer_activism
                  </span>
                  <span>Make a Contribution</span>
                </button>
                <button
                  onClick={onOpenPartner}
                  className="bg-surface-crisp/15 hover:bg-surface-crisp/25 text-surface font-label-md px-7 py-4 rounded-full backdrop-blur-md transition-all duration-200 font-semibold flex items-center gap-2 cursor-pointer border border-white/20"
                  type="button"
                >
                  <span>Volunteer & Partner</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
                    handshake
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
