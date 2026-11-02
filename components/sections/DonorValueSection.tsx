'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  DONOR_IMPACT_METRICS,
  DONOR_ALLOCATION,
  PARTNERSHIP_TIERS,
  DONOR_CTA_BAND,
  impactMetric,
} from '@/lib/strategy';

interface DonorValueSectionProps {
  variant?: 'full' | 'compact' | 'tiers';
  onNavigate?: (path: string) => void;
  onOpenPartner?: () => void;
  /**
   * The full variant closes with a donate/partner CTA band. On the Donate page
   * that band sits directly above the pledge form and asks the reader to do the
   * thing already on screen, so the page renders the allocation without it.
   */
  showCta?: boolean;
}

/**
 * Directive 4 — Donor Value Alignment & Call-to-Action.
 * Impact metrics, transparent allocation, structured partnership tiers.
 */
export default function DonorValueSection({
  variant = 'full',
  onNavigate,
  onOpenPartner,
  showCta = true,
}: DonorValueSectionProps) {
  const reduceMotion = useReducedMotion();
  const showMetrics = variant === 'full' || variant === 'compact';
  const showTiers = variant === 'full' || variant === 'tiers';

  return (
    <section className="w-full py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-crisp border border-muted-border text-secondary font-label-sm text-[11px] font-bold uppercase tracking-widest">
            <span aria-hidden="true" className="material-symbols-outlined text-[15px]">volunteer_activism</span>
            <span>Donor Value & Transparency</span>
          </span>
          <h2 className="font-headline-lg text-primary">
            Where Your Capital Goes — and What It Becomes
          </h2>
          <p className="font-body-md text-on-surface-variant text-[14px]">
            Independently audited impact metrics, line-item allocation, and tiered partnership
            pathways — the same disclosure on every page, so trust never depends on where a donor lands.
          </p>
        </div>

        {/* Impact metrics */}
        {showMetrics && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {DONOR_IMPACT_METRICS.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.3, delay: i * 0.05 }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                className="bg-surface-crisp rounded-2xl p-4 border border-muted-border shadow-sm text-center"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-secondary text-[22px]">{m.icon}</span>
                <div className="font-stat-counter text-[26px] leading-8 font-bold text-primary mt-1">
                  {m.value}
                </div>
                <div className="text-[11px] font-bold text-primary mt-0.5">{m.label}</div>
                <div className="text-[11px] text-on-surface-variant leading-snug mt-1">{m.sub}</div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Allocation + CTA band */}
        {variant === 'full' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div
              className={`bg-surface-crisp rounded-3xl border border-muted-border p-6 sm:p-8 shadow-sm ${
                showCta ? 'lg:col-span-7' : 'lg:col-span-12'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-headline-sm text-base font-bold text-primary">
                  Transparent resource allocation
                </h3>
                <span className="font-label-sm text-[11px] bg-teal-accent/15 text-tertiary-container px-2.5 py-1 rounded-full font-bold">
                  {impactMetric('direct-capital').value} direct
                </span>
              </div>
              <p className="text-[12px] text-on-surface-variant mb-5">
                FY 2023–24 independent audit · dual-custody ledger · audited allocation
              </p>
              <div className="space-y-4">
                {DONOR_ALLOCATION.map((s) => (
                  <div key={s.label}>
                    <div className="flex items-center justify-between text-[12px] mb-1.5">
                      <span className="font-semibold text-primary">{s.label}</span>
                      <span className="font-bold text-secondary">{s.percent}%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-surface-container overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={reduceMotion ? undefined : { width: `${s.percent}%` }}
                        viewport={{ once: true }}
                        transition={reduceMotion ? { duration: 0 } : { duration: 0.7 }}
                        className="h-full rounded-full bg-branch-hope"
                      />
                    </div>
                    <div className="text-[11px] text-on-surface-variant mt-1">{s.detail}</div>
                  </div>
                ))}
              </div>
            </div>

            {showCta && (
              <div className="lg:col-span-5 bg-primary rounded-3xl p-6 sm:p-8 text-on-primary shadow-md relative overflow-hidden flex flex-col justify-center">
                <div className="absolute -end-12 -bottom-12 w-56 h-56 rounded-full bg-teal-accent/20 blur-2xl pointer-events-none" />
                <div className="relative z-10 space-y-4">
                  <span aria-hidden="true" className="material-symbols-outlined text-mint-soft text-3xl">all_inclusive</span>
                  <h3 className="font-headline-sm text-xl font-bold text-surface-crisp leading-snug">
                    {DONOR_CTA_BAND.title}
                  </h3>
                  <p className="text-[13px] text-surface-variant leading-relaxed">{DONOR_CTA_BAND.sub}</p>
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {onNavigate && (
                      <button
                        type="button"
                        onClick={() => onNavigate('donate')}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-teal-accent hover:bg-mint-soft text-tertiary text-xs font-bold shadow transition-colors cursor-pointer"
                      >
                        <span aria-hidden="true" className="material-symbols-outlined text-[16px]">favorite</span>
                        <span>{DONOR_CTA_BAND.primaryCta}</span>
                      </button>
                    )}
                    {onOpenPartner && (
                      <button
                        type="button"
                        onClick={onOpenPartner}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-surface-crisp/15 hover:bg-surface-crisp/25 border border-white/20 text-surface-crisp text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <span aria-hidden="true" className="material-symbols-outlined text-[16px]">handshake</span>
                        <span>{DONOR_CTA_BAND.secondaryCta}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Partnership tiers */}
        {showTiers && (
          <div>
            <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
              <h3 className="font-headline-sm text-lg font-bold text-primary">
                Structured partnership tiers
              </h3>
              <span className="text-[11px] text-on-surface-variant">
                Same tiers on Programs · About · Donate · Partners — one consistent promise
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {PARTNERSHIP_TIERS.map((t) => (
                <motion.div
                  key={t.id}
                  whileHover={reduceMotion ? undefined : { y: -5 }}
                  className={`rounded-3xl p-5 border flex flex-col justify-between gap-4 transition-shadow ${
                    t.featured
                      ? 'bg-primary text-on-primary border-primary shadow-lg'
                      : 'bg-surface-crisp border-muted-border shadow-sm hover:shadow-md'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span
                        className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                          t.featured ? 'bg-surface-crisp/15 text-mint-soft' : 'bg-secondary-fixed text-primary'
                        }`}
                      >
                        <span aria-hidden="true" className="material-symbols-outlined text-[20px]">{t.icon}</span>
                      </span>
                      {t.featured && (
                        <span className="text-[10px] font-bold bg-teal-accent text-tertiary px-2 py-0.5 rounded-full uppercase">
                          Popular
                        </span>
                      )}
                    </div>
                    <h4 className={`text-[14px] font-bold ${t.featured ? 'text-surface-crisp' : 'text-primary'}`}>
                      {t.name}
                    </h4>
                    <div className={`font-label-sm font-bold ${t.featured ? 'text-mint-soft' : 'text-secondary'}`}>
                      {t.range}
                    </div>
                    <p className={`text-[12px] leading-relaxed ${t.featured ? 'text-surface-variant' : 'text-on-surface-variant'}`}>
                      {t.description}
                    </p>
                    <ul className="space-y-1 pt-1">
                      {t.benefits.map((b) => (
                        <li
                          key={b}
                          className={`flex items-start gap-1.5 text-[11px] ${t.featured ? 'text-surface-variant/90' : 'text-on-surface-variant'}`}
                        >
                          <span aria-hidden="true" className={`material-symbols-outlined text-[13px] mt-0.5 ${t.featured ? 'text-mint-soft' : 'text-tertiary-container'}`}>
                            check
                          </span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-3 border-t border-current/10 flex gap-2">
                    {onNavigate && (
                      <button
                        type="button"
                        onClick={() => onNavigate('donate')}
                        className={`w-full py-2.5 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                          t.featured
                            ? 'bg-surface-crisp text-primary hover:bg-surface-container'
                            : 'bg-primary text-white hover:bg-primary-container'
                        }`}
                      >
                        {t.cta}
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
