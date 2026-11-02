'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  HYBRID_DELIVERY_MODES,
  HYBRID_ROUTING_MATRIX,
  HYBRID_PROVINCE_COVERAGE,
} from '@/lib/strategy';

interface HybridDeliverySectionProps {
  variant?: 'full' | 'compact';
  onNavigate?: (path: string) => void;
  onSelectProgram?: (programId: string) => void;
}

/**
 * Directive 1 — Hybrid Training Delivery Architecture (34 Provinces).
 * Bifurcated Online vs In-Person model with eligibility criteria,
 * routing matrix, and province-coverage guarantee.
 */
export default function HybridDeliverySection({
  variant = 'full',
  onNavigate,
  onSelectProgram,
}: HybridDeliverySectionProps) {
  const [activeMode, setActiveMode] = useState<'online' | 'in-person'>('online');
  const current = HYBRID_DELIVERY_MODES.find((m) => m.id === activeMode)!;

  return (
    <section className="w-full py-16 lg:py-20 bg-surface-container-low border-y border-muted-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-crisp border border-muted-border text-secondary font-label-sm text-[11px] font-bold uppercase tracking-widest">
            <span aria-hidden="true" className="material-symbols-outlined text-[15px]">route</span>
            <span>Hybrid Delivery · 34 Provinces</span>
          </span>
          <h2 className="font-headline-lg text-headline-lg text-primary font-bold">
            One Network, Two Delivery Routes — No Province Left Offline
          </h2>
          <p className="font-body-md text-on-surface-variant text-[14px] leading-relaxed">
            Every learner is routed by connectivity, device access, and safety — not by postcode.
            Urban participants train online; remote participants train in person with community
            trainers and offline resources. Printed and USB bridges keep cohorts alive through shutdowns.
          </p>
          <p className="font-body-sm text-[12px] text-secondary font-semibold" dir="rtl">
            هر ولایت، حداقل یک مسیر آموزشی: آنلاین برای شهرها، حضوری و آفلاین برای مناطق دورافتاده
          </p>
        </div>

        {/* Mode toggle */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1.5 bg-surface-crisp rounded-2xl border border-muted-border shadow-sm gap-1.5 flex-wrap justify-center">
            {HYBRID_DELIVERY_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setActiveMode(mode.id)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                  activeMode === mode.id
                    ? 'bg-primary text-white shadow-md'
                    : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
                }`}
                aria-pressed={activeMode === mode.id}
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[16px]">
                  {mode.id === 'online' ? 'wifi' : 'groups'}
                </span>
                <span>{mode.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Active mode card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="bg-surface-crisp rounded-3xl border border-muted-border shadow-sm overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left: audience + threshold */}
              <div className="lg:col-span-5 p-6 sm:p-8 bg-primary text-on-primary relative overflow-hidden">
                <div className="absolute -end-16 -top-16 w-64 h-64 rounded-full bg-secondary/20 blur-3xl pointer-events-none" />
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="w-10 h-10 rounded-xl bg-surface-crisp/15 backdrop-blur flex items-center justify-center border border-white/20">
                      <span aria-hidden="true" className="material-symbols-outlined text-mint-soft text-[22px]">
                        {current.id === 'online' ? 'laptop_mac' : 'cottage'}
                      </span>
                    </span>
                    <div>
                      <h3 className="font-headline-sm text-lg font-bold text-surface-crisp">
                        {current.label}
                      </h3>
                      <p className="text-[12px] text-mint-soft font-semibold" dir="rtl">
                        {current.labelDari}
                      </p>
                    </div>
                  </div>
                  <p className="text-[13px] text-surface-variant leading-relaxed">{current.tagline}</p>
                  <p className="text-[12px] text-surface-variant/70 leading-relaxed" dir="rtl">
                    {current.taglineDari}
                  </p>
                  <div className="p-3.5 rounded-2xl bg-surface-crisp/10 border border-white/15 text-[12px] leading-relaxed">
                    <span className="font-bold text-mint-soft block mb-1">Who it serves</span>
                    {current.audience}
                  </div>
                  <div className="p-3.5 rounded-2xl bg-teal-accent/15 border border-teal-accent/30 text-[12px] leading-relaxed">
                    <span className="font-bold text-mint-soft block mb-1">Eligibility threshold</span>
                    {current.threshold}
                  </div>
                  <div className="text-[11px] text-surface-variant/80 font-mono pt-1">{current.models}</div>
                </div>
              </div>

              {/* Right: criteria + offerings */}
              <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {current.criteria.map((c) => (
                    <div
                      key={c.title}
                      className="p-4 rounded-2xl bg-surface-container border border-muted-border"
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <span aria-hidden="true" className="material-symbols-outlined text-secondary text-[18px]">{c.icon}</span>
                        <span className="text-xs font-bold text-primary">{c.title}</span>
                      </div>
                      <p className="text-[12px] text-on-surface-variant leading-relaxed">{c.detail}</p>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant mb-2">
                    What is delivered on this route
                  </h4>
                  <ul className="space-y-1.5">
                    {current.offerings.map((o) => (
                      <li key={o} className="flex items-start gap-2 text-[13px] text-on-surface-variant">
                        <span aria-hidden="true" className="material-symbols-outlined text-tertiary-container text-[16px] mt-0.5 shrink-0">
                          check_circle
                        </span>
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant mb-2">
                    Delivery channels
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {current.channels.map((ch) => (
                      <span
                        key={ch}
                        className="px-2.5 py-1 rounded-lg bg-secondary-fixed/40 text-primary text-[11px] font-medium border border-secondary/20"
                      >
                        {ch}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-secondary-fixed/20 border border-secondary/20 text-[12px] text-primary flex items-start gap-2">
                  <span aria-hidden="true" className="material-symbols-outlined text-secondary text-[18px] shrink-0">shield</span>
                  <span>{current.safetyNote}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Routing matrix + coverage (full variant only) */}
        {variant === 'full' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-8">
            <div className="lg:col-span-7 bg-surface-crisp rounded-3xl border border-muted-border p-6 sm:p-7 shadow-sm">
              <h3 className="font-headline-sm text-base font-bold text-primary mb-1">
                Routing decision matrix
              </h3>
              <p className="text-[12px] text-on-surface-variant mb-4">
                Field coordinators apply this rule on intake — when in doubt, the offline route is the safe default.
              </p>
              <div className="overflow-x-auto -mx-2 px-2">
                <table className="w-full text-[12px] min-w-[520px]">
                  <thead>
                    <tr className="text-start text-[11px] uppercase tracking-wider text-on-surface-variant">
                      <th className="pb-2 pe-3 font-bold">Signal at intake</th>
                      <th className="pb-2 pe-3 font-bold text-secondary">→ Online</th>
                      <th className="pb-2 font-bold text-tertiary-container">→ In-Person</th>
                    </tr>
                  </thead>
                  <tbody>
                    {HYBRID_ROUTING_MATRIX.map((row) => (
                      <tr key={row.signal} className="border-t border-muted-border/70">
                        <td className="py-2.5 pe-3 font-semibold text-primary">{row.signal}</td>
                        <td className="py-2.5 pe-3 text-on-surface-variant">{row.online}</td>
                        <td className="py-2.5 text-on-surface-variant">{row.inPerson}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="bg-primary rounded-3xl p-6 sm:p-7 text-on-primary shadow-md relative overflow-hidden">
                <div className="absolute -end-12 -bottom-12 w-56 h-56 rounded-full bg-secondary/20 blur-2xl pointer-events-none" />
                <div className="relative z-10 space-y-3">
                  <div className="flex items-center gap-2 text-mint-soft">
                    <span aria-hidden="true" className="material-symbols-outlined text-[20px]">public</span>
                    <span className="text-[11px] font-bold uppercase tracking-widest">
                      {HYBRID_PROVINCE_COVERAGE.total} / 34 provinces guaranteed
                    </span>
                  </div>
                  <p className="text-[13px] leading-relaxed text-surface-variant">
                    <strong className="text-surface-crisp">Online hubs:</strong>{' '}
                    {HYBRID_PROVINCE_COVERAGE.onlineHubs}
                  </p>
                  <p className="text-[13px] leading-relaxed text-surface-variant">
                    <strong className="text-surface-crisp">Offline footprint:</strong>{' '}
                    {HYBRID_PROVINCE_COVERAGE.offlinePods}
                  </p>
                  <p className="text-[12px] leading-relaxed text-surface-variant/80 border-t border-white/15 pt-3">
                    {HYBRID_PROVINCE_COVERAGE.principle}
                  </p>
                </div>
              </div>
              {(onNavigate || onSelectProgram) && (
                <div className="flex flex-wrap gap-2.5">
                  {onNavigate && (
                    <button
                      type="button"
                      onClick={() => onNavigate('programs')}
                      className="px-5 py-2.5 rounded-full bg-primary hover:bg-secondary text-white text-xs font-bold shadow-sm transition-colors cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <span>Explore Track 2 models (M1–M8)</span>
                      <span aria-hidden="true" className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  )}
                  {onSelectProgram && (
                    <button
                      type="button"
                      onClick={() => onSelectProgram('training-capacity-building')}
                      className="px-5 py-2.5 rounded-full bg-surface-crisp border border-muted-border hover:bg-surface-container text-primary text-xs font-bold transition-colors cursor-pointer"
                    >
                      View digital ladder curriculum
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
