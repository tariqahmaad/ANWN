'use client';

import React from 'react';
import { NEWS_STORIES, Program, NewsItem } from '@/lib/data';

interface HomeViewProps {
  onNavigate: (path: string) => void;
  onSelectProgram: (programId: string) => void;
  onSelectNews: (news: NewsItem) => void;
  onOpenDocument: (docType: string) => void;
  onOpenPartner: () => void;
}

export default function HomeView({
  onNavigate,
  onSelectProgram,
  onSelectNews,
  onOpenDocument,
  onOpenPartner,
}: HomeViewProps) {
  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION WITH ASYMMETRIC BOTANICAL CURVE & EDITORIAL WEIGHT */}
      <section className="relative w-full overflow-hidden bg-surface-container-low pt-12 pb-20 lg:py-24">
        {/* Ambient plume & leaf botanical glow */}
        <div className="absolute -top-24 -left-20 w-96 h-96 rounded-full bg-secondary-fixed/50 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-tertiary-fixed-dim/20 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Hero Typography & Mission Narrative */}
            <div className="lg:col-span-6 flex flex-col items-start space-y-6">
              {/* Bilingual Top Ribbon & Trust Badge */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-crisp shadow-sm text-primary font-label-sm text-label-sm border border-muted-border">
                  <span className="material-symbols-outlined text-teal-accent text-[17px]">eco</span>
                  <span>EST. 2016 • SOVEREIGN ADVOCACY</span>
                </span>
                <span className="text-secondary font-label-md text-[13px] tracking-wide font-semibold" dir="rtl">
                  افغانستان اومن نیشنل نیتورک
                </span>
              </div>

              {/* Master Headline with Classical Serif Contrast */}
              <div className="space-y-3">
                <h1 className="font-display-hero text-display-hero text-primary tracking-tight leading-[1.12]">
                  Empowering Women, <br className="hidden sm:inline" />
                  <span className="italic font-normal text-secondary">Building a Stronger</span> Afghanistan
                </h1>
                <p
                  className="font-body-md text-slate-text/85 text-[16px] leading-relaxed max-w-xl font-medium"
                  dir="rtl"
                >
                  همبستگی، توانمندی، پیشرفت — از طریق رهبری، آموزش پایدار و مشارکت دادخواهانه در تمام ۳۴ ولایت کشور.
                </p>
              </div>

              {/* Body Description with Editorial Rigor */}
              <p className="font-body-md text-on-surface-variant text-[15px] leading-relaxed max-w-lg">
                ANWN works indefatigably to advance constitutional rights, grassroots leadership, and
                economic agency across Afghanistan through community hubs, protective civil guilds, and
                provincial educational outreach.
              </p>

              {/* Primary & Secondary CTA Group */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => onNavigate('about-us')}
                  className="inline-flex items-center gap-2.5 bg-primary-container hover:bg-secondary text-on-primary font-label-md text-label-md px-7 py-3.5 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                  type="button"
                >
                  <span>Explore Our Mandate</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
                <button
                  onClick={() => onOpenPartner()}
                  className="inline-flex items-center gap-2 bg-surface-crisp hover:bg-surface text-tertiary-container font-label-md text-label-md px-6 py-3.5 rounded-full shadow-sm hover:shadow-md border border-muted-border hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                  type="button"
                >
                  <span className="material-symbols-outlined text-teal-accent text-[20px]">handshake</span>
                  <span>Join Coalition</span>
                </button>
              </div>

              {/* Grassroots Proof Indicators */}
              <div className="pt-6 grid grid-cols-2 gap-4 w-full max-w-md">
                <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-surface-crisp/80 backdrop-blur-sm shadow-sm border border-muted-border">
                  <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-[20px]">explore</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-primary font-bold">34 Provinces</span>
                    <span className="font-body-sm text-[12px] text-outline">Grassroots Presence</span>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-surface-crisp/80 backdrop-blur-sm shadow-sm border border-muted-border">
                  <div className="w-10 h-10 rounded-full bg-tertiary-fixed-dim/40 flex items-center justify-center text-tertiary-container shrink-0">
                    <span className="material-symbols-outlined text-[20px]">group_add</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-primary font-bold">15,000+</span>
                    <span className="font-body-sm text-[12px] text-outline">Women Supported</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Hero Visual Mosaic: Arching Feather Emblem & Leadership Showcase */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                {/* Organic curved backdrop shape */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-primary-container/10 via-secondary-container/20 to-mint-soft/20 rounded-[2.5rem] rotate-1 blur-lg pointer-events-none" />

                {/* Image Frame with Editorial Curvature */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-surface-crisp aspect-[4/3] sm:aspect-[16/11]">
                  <img
                    alt="Afghan Women Leaders Fellowship Cohort"
                    className="w-full h-full object-cover object-top"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmgY21-TWu55OaNprum3vXmTpE5Qvhq-N9niws93tCqXTmvcfr2oKDiqSwD49D36aA93TwYiPawoSQkVU06ajbznIrtna4N9NjdhkRjIhlJt4Lr9yzL-zF80LUxIgY4Jso5PgNjpN4cqjIGJo_KMwrB9r7T_jMw5vjuB_2EPfV6XFzzjYtssPTaSszSkui73QaDiA4pQ_ptHybCcbl7CHaNe3KgyGbg5LYBQ54iBBtTVYpI_CHdoNt2DZ0CKy6ebFGRg"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/20 to-transparent" />

                  {/* Feather Overlay Emblem at Top-Right */}
                  <div className="absolute top-4 right-4 bg-surface-crisp/95 backdrop-blur-md rounded-2xl p-3 shadow-md flex items-center gap-2 border border-secondary-fixed/50">
                    <svg className="w-6 h-6 text-secondary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M21 3C11.5 3 4 10.5 4 20C4 20.6 4.4 21 5 21C5.6 21 6 20.6 6 20C6 12.8 11.8 7 19 7C19.6 7 20 6.6 20 6C20 5.4 19.6 5 19 5C19.7 5 20.3 4.4 20.3 3.7C20.3 3.3 20.7 3 21 3Z" />
                    </svg>
                    <div className="text-left">
                      <p className="font-label-sm text-[10px] text-outline uppercase tracking-wider">
                        Coalition Network
                      </p>
                      <p className="font-label-sm text-[11px] text-primary font-bold">
                        Solidarity • Dignity
                      </p>
                    </div>
                  </div>

                  {/* Bottom Overlay Credential */}
                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-on-primary">
                    <div>
                      <span className="inline-block px-2.5 py-1 rounded bg-teal-accent/95 text-surface-crisp font-label-sm text-[11px] font-bold tracking-wide uppercase mb-1">
                        Civic Cohort 2025
                      </span>
                      <h3 className="font-headline-sm text-[18px] text-on-primary drop-shadow font-bold">
                        Women Leaders Fellowship Network
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-surface-crisp/25 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/30">
                      <span className="material-symbols-outlined text-surface text-[20px]">
                        verified_user
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating Micro Metric Badge */}
                <div className="absolute -bottom-6 -left-4 sm:left-6 bg-surface-crisp p-4 rounded-2xl shadow-xl flex items-center gap-4 z-20 max-w-xs border border-muted-border">
                  <div className="w-12 h-12 rounded-xl bg-primary-container text-mint-soft flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[26px]">school</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-stat-counter text-headline-sm text-primary font-bold">320+</span>
                    <span className="font-body-sm text-[12px] text-on-surface-variant font-medium">
                      Safe Literacy & Civic Clinics
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FILIGREE MOTIF EDITORIAL DIVIDER */}
      <div className="w-full flex items-center justify-center py-8 bg-background">
        <div className="flex items-center gap-4 max-w-xl w-full px-6">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-secondary/30" />
          <div className="flex items-center gap-2 text-secondary">
            <span className="material-symbols-outlined text-[18px]">psychiatry</span>
            <span className="font-label-sm text-[11px] tracking-widest uppercase text-slate-text/70 font-semibold">
              Solidarity • Empowerment • Prosperity
            </span>
            <span className="material-symbols-outlined text-[18px]">psychiatry</span>
          </div>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-secondary/30" />
        </div>
      </div>

      {/* IMPACT STATISTICS RIBBON (FULL-BLEED DEEP PURPLE BAND) */}
      <section className="w-full bg-primary-container text-on-primary py-12 lg:py-16 shadow-inner relative overflow-hidden">
        {/* Faint background decorative elements */}
        <div className="absolute inset-0 opacity-5 pointer-events-none flex justify-around items-center">
          <span className="material-symbols-outlined text-[200px]">spa</span>
          <span className="material-symbols-outlined text-[260px]">clock_loader_40</span>
          <span className="material-symbols-outlined text-[220px]">spa</span>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6 text-center">
            {/* Stat 1 */}
            <div className="flex flex-col items-center space-y-2 p-3">
              <div className="w-10 h-10 rounded-full bg-primary/60 flex items-center justify-center text-mint-soft mb-1">
                <span className="material-symbols-outlined text-[22px]">diversity_1</span>
              </div>
              <div className="font-stat-counter text-stat-counter text-surface-crisp font-bold tracking-tight">
                15,000+
              </div>
              <div className="font-label-sm text-label-sm text-mint-soft tracking-wider uppercase font-semibold">
                Women Empowered
              </div>
              <div className="font-body-sm text-[12px] text-surface-container-high/70" dir="rtl">
                توانمندسازی زنان
              </div>
            </div>

            {/* Stat 2 */}
            <div className="flex flex-col items-center space-y-2 p-3">
              <div className="w-10 h-10 rounded-full bg-primary/60 flex items-center justify-center text-mint-soft mb-1">
                <span className="material-symbols-outlined text-[22px]">menu_book</span>
              </div>
              <div className="font-stat-counter text-stat-counter text-surface-crisp font-bold tracking-tight">
                320+
              </div>
              <div className="font-label-sm text-label-sm text-mint-soft tracking-wider uppercase font-semibold">
                Training Cohorts
              </div>
              <div className="font-body-sm text-[12px] text-surface-container-high/70" dir="rtl">
                برنامه‌های ارتقای ظرفیت
              </div>
            </div>

            {/* Stat 3 */}
            <div className="flex flex-col items-center space-y-2 p-3">
              <div className="w-10 h-10 rounded-full bg-primary/60 flex items-center justify-center text-mint-soft mb-1">
                <span className="material-symbols-outlined text-[22px]">location_city</span>
              </div>
              <div className="font-stat-counter text-stat-counter text-surface-crisp font-bold tracking-tight">
                85+
              </div>
              <div className="font-label-sm text-label-sm text-mint-soft tracking-wider uppercase font-semibold">
                Communities Reached
              </div>
              <div className="font-body-sm text-[12px] text-surface-container-high/70" dir="rtl">
                جامعه محلی و مدنی
              </div>
            </div>

            {/* Stat 4 */}
            <div className="flex flex-col items-center space-y-2 p-3">
              <div className="w-10 h-10 rounded-full bg-primary/60 flex items-center justify-center text-mint-soft mb-1">
                <span className="material-symbols-outlined text-[22px]">verified</span>
              </div>
              <div className="font-stat-counter text-stat-counter text-surface-crisp font-bold tracking-tight">
                45+
              </div>
              <div className="font-label-sm text-label-sm text-mint-soft tracking-wider uppercase font-semibold">
                Projects Completed
              </div>
              <div className="font-body-sm text-[12px] text-surface-container-high/70" dir="rtl">
                پروژه‌های تطبیق شده
              </div>
            </div>

            {/* Stat 5 */}
            <div className="col-span-2 md:col-span-1 flex flex-col items-center space-y-2 p-3">
              <div className="w-10 h-10 rounded-full bg-primary/60 flex items-center justify-center text-mint-soft mb-1">
                <span className="material-symbols-outlined text-[22px]">partner_exchange</span>
              </div>
              <div className="font-stat-counter text-stat-counter text-surface-crisp font-bold tracking-tight">
                120+
              </div>
              <div className="font-label-sm text-label-sm text-mint-soft tracking-wider uppercase font-semibold">
                Civic Partners
              </div>
              <div className="font-body-sm text-[12px] text-surface-container-high/70" dir="rtl">
                همکاران و نهادهای حامی
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STRATEGIC FOUNDATIONS: MISSION, VISION, & CORE VALUES */}
      <section className="w-full py-20 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Section Header */}
          <div className="flex flex-col items-center text-center space-y-3 mb-16 max-w-2xl mx-auto">
            <span className="font-label-sm text-label-sm tracking-widest text-secondary uppercase font-semibold">
              Constitutional Anchor & Directives
            </span>
            <h2 className="font-headline-lg text-headline-lg text-primary">Strategic Foundations</h2>
            <div className="w-16 h-1 bg-mint-soft rounded-full" />
            <p className="font-body-md text-on-surface-variant text-[15px] pt-2">
              Rooted in sovereignty, cultural dignity, and universal rights, our foundations steer our
              nationwide initiatives and field resilience.
            </p>
          </div>

          {/* Foundation Three Pillar Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Foundation I: Mission */}
            <div className="bg-surface-crisp rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group border border-muted-border">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm text-outline uppercase font-semibold tracking-wider">
                    Foundation I
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-secondary-fixed/50 group-hover:bg-primary-container group-hover:text-surface transition-colors flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[24px]">flag</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="font-headline-md text-headline-md text-primary">Our Mission</h3>
                  <p className="font-label-md text-secondary font-medium" dir="rtl">
                    رسالت ما: توانمندسازی پایدار زنان
                  </p>
                </div>
                <p className="font-body-md text-slate-text/80 text-[14px] leading-relaxed">
                  To strengthen and empower Afghan women by advancing leadership opportunities,
                  expanding capacity development, and unlocking sustainable economic empowerment across
                  all provinces.
                </p>
              </div>
              <div className="pt-8 mt-6 border-t border-muted-border/60">
                <div className="flex items-center gap-2 text-primary font-label-md text-label-md font-semibold">
                  <span className="material-symbols-outlined text-teal-accent text-[18px]">verified</span>
                  <span>Accountable Field Mandate</span>
                </div>
              </div>
            </div>

            {/* Foundation II: Vision */}
            <div className="bg-surface-crisp rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group border border-muted-border">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm text-outline uppercase font-semibold tracking-wider">
                    Foundation II
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-tertiary-fixed-dim/30 group-hover:bg-tertiary-container group-hover:text-surface transition-colors flex items-center justify-center text-tertiary-container">
                    <span className="material-symbols-outlined text-[24px]">visibility</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="font-headline-md text-headline-md text-primary">Our Vision</h3>
                  <p className="font-label-md text-secondary font-medium" dir="rtl">
                    دیدگاه ما: افق روشن برابری و کرامت
                  </p>
                </div>
                <p className="font-body-md text-slate-text/80 text-[14px] leading-relaxed">
                  A future where every Afghan woman and girl, regardless of background or geography, can
                  lead dignified, educated, self-determined, and empowered lives with absolute equity.
                </p>
              </div>
              <div className="pt-8 mt-6 border-t border-muted-border/60">
                <div className="flex items-center gap-2 text-primary font-label-md text-label-md font-semibold">
                  <span className="material-symbols-outlined text-teal-accent text-[18px]">auto_awesome</span>
                  <span>Intergenerational Equity</span>
                </div>
              </div>
            </div>

            {/* Foundation III: Core Values */}
            <div className="bg-surface-crisp rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group border border-muted-border">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm text-outline uppercase font-semibold tracking-wider">
                    Foundation III
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-surface-container-high group-hover:bg-secondary group-hover:text-surface transition-colors flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-[24px]">balance</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="font-headline-md text-headline-md text-primary">Our Values</h3>
                  <p className="font-label-md text-secondary font-medium" dir="rtl">
                    ارزش‌های بنیادین: همبستگی و صداقت
                  </p>
                </div>
                <ul className="space-y-2.5 font-body-sm text-slate-text/80 text-[13px]">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-accent" />
                    <span>
                      <strong>Solidarity:</strong> Unifying diverse female voices.
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-accent" />
                    <span>
                      <strong>Empowerment:</strong> Restoring agency & vocations.
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-accent" />
                    <span>
                      <strong>Integrity:</strong> Non-partisan civic governance.
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-accent" />
                    <span>
                      <strong>Inclusivity:</strong> Accessible across all 34 provinces.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="pt-8 mt-6 border-t border-muted-border/60">
                <div className="flex items-center gap-2 text-primary font-label-md text-label-md font-semibold">
                  <span className="material-symbols-outlined text-teal-accent text-[18px]">verified</span>
                  <span>Universal Ethical Charter</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STRATEGIC PROGRAMS PREVIEW (IMAGE-RICH 3-COLUMN BENTO GRID) */}
      <section className="w-full py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div className="space-y-3 max-w-xl">
              <span className="font-label-sm text-label-sm tracking-widest text-teal-accent uppercase font-bold">
                Programs in Action
              </span>
              <h2 className="font-headline-lg text-headline-lg text-primary">Strategic Civic Pillars</h2>
              <p className="font-body-md text-on-surface-variant text-[15px]">
                Targeted capacity engines engineered to protect female vocational survival, human rights
                advocacy, and high-level leadership.
              </p>
            </div>
            <button
              onClick={() => onNavigate('programs')}
              className="inline-flex items-center gap-2 text-primary hover:text-secondary font-label-md text-label-md font-bold self-start md:self-auto transition-colors cursor-pointer"
              type="button"
            >
              <span>View All 8 Programs</span>
              <span className="material-symbols-outlined text-[18px]">east</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Program 1 */}
            <div className="bg-surface-crisp rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group border border-muted-border">
              <div className="relative h-56 overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt="Women's Leadership & Governance"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGRDk9QDjJkRdC1na9POi-xid5vna7TztsxurXQz-_1Ch3esxG3lahUgQfWCx0xRP3Oc311tTDQsP6o7hXE5KY_xlW9YsK2r98jffjVfoKuNtqvZGsGWArgkN3ghnGAohFkccsJ6YSOJxq3yd2HN6_KnEKeqsiQ9Armp60cdAtkNtRNPQ-AuQGZxlRK9Q8t7yTCfRf7D01HaFB5VYeEaU0ZnFA6SOe5KhfWBMzgU5NqDbgJ3b-8Ckk"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-primary-container text-on-primary px-3 py-1 rounded-full font-label-sm text-[11px] font-semibold">
                  Advocacy
                </div>
              </div>
              <div className="p-7 flex flex-col flex-1 justify-between space-y-5">
                <div className="space-y-2">
                  <h3 className="font-headline-sm text-headline-sm text-primary group-hover:text-secondary transition-colors font-bold">
                    Women&apos;s Leadership & Governance
                  </h3>
                  <p className="font-body-sm text-[12px] text-secondary font-semibold" dir="rtl">
                    رهبری، مدیریت و حاکمیت مدنی زنان
                  </p>
                  <p className="font-body-sm text-on-surface-variant leading-relaxed text-[13px] pt-1">
                    Mentoring community delegates, paralegal defenders, and emerging youth fellows to
                    maintain representation in local and international civic dialogues.
                  </p>
                </div>
                <div className="pt-4 flex items-center justify-between border-t border-muted-border/60">
                  <span className="font-label-sm text-[12px] text-teal-accent font-semibold">
                    3,200 Fellows Trained
                  </span>
                  <button
                    onClick={() => onSelectProgram('women-in-leadership')}
                    className="text-primary hover:text-secondary font-label-sm text-label-sm font-bold flex items-center gap-1 cursor-pointer"
                    type="button"
                  >
                    <span>Details</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_right_alt</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Program 2 */}
            <div className="bg-surface-crisp rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group border border-muted-border">
              <div className="relative h-56 overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt="Capacity Building & Digital Literacy"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWPXBl_oJsei7rxiBzWTE_Ts0x1yYgSgcucgUZNeAW8Z4lwznZ-MFRY5uMHejg04LIS6y9N-EqMP140ZXIVwcuZ0j_2HuWvet24JAL7oeMffloG5IzS6Kl5gl2SG5WsFz3M0Wb5eh71UZrZ0PfCtKCJ2XN-U4-8vQGAd4RCI-jyrZoWAJkw0NpFxUQGlxSM4HC5VBbj45EfT0P7I8wRAVDZjhYCSA3eT4Qf20fvYYGJwaLVRYrjDMe"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-tertiary-container text-surface-crisp px-3 py-1 rounded-full font-label-sm text-[11px] font-semibold">
                  Digital Education
                </div>
              </div>
              <div className="p-7 flex flex-col flex-1 justify-between space-y-5">
                <div className="space-y-2">
                  <h3 className="font-headline-sm text-headline-sm text-primary group-hover:text-secondary transition-colors font-bold">
                    Capacity Building & Digital Literacy
                  </h3>
                  <p className="font-body-sm text-[12px] text-secondary font-semibold" dir="rtl">
                    ارتقای ظرفیت، تکنالوژی و سواد دیجیتل
                  </p>
                  <p className="font-body-sm text-on-surface-variant leading-relaxed text-[13px] pt-1">
                    Equipping young women and exiled educators with encrypted remote computing, modern
                    programming, English proficiency, and independent research tools.
                  </p>
                </div>
                <div className="pt-4 flex items-center justify-between border-t border-muted-border/60">
                  <span className="font-label-sm text-[12px] text-teal-accent font-semibold">
                    4,800 Active Scholars
                  </span>
                  <button
                    onClick={() => onSelectProgram('training-capacity-building')}
                    className="text-primary hover:text-secondary font-label-sm text-label-sm font-bold flex items-center gap-1 cursor-pointer"
                    type="button"
                  >
                    <span>Details</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_right_alt</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Program 3 */}
            <div className="bg-surface-crisp rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group border border-muted-border">
              <div className="relative h-56 overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt="Livelihoods & Market Guilds"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFmZ8WPKRkDYO7E2elDfI35FRgQFRF6wS_LMh4cuztugVUuIuoWTDtLa3ylAKa2ZUb9R88HP7WdsTEuMG-ofg91YqBP-WDtfYISH2UtaSPAu_ssjW07xojjev2oKSPK_EbGnXi-JrnAR1OLutidZ5hef4eEdWZ_0FW1TmygB8mX7h0i8Hgv38K2gmcB4HuFR7FmO0Y65KpZ9tapRswOeeJ3xQCwpF9fK_o23pU74mA7gvf7zNbELpX"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-secondary text-surface-crisp px-3 py-1 rounded-full font-label-sm text-[11px] font-semibold">
                  Economic Agency
                </div>
              </div>
              <div className="p-7 flex flex-col flex-1 justify-between space-y-5">
                <div className="space-y-2">
                  <h3 className="font-headline-sm text-headline-sm text-primary group-hover:text-secondary transition-colors font-bold">
                    Livelihoods & Market Guilds
                  </h3>
                  <p className="font-body-sm text-[12px] text-secondary font-semibold" dir="rtl">
                    بازاریابي، کارآفریني او اقتصادي ځواکمنتیا
                  </p>
                  <p className="font-body-sm text-on-surface-variant leading-relaxed text-[13px] pt-1">
                    Fostering independent female micro-enterprises, secure financial channels, cross-border
                    artisan e-commerce, and cooperative food sovereignty clusters.
                  </p>
                </div>
                <div className="pt-4 flex items-center justify-between border-t border-muted-border/60">
                  <span className="font-label-sm text-[12px] text-teal-accent font-semibold">
                    185+ Micro-Businesses
                  </span>
                  <button
                    onClick={() => onSelectProgram('economic-empowerment')}
                    className="text-primary hover:text-secondary font-label-sm text-label-sm font-bold flex items-center gap-1 cursor-pointer"
                    type="button"
                  >
                    <span>Details</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_right_alt</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DATA-DRIVEN FIELD HIGHLIGHT: INLINE VISUALIZATION OF OUTREACH DISTRIBUTION */}
      <section className="w-full py-16 bg-surface-crisp">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="bg-surface-container rounded-3xl p-8 lg:p-12 shadow-sm border border-muted-border">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
                  Provincial Footprint
                </span>
                <h3 className="font-headline-md text-headline-md text-primary">
                  Unbroken Provincial Solidarity
                </h3>
                <p className="font-body-md text-[14px] text-on-surface-variant leading-relaxed">
                  Despite unprecedented operational hurdles, ANWN operates through autonomous provincial
                  delegate councils, secret safe hubs, and verified mutual-aid nodes spanning both northern,
                  central, and southern valleys.
                </p>
                <div className="pt-2 flex flex-col gap-2.5 font-label-md text-[13px] text-primary">
                  <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-primary-container shrink-0" />
                    <span>Central & Capital Hubs (Kabul, Parwan, Panjshir, Kapisa)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-secondary shrink-0" />
                    <span>Northern Regional Corridors (Balkh, Kunduz, Badakhshan)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-teal-accent shrink-0" />
                    <span>Western & Southern Guilds (Herat, Kandahar, Nangarhar)</span>
                  </div>
                </div>
              </div>

              {/* Inline SVG Distribution Infographic */}
              <div className="lg:col-span-7 flex flex-col items-center justify-center p-6 bg-surface-crisp rounded-2xl shadow-sm border border-muted-border">
                <div className="w-full flex items-center justify-between mb-4">
                  <span className="font-label-md text-label-md font-bold text-primary">
                    2024-2025 Resource Allocation Breakdown
                  </span>
                  <span className="font-label-sm text-label-sm text-teal-accent font-semibold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">verified</span>
                    <span>Verified Audit</span>
                  </span>
                </div>

                <div className="w-full space-y-4">
                  {/* Item 1 */}
                  <div>
                    <div className="flex justify-between font-label-sm text-[12px] text-slate-text mb-1">
                      <span>Underground & Remote Education (Digital Literacy)</span>
                      <span className="font-bold text-primary">42%</span>
                    </div>
                    <div className="w-full bg-surface-container-high rounded-full h-3 overflow-hidden">
                      <div className="bg-primary-container h-full rounded-full transition-all duration-1000" style={{ width: '42%' }} />
                    </div>
                  </div>

                  {/* Item 2 */}
                  <div>
                    <div className="flex justify-between font-label-sm text-[12px] text-slate-text mb-1">
                      <span>Economic Cooperatives & Emergency Solidarity Grants</span>
                      <span className="font-bold text-primary">28%</span>
                    </div>
                    <div className="w-full bg-surface-container-high rounded-full h-3 overflow-hidden">
                      <div className="bg-secondary h-full rounded-full transition-all duration-1000" style={{ width: '28%' }} />
                    </div>
                  </div>

                  {/* Item 3 */}
                  <div>
                    <div className="flex justify-between font-label-sm text-[12px] text-slate-text mb-1">
                      <span>Human Rights Dossiers & International Legal Advocacy</span>
                      <span className="font-bold text-primary">18%</span>
                    </div>
                    <div className="w-full bg-surface-container-high rounded-full h-3 overflow-hidden">
                      <div className="bg-teal-accent h-full rounded-full transition-all duration-1000" style={{ width: '18%' }} />
                    </div>
                  </div>

                  {/* Item 4 */}
                  <div>
                    <div className="flex justify-between font-label-sm text-[12px] text-slate-text mb-1">
                      <span>Psychosocial Wellness & Safe Transition Sanctuaries</span>
                      <span className="font-bold text-primary">12%</span>
                    </div>
                    <div className="w-full bg-surface-container-high rounded-full h-3 overflow-hidden">
                      <div className="bg-mint-soft h-full rounded-full transition-all duration-1000" style={{ width: '12%' }} />
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 w-full flex items-center justify-between text-outline font-label-sm text-[11px] border-t border-muted-border/60">
                  <span>Direct field disbursement verified by independent board</span>
                  <button
                    onClick={() => onOpenDocument('audit-2023')}
                    className="text-secondary font-semibold hover:underline cursor-pointer"
                    type="button"
                  >
                    Download Financial Audit PDF
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RECENT DISPATCHES & FIELD NEWS */}
      <section className="w-full py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div className="space-y-3">
              <span className="font-label-sm text-label-sm tracking-widest text-secondary uppercase font-semibold">
                Verified Dispatches
              </span>
              <h2 className="font-headline-lg text-headline-lg text-primary">
                Latest News & Human Rights Briefs
              </h2>
            </div>
            <button
              onClick={() => onNavigate('news-events')}
              className="inline-flex items-center gap-2 text-primary hover:text-secondary font-label-md text-label-md font-bold self-start md:self-auto transition-colors cursor-pointer"
              type="button"
            >
              <span>Read All Updates</span>
              <span className="material-symbols-outlined text-[18px]">east</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {NEWS_STORIES.map((story) => (
              <article
                key={story.id}
                className="bg-surface-crisp rounded-3xl p-7 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between border border-muted-border"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-surface-container-high text-primary font-label-sm text-[11px] font-bold">
                      {story.category}
                    </span>
                    <time className="font-body-sm text-[12px] text-outline">{story.date}</time>
                  </div>
                  <h3
                    onClick={() => onSelectNews(story)}
                    className="font-headline-sm text-headline-sm text-primary hover:text-secondary transition-colors cursor-pointer font-bold leading-snug"
                  >
                    {story.title}
                  </h3>
                  <p className="font-body-sm text-on-surface-variant text-[13px] leading-relaxed">
                    {story.summary}
                  </p>
                </div>
                <div className="pt-6">
                  <button
                    onClick={() => onSelectNews(story)}
                    className="text-secondary hover:text-primary font-label-sm text-label-sm font-semibold flex items-center gap-1.5 cursor-pointer"
                    type="button"
                  >
                    <span>Read Statement</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SOLIDARITY CALL-TO-ACTION BANNER (RICH DEEP PURPLE WITH PLUME MOTIF) */}
      <section className="w-full pb-20 pt-6 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="relative bg-gradient-to-r from-primary via-primary-container to-secondary rounded-3xl overflow-hidden p-10 lg:p-16 text-on-primary shadow-2xl">
            {/* Feather Plume & Leaf Decorative SVG Background */}
            <div className="absolute right-0 bottom-0 opacity-15 pointer-events-none translate-x-12 translate-y-12">
              <svg fill="currentColor" height="420" viewBox="0 0 200 200" width="420">
                <path d="M190 10C100 10 30 80 30 170C30 176 34 180 40 180C46 180 50 176 50 170C50 105 105 50 170 50C176 50 180 46 180 40C180 34 176 30 170 30C177 30 183 24 183 17C183 13 187 10 190 10Z" />
              </svg>
            </div>

            <div className="relative z-10 max-w-2xl space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-crisp/20 backdrop-blur-md text-mint-soft font-label-sm text-label-sm font-bold tracking-wider uppercase border border-white/20">
                <span className="material-symbols-outlined text-[16px]">all_inclusive</span>
                <span>Join the Global Alliance</span>
              </span>
              <h2 className="font-headline-lg text-headline-lg text-surface-crisp leading-tight">
                Together, We Rise.
                <br />
                Together, We Safeguard the Future.
              </h2>
              <p className="font-label-md text-surface-variant font-medium text-[16px]" dir="rtl">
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
                  className="bg-teal-accent hover:bg-mint-soft hover:text-tertiary text-on-primary font-label-md text-label-md px-8 py-4 rounded-full shadow-lg transition-all duration-300 font-bold flex items-center gap-2 cursor-pointer hover:scale-105 active:scale-95"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[20px]">volunteer_activism</span>
                  <span>Make a Contribution</span>
                </button>
                <button
                  onClick={() => onOpenPartner()}
                  className="bg-surface-crisp/15 hover:bg-surface-crisp/25 text-surface font-label-md text-label-md px-7 py-4 rounded-full backdrop-blur-md transition-all duration-200 font-semibold flex items-center gap-2 cursor-pointer border border-white/20"
                  type="button"
                >
                  <span>Volunteer & Partner</span>
                  <span className="material-symbols-outlined text-[18px]">handshake</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
