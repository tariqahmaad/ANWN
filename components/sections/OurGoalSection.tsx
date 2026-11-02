'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DONOR_IMPACT_METRICS, HYBRID_PROVINCE_COVERAGE, OUR_GOAL_COPY, Locale } from '@/lib/strategy';
import { useToast } from '@/components/Toast';

interface OurGoalSectionProps {
  /** Active site locale — the section follows the global navbar switcher. */
  locale?: Locale;
  variant?: 'full' | 'compact';
  onNavigate?: (path: string) => void;
}

/**
 * Directive 2 — "Our Goal" callout.
 * Answers "Why did we start this initiative?" with bilingual copy
 * formatted for hero banners + executive pitch decks.
 * Language follows the global navbar switcher; all three locales live in OUR_GOAL_COPY.
 */
export default function OurGoalSection({
  locale = 'en',
  variant = 'full',
  onNavigate,
}: OurGoalSectionProps) {
  const { showToast } = useToast();
  const [pitchOpen, setPitchOpen] = useState(false);
  const copy = OUR_GOAL_COPY[locale];
  const isRTL = locale !== 'en';

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied — ready for banner / deck use.`, 'success', 'content_copy');
    } catch {
      showToast('Copy blocked by browser — select the text manually.', 'info', 'info');
    }
  };

  const pitchText = `${copy.heroBanner}\n${copy.heroSub}\n• ${copy.pitchBullets.join('\n• ')}`;

  return (
    <section className="w-full py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="relative bg-feather-plume rounded-[2rem] overflow-hidden shadow-2xl">
          {/* Decorative plume */}
          <div aria-hidden="true" className="absolute -end-16 -top-16 w-96 h-96 rounded-full bg-secondary-container/20 blur-3xl pointer-events-none" />
          <div aria-hidden="true" className="absolute -start-20 -bottom-20 w-96 h-96 rounded-full bg-teal-accent/15 blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 sm:p-12 lg:p-14">
            {/* Narrative column */}
            <div className="lg:col-span-7 space-y-5" dir={isRTL ? 'rtl' : 'ltr'}>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-crisp/15 backdrop-blur border border-white/20 text-mint-soft font-label-sm font-bold uppercase tracking-widest">
                  <span aria-hidden="true" className="material-symbols-outlined text-[15px]">flag</span>
                  <span>{copy.eyebrow}</span>
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={locale}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-4"
                >
                  <h2 className="font-headline-lg text-surface-crisp leading-tight">
                    {copy.title}
                  </h2>
                  <h3 className="font-headline-sm text-base font-bold text-mint-soft">
                    {copy.whyTitle}
                  </h3>
                  <p className="font-body-md text-surface-variant text-[14px] sm:text-[15px] leading-relaxed max-w-2xl">
                    {copy.whyBody}
                  </p>
                </motion.div>
              </AnimatePresence>

              {variant === 'full' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  {copy.pillars.map((p) => (
                    <div
                      key={p.label}
                      className="p-4 rounded-2xl bg-surface-crisp/10 backdrop-blur border border-white/15"
                      dir={isRTL ? 'rtl' : 'ltr'}
                    >
                      <span aria-hidden="true" className="material-symbols-outlined text-mint-soft text-[22px]">{p.icon}</span>
                      <div className="text-[13px] font-bold text-surface-crisp mt-1.5">{p.label}</div>
                      <div className="text-[11px] text-surface-variant/85 leading-relaxed mt-1">{p.detail}</div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setPitchOpen((v) => !v)}
                  aria-expanded={pitchOpen}
                  aria-controls="our-goal-pitch"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-surface-crisp text-primary hover:bg-surface-container font-bold text-xs px-5 py-3 rounded-full shadow-md transition-all cursor-pointer"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-[16px]">slideshow</span>
                  <span>{pitchOpen ? 'Hide pitch-deck copy' : 'Get pitch-deck copy'}</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-[16px]">
                    {pitchOpen ? 'expand_less' : 'expand_more'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(`${copy.heroBanner} — ${copy.heroSub}`, 'Hero banner copy')}
                  className="inline-flex min-h-[44px] items-center gap-2 bg-surface-crisp/15 hover:bg-surface-crisp/25 border border-white/20 text-surface-crisp font-semibold text-xs px-5 py-3 rounded-full backdrop-blur transition-all cursor-pointer"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-[16px]">content_copy</span>
                  <span>Copy hero banner</span>
                </button>
                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => onNavigate('donate')}
                    className="inline-flex min-h-[44px] items-center gap-2 bg-teal-accent hover:bg-mint-soft text-tertiary font-bold text-xs px-5 py-3 rounded-full shadow-md transition-all cursor-pointer"
                  >
                    <span aria-hidden="true" className="material-symbols-outlined text-[16px]">favorite</span>
                    <span>Fund this goal</span>
                  </button>
                )}
              </div>

              <AnimatePresence>
                {pitchOpen && (
                  <motion.div
                    id="our-goal-pitch"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div
                      className="p-5 rounded-2xl bg-surface-crisp text-on-surface shadow-inner space-y-3"
                      dir={isRTL ? 'rtl' : 'ltr'}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                          Executive pitch block · {locale.toUpperCase()}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(pitchText, 'Pitch-deck block')}
                          className="inline-flex min-h-[44px] items-center gap-1 text-[11px] font-bold text-tertiary-container hover:underline cursor-pointer"
                        >
                          <span aria-hidden="true" className="material-symbols-outlined text-sm">content_copy</span>
                          <span>Copy all</span>
                        </button>
                      </div>
                      <p className="text-[13px] font-bold text-primary">{copy.heroBanner}</p>
                      <p className="text-[12px] text-on-surface-variant">{copy.heroSub}</p>
                      <ul className="space-y-1.5">
                        {copy.pitchBullets.map((b, i) => (
                          <li key={i} className="flex items-start gap-2 text-[12px] text-on-surface-variant">
                            <span className="w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {i + 1}
                            </span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Side stat card */}
            <div className="lg:col-span-5 flex flex-col justify-center gap-4">
              <div className="bg-surface-crisp rounded-3xl p-6 sm:p-7 shadow-xl space-y-4">
                <div className="flex items-center gap-2 text-primary font-bold text-sm">
                  <span aria-hidden="true" className="material-symbols-outlined text-secondary text-[20px]">target</span>
                  <span>The goal in numbers</span>
                </div>
                {[
                  {
                    v: DONOR_IMPACT_METRICS[0].value,
                    l: `${DONOR_IMPACT_METRICS[0].label} · ${DONOR_IMPACT_METRICS[0].sub}`,
                  },
                  {
                    v: `${HYBRID_PROVINCE_COVERAGE.total} / ${HYBRID_PROVINCE_COVERAGE.total}`,
                    l: 'provinces served by online + offline routes',
                  },
                  {
                    v: DONOR_IMPACT_METRICS[3].value,
                    l: `${DONOR_IMPACT_METRICS[3].label} · ${DONOR_IMPACT_METRICS[3].sub}`,
                  },
                ].map((s) => (
                  <div
                    key={s.v}
                    className="flex items-center gap-4 p-3.5 rounded-2xl bg-surface-container border border-muted-border"
                  >
                    <span className="font-stat-counter text-2xl font-bold text-primary whitespace-nowrap">
                      {s.v}
                    </span>
                    <span className="text-[12px] text-on-surface-variant leading-snug">{s.l}</span>
                  </div>
                ))}
                <p className="text-[11px] text-on-surface-variant leading-relaxed border-t border-muted-border pt-3">
                  Bilingual promise, kept in public: socioeconomic advancement, capability
                  enhancement, and self-reliance a decree cannot revoke.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
