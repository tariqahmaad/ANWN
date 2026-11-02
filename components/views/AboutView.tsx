'use client';

import React from 'react';
import { LEADERSHIP_TEAM, Leader } from '@/lib/data';
import OurGoalSection from '@/components/sections/OurGoalSection';
import SecurityPrivacySection from '@/components/sections/SecurityPrivacySection';
import DonorValueSection from '@/components/sections/DonorValueSection';
import BrandImage from '@/components/BrandImage';

interface AboutViewProps {
  lang: 'en' | 'fa' | 'ps';
  onNavigate: (path: string) => void;
  onSelectLeader: (leader: Leader) => void;
  onOpenDocument: (docType: string) => void;
  onOpenPartner: () => void;
}

export default function AboutView({
  lang,
  onNavigate,
  onSelectLeader,
  onOpenDocument,
  onOpenPartner,
}: AboutViewProps) {
  const scrollToRoadmap = () => {
    const el = document.getElementById('roadmap');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* Editorial Page Title Strip */}
      <section className="w-full bg-surface-crisp shadow-sm py-12 px-6 lg:px-12 border-b border-muted-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 font-label-sm text-label-sm text-secondary uppercase tracking-widest font-semibold">
              <button
                onClick={() => onNavigate('home')}
                className="hover:underline text-on-surface-variant cursor-pointer"
                type="button"
              >
                Home
              </button>
              <span className="text-outline-variant">/</span>
              <span className="text-primary font-bold">About Us</span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
              About ANWN
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              Dignity, resilience, and autonomous civic leadership for Afghan women across all
              provinces.
            </p>
          </div>

          {/* Quick Trust Indicators */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-low shadow-sm border border-muted-border">
              <span className="material-symbols-outlined text-tertiary-container text-lg">verified_user</span>
              <span className="font-label-sm text-label-sm text-on-surface font-semibold">
                Registered Non-Governmental Entity
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-low shadow-sm border border-muted-border">
              <span className="material-symbols-outlined text-secondary text-lg">flag</span>
              <span className="font-label-sm text-label-sm text-on-surface font-semibold">
                Estd. Kabul 2016
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Who We Are */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high text-primary self-start font-label-sm text-label-sm border border-secondary-fixed">
              <span className="material-symbols-outlined text-sm text-tertiary-container">spa</span>
              <span className="font-semibold">Grassroots Solidarity & Sovereignty</span>
            </div>

            <h2 className="font-headline-lg text-headline-lg text-primary leading-tight font-bold">
              Who We Are
            </h2>

            <p className="font-body-md text-body-md text-on-surface leading-relaxed">
              The <strong className="text-primary font-bold">Afghanistan National Women’s Network (ANWN)</strong> is an
              independent, non-partisan civil society consortium dedicated to upholding the
              fundamental civic rights, dignity, and autonomous leadership of Afghan women and girls
              across all 34 provinces.
            </p>

            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Operating through resilient decentralised community alliances, we bridge grassroots
              educators, provincial craftswomen, legal scholars, and human rights defenders. We foster
              secure educational access, vocational guild self-sufficiency, and verified situational
              advocacy on international platforms.
            </p>

            {/* Stats Chips / Metric Micro-counters */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="bg-surface-crisp p-4 rounded-xl shadow-sm flex flex-col gap-1 border border-muted-border">
                <span className="font-stat-counter text-stat-counter text-primary font-bold">34</span>
                <span className="font-label-sm text-[11px] text-on-surface-variant uppercase tracking-wider font-semibold">
                  Provinces Reached
                </span>
              </div>
              <div className="bg-surface-crisp p-4 rounded-xl shadow-sm flex flex-col gap-1 border border-muted-border">
                <span className="font-stat-counter text-stat-counter text-secondary font-bold">85+</span>
                <span className="font-label-sm text-[11px] text-on-surface-variant uppercase tracking-wider font-semibold">
                  Local Alliances
                </span>
              </div>
              <div className="bg-surface-crisp p-4 rounded-xl shadow-sm flex flex-col gap-1 border border-muted-border">
                <span className="font-stat-counter text-stat-counter text-tertiary-container font-bold">
                  15k+
                </span>
                <span className="font-label-sm text-[11px] text-on-surface-variant uppercase tracking-wider font-semibold">
                  Women Supported
                </span>
              </div>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={scrollToRoadmap}
                className="inline-flex items-center gap-2 bg-primary text-on-primary font-label-md text-label-md px-6 py-3 rounded-full shadow-md hover:bg-primary-container transition-all cursor-pointer hover:-translate-y-0.5"
                type="button"
              >
                <span>Our History & Journey</span>
                <span className="material-symbols-outlined text-sm text-mint-soft">arrow_downward</span>
              </button>
              <button
                onClick={() => onOpenDocument('charter')}
                className="inline-flex items-center gap-2 bg-surface-crisp text-primary font-label-md text-label-md px-6 py-3 rounded-full shadow-sm hover:bg-surface-container-high transition-all border border-muted-border cursor-pointer hover:-translate-y-0.5"
                type="button"
              >
                <span className="material-symbols-outlined text-sm text-secondary">description</span>
                <span>Annual Charter (PDF)</span>
              </button>
            </div>
          </div>

          {/* Right Column: Visual Council Photography */}
          <div className="lg:col-span-6 relative">
            <div className="relative bg-surface-crisp p-3 rounded-3xl shadow-xl border border-muted-border">
              <div className="overflow-hidden rounded-2xl relative aspect-[4/3]">
                <BrandImage
                  alt="Strategic Planning Session - ANWN Consultative Council"
                  className="w-full h-full object-cover object-center"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD59iv-lgaWv19A3PVwk0YWkxYRumFne60AwEi-_Imh7iYKKb75qV4Bant23gh5mzVCFIgdb4QCF6M46dou3wbTcLrlMukwtupFS6jM89SwTktU1kjkuW4_ycH4jxMh7cZKs_m9Lm9dCGKP4k4od2rIoxyjWbr7cLi1uu5emWWXDUvOxoE95Y-HNAOVz4ojytlX8eYNswgPRSxXEk_iLGo4U6yb9cdoReRyIxIVFge5ON8PKZUeC57vAf6xN1sno2rgXw"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 start-4 end-4 text-on-primary flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-teal-accent/30 backdrop-blur-md flex items-center justify-center border border-white/30">
                      <span className="material-symbols-outlined text-surface-crisp text-sm">
                        groups
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-label-md text-label-md text-surface-crisp font-bold">
                        Executive Council Deliberation
                      </span>
                      <span className="font-label-sm text-[11px] text-mint-soft">
                        Kabul & Provincial Hubs Hybrid Session
                      </span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-primary/70 backdrop-blur-md font-label-sm text-[11px] text-surface-crisp border border-white/20">
                    2024 Mandate
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Accent Quote Tag */}
            <div className="hidden sm:flex absolute -bottom-6 -start-6 bg-primary text-on-primary p-5 rounded-2xl shadow-xl max-w-xs flex-col gap-2 border border-secondary/40">
              <div className="flex items-center gap-2 text-mint-soft">
                <span className="material-symbols-outlined text-sm">format_quote</span>
                <span className="font-label-sm text-label-sm tracking-wide uppercase font-bold">
                  Core Conviction
                </span>
              </div>
              <p className="font-body-sm text-body-sm leading-snug text-surface-container font-serif italic">
                &ldquo;When an Afghan woman is educated, her entire community acquires an enduring shield of
                independence.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DIRECTIVE 02 — OUR GOAL CALLOUT (why we started, bilingual + pitch-ready) */}
      <OurGoalSection variant="compact" locale={lang} onNavigate={onNavigate} />

      {/* Section: Journey / Milestones (Roadmap) */}
      <section className="w-full bg-canvas-tinted py-16 px-6 lg:px-12 border-y border-muted-border scroll-mt-[140px]" id="roadmap">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-label-sm text-label-sm text-secondary tracking-widest uppercase font-semibold">
                Evolution & Impact
              </span>
              <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight mt-1 font-bold">
                Our Journey
              </h2>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
              A continuous timeline of institutional perseverance, community mobilization, and
              unyielding defense of educational sovereignty.
            </p>
          </div>

          {/* Roadmap Horizontal Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Milestone 1 */}
            <div className="bg-surface-crisp rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-6 relative border border-muted-border">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-2xl">location_city</span>
                </div>
                <span className="font-stat-counter text-stat-counter text-primary font-bold">2016</span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                  Foundation in Kabul
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Established by civic leaders, female academics, and youth advocates uniting 18
                  regional non-profits into an organized coalition.
                </p>
              </div>
              <div className="pt-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container text-primary font-label-sm text-[11px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                  Inception Assembly
                </span>
              </div>
            </div>

            {/* Milestone 2 */}
            <div className="bg-surface-crisp rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-6 relative border border-muted-border">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-2xl">hub</span>
                </div>
                <span className="font-stat-counter text-stat-counter text-secondary font-bold">2018</span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                  Provincial Network Hubs
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Expanded community learning centers, artisan guilds, and legal literacy clinics across
                  Herat, Balkh, Nangarhar, and Kandahar.
                </p>
              </div>
              <div className="pt-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container text-secondary font-label-sm text-[11px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-accent" />
                  4 Regional Hubs Opened
                </span>
              </div>
            </div>

            {/* Milestone 3 */}
            <div className="bg-surface-crisp rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-6 relative border border-muted-border">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-tertiary-container">
                  <span className="material-symbols-outlined text-2xl">gavel</span>
                </div>
                <span className="font-stat-counter text-stat-counter text-tertiary-container font-bold">2020</span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                  Civic Advocacy & Rights
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Authored nationwide policy dossiers on equitable civil participation and launched legal
                  defense initiatives for marginalized women.
                </p>
              </div>
              <div className="pt-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container text-tertiary-container font-label-sm text-[11px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  National Human Rights Briefs
                </span>
              </div>
            </div>

            {/* Milestone 4 */}
            <div className="bg-surface-crisp rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-6 relative border border-muted-border">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-primary-container">
                  <span className="material-symbols-outlined text-2xl">school</span>
                </div>
                <span className="font-stat-counter text-stat-counter text-primary font-bold">2023+</span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                  Resilient Learning & Aid
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Pioneered encrypted remote schooling, underground digital literacy circles, vocational
                  micro-grants, and humanitarian relief.
                </p>
              </div>
              <div className="pt-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary text-on-secondary font-label-sm text-[11px] font-semibold shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-mint-soft" />
                  Active Decoupled Programs
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Core Values (Ethical Pillars) */}
      <section className="w-full bg-primary text-on-primary py-20 px-6 lg:px-12 relative overflow-hidden">
        {/* Subtle feather background silhouette decoration */}
        <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-secondary/10 blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -top-20 w-96 h-96 rounded-full bg-teal-accent/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto flex flex-col gap-12 relative z-10">
          <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-3">
            <span className="font-label-sm text-label-sm text-mint-soft tracking-widest uppercase font-semibold">
              The Moral Compass of ANWN
            </span>
            <h2 className="font-headline-lg text-headline-lg text-surface-crisp font-bold">
              Our Core Values
            </h2>
            <p className="font-body-md text-body-md text-surface-container-high/90">
              Rooted in Afghan cultural integrity, collective sisterhood, and universal human rights
              standards.
            </p>
          </div>

          {/* 6 Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {/* 1: Solidarity */}
            <div className="bg-primary-container/80 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:bg-secondary/40 transition-colors shadow-lg border border-white/10">
              <div className="w-14 h-14 rounded-full bg-secondary/30 flex items-center justify-center text-mint-soft">
                <span className="material-symbols-outlined text-3xl">diversity_1</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-headline-sm text-headline-sm text-surface-crisp font-bold">
                  Solidarity
                </span>
                <span className="font-label-sm text-[12px] text-mint-soft font-medium" dir="rtl">
                  همبستگی
                </span>
              </div>
              <p className="font-body-sm text-[12px] text-surface-container-high/80 leading-relaxed mt-1">
                Unyielding collective standing across every ethnic, linguistic, and provincial boundary.
              </p>
            </div>

            {/* 2: Empowerment */}
            <div className="bg-primary-container/80 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:bg-secondary/40 transition-colors shadow-lg border border-white/10">
              <div className="w-14 h-14 rounded-full bg-secondary/30 flex items-center justify-center text-mint-soft">
                <span className="material-symbols-outlined text-3xl">psychology_alt</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-headline-sm text-headline-sm text-surface-crisp font-bold">
                  Empowerment
                </span>
                <span className="font-label-sm text-[12px] text-mint-soft font-medium" dir="rtl">
                  توانمندی
                </span>
              </div>
              <p className="font-body-sm text-[12px] text-surface-container-high/80 leading-relaxed mt-1">
                Cultivating sovereign capacity via digital tools, economic guilds, and critical inquiry.
              </p>
            </div>

            {/* 3: Leadership */}
            <div className="bg-primary-container/80 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:bg-secondary/40 transition-colors shadow-lg border border-white/10">
              <div className="w-14 h-14 rounded-full bg-secondary/30 flex items-center justify-center text-mint-soft">
                <span className="material-symbols-outlined text-3xl">award_star</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-headline-sm text-headline-sm text-surface-crisp font-bold">
                  Leadership
                </span>
                <span className="font-label-sm text-[12px] text-mint-soft font-medium" dir="rtl">
                  رهبری
                </span>
              </div>
              <p className="font-body-sm text-[12px] text-surface-container-high/80 leading-relaxed mt-1">
                Centering female decision-makers at consultative roundtables and international assemblies.
              </p>
            </div>

            {/* 4: Integrity */}
            <div className="bg-primary-container/80 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:bg-secondary/40 transition-colors shadow-lg border border-white/10">
              <div className="w-14 h-14 rounded-full bg-secondary/30 flex items-center justify-center text-mint-soft">
                <span className="material-symbols-outlined text-3xl">verified</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-headline-sm text-headline-sm text-surface-crisp font-bold">
                  Integrity
                </span>
                <span className="font-label-sm text-[12px] text-mint-soft font-medium" dir="rtl">
                  صداقت و اصول
                </span>
              </div>
              <p className="font-body-sm text-[12px] text-surface-container-high/80 leading-relaxed mt-1">
                Principled adherence to truth, transparent stewardship, and uncompromising ethics.
              </p>
            </div>

            {/* 5: Inclusivity */}
            <div className="bg-primary-container/80 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:bg-secondary/40 transition-colors shadow-lg border border-white/10">
              <div className="w-14 h-14 rounded-full bg-secondary/30 flex items-center justify-center text-mint-soft">
                <span className="material-symbols-outlined text-3xl">group_work</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-headline-sm text-headline-sm text-surface-crisp font-bold">
                  Inclusivity
                </span>
                <span className="font-label-sm text-[12px] text-mint-soft font-medium" dir="rtl">
                  شمولیت
                </span>
              </div>
              <p className="font-body-sm text-[12px] text-surface-container-high/80 leading-relaxed mt-1">
                Universal access encompassing rural women, women with disabilities, and minorities.
              </p>
            </div>

            {/* 6: Accountability */}
            <div className="bg-primary-container/80 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:bg-secondary/40 transition-colors shadow-lg border border-white/10">
              <div className="w-14 h-14 rounded-full bg-secondary/30 flex items-center justify-center text-mint-soft">
                <span className="material-symbols-outlined text-3xl">fact_check</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-headline-sm text-headline-sm text-surface-crisp font-bold">
                  Accountability
                </span>
                <span className="font-label-sm text-[12px] text-mint-soft font-medium" dir="rtl">
                  پاسخگویی
                </span>
              </div>
              <p className="font-body-sm text-[12px] text-surface-container-high/80 leading-relaxed mt-1">
                Institutional transparency to our grassroots constituents and international partners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Leadership & Advisory Board */}
      <section
        id="leadership"
        className="max-w-7xl mx-auto px-6 lg:px-12 py-20 w-full scroll-mt-[140px]"
      >
        <div className="flex flex-col gap-12">
          {/* Section Intro */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="font-label-sm text-label-sm text-secondary tracking-widest uppercase font-semibold">
                Governance & Steering
              </span>
              <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight mt-1 font-bold">
                Executive Leadership & Advisory Council
              </h2>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
              Guided by seasoned Afghan rights defenders, educators, and institutional managers
              safeguarding our strategic independence.
            </p>
          </div>

          {/* 4 Leadership Profile Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {LEADERSHIP_TEAM.map((leader) => (
              <div
                key={leader.id}
                className="bg-surface-crisp rounded-3xl p-5 shadow-sm hover:shadow-xl transition-all flex flex-col gap-4 border border-muted-border group"
              >
                <div className="overflow-hidden rounded-2xl aspect-[4/5] bg-surface-container-high relative">
                  <BrandImage
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt={leader.name}
                    src={leader.image}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 end-3 bg-primary/80 backdrop-blur-md px-2.5 py-1 rounded-full text-surface-crisp font-label-sm text-[10px] font-semibold border border-white/20">
                    {leader.wing}
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                    {leader.name}
                  </h3>
                  <span className="font-label-md text-label-md text-secondary font-semibold">
                    {leader.title}
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-2 leading-relaxed">
                    {leader.bio}
                  </p>
                </div>

                <div className="pt-3 mt-auto flex items-center justify-between border-t border-muted-border/60">
                  <span className="font-label-sm text-[11px] text-on-surface-variant">{leader.location}</span>
                  <div className="flex items-center gap-2 text-on-surface-variant">
                    {leader.email && (
                      <a
                        href={`mailto:${leader.email}`}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-surface-container hover:bg-primary hover:text-on-primary transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                        aria-label={`Email ${leader.name} at ${leader.email}`}
                        title={`Email ${leader.email}`}
                      >
                        <span aria-hidden="true" className="material-symbols-outlined text-[16px]">
                          mail
                        </span>
                      </a>
                    )}
                    <button
                      onClick={() => onSelectLeader(leader)}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-surface-container hover:bg-primary hover:text-on-primary transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                      aria-label={`View profile: ${leader.name}`}
                      title="View Institutional Profile & Credentials"
                      type="button"
                    >
                      <span aria-hidden="true" className="material-symbols-outlined text-[16px]">
                        id_card
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIRECTIVE 03 — SECURITY & PRIVACY OVERVIEW (donor trust disclosure) */}
      <SecurityPrivacySection variant="compact" onOpenDocument={onOpenDocument} />

      {/* DIRECTIVE 04 — DONOR VALUE TIERS (consistent cross-page ladder) */}
      <DonorValueSection variant="tiers" onNavigate={onNavigate} onOpenPartner={onOpenPartner} />

      {/* Section: Partner With Network CTA Banner */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-20 w-full">
        <div className="bg-primary rounded-3xl p-8 lg:p-14 text-on-primary shadow-xl relative overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          {/* Decorative ambient gradient circles */}
          <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-secondary-container/20 blur-2xl pointer-events-none" />
          <div className="absolute left-1/3 -bottom-20 w-80 h-80 rounded-full bg-teal-accent/20 blur-2xl pointer-events-none" />

          {/* Banner Text */}
          <div className="max-w-2xl flex flex-col gap-3 relative z-10">
            <div className="inline-flex items-center gap-2 font-label-sm text-label-sm text-mint-soft uppercase tracking-wider font-semibold">
              <span className="material-symbols-outlined text-sm">handshake</span>
              <span>Institutional Alliances & Grassroots Grants</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-surface-crisp leading-tight font-bold">
              Partner with the Network
            </h2>
            <p className="font-body-md text-body-md text-surface-container-high leading-relaxed">
              Whether you represent an academic institution, humanitarian agency, or international
              advocacy coalition, join our decentralized effort to sustain female education and
              autonomous agency in Afghanistan.
            </p>
          </div>

          {/* Banner Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 relative z-10">
            <button
              onClick={() => onOpenPartner()}
              className="inline-flex items-center justify-center gap-2 bg-secondary text-on-secondary hover:bg-secondary-container hover:text-on-secondary-container font-label-md text-label-md px-7 py-3.5 rounded-full transition-all shadow-md cursor-pointer hover:scale-105 active:scale-95"
              type="button"
            >
              <span className="material-symbols-outlined text-mint-soft text-lg">corporate_fare</span>
              <span>Become a Partner</span>
            </button>
            <button
              onClick={() => onNavigate('donate')}
              className="inline-flex items-center justify-center gap-2 bg-surface-crisp text-primary hover:bg-surface-container font-label-md text-label-md px-7 py-3.5 rounded-full transition-all shadow-md cursor-pointer hover:scale-105 active:scale-95"
              type="button"
            >
              <span className="material-symbols-outlined text-secondary text-lg">volunteer_activism</span>
              <span>Support Programs</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
