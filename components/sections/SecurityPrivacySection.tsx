'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SECURITY_PROTOCOLS, SECURITY_DONOR_ASSURANCES } from '@/lib/strategy';

interface SecurityPrivacySectionProps {
  variant?: 'full' | 'compact';
  onOpenDocument?: (docType: string) => void;
}

/**
 * Directive 3 — Security & Privacy Overview (donor-facing).
 * TLS transport encryption, role-based access, sensitive-data standards.
 */
export default function SecurityPrivacySection({
  variant = 'full',
  onOpenDocument,
}: SecurityPrivacySectionProps) {
  const [expanded, setExpanded] = useState(variant === 'full');
  const shown = expanded ? SECURITY_PROTOCOLS : SECURITY_PROTOCOLS.slice(0, 3);

  return (
    <section className="w-full py-16 bg-surface-crisp border-y border-muted-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Formal disclosure header */}
          <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-[140px]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container border border-muted-border text-secondary font-label-sm text-[11px] font-bold uppercase tracking-widest">
              <span aria-hidden="true" className="material-symbols-outlined text-[15px]">shield_lock</span>
              <span>Security & Privacy</span>
            </span>
            <h2 className="font-headline-lg text-primary leading-tight">
              Security & Privacy Overview
            </h2>
            <p className="font-body-md text-on-surface-variant text-[14px] leading-relaxed">
              A formal disclosure for prospective international donors: how we safeguard
              participant identities, contact records, and web infrastructure — before a single
              dollar is pledged.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {onOpenDocument && (
                <button
                  type="button"
                  onClick={() => onOpenDocument('security-privacy-overview')}
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-container text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-[16px]">description</span>
                  <span>Read the disclosure</span>
                </button>
              )}
              {variant === 'compact' && (
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  aria-expanded={expanded}
                  aria-controls="security-protocols"
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-5 py-2.5 rounded-full border border-muted-border hover:bg-surface-container text-primary text-xs font-bold transition-colors cursor-pointer"
                >
                  <span>{expanded ? 'Show less' : 'Show all protocols'}</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-[16px]">
                    {expanded ? 'expand_less' : 'expand_more'}
                  </span>
                </button>
              )}
            </div>
            <div className="flex items-center gap-2 text-[11px] text-on-surface-variant">
              <span aria-hidden="true" className="material-symbols-outlined text-tertiary-container text-[16px]">verified</span>
              <span>Due-diligence ready · auditor-reviewed · fiscal-sponsor screened</span>
            </div>
          </div>

          {/* Protocols */}
          <div className="lg:col-span-8 space-y-4">
            <div id="security-protocols" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AnimatePresence initial={false}>
                {shown.map((p) => (
                  <motion.div
                    key={p.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-5 rounded-2xl bg-surface-container-low border border-muted-border hover:shadow-md transition-shadow"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary text-mint-soft flex items-center justify-center mb-3">
                      <span aria-hidden="true" className="material-symbols-outlined text-[20px]">{p.icon}</span>
                    </div>
                    <h3 className="text-[13px] font-bold text-primary leading-snug mb-1.5">{p.title}</h3>
                    <p className="text-[12px] text-on-surface-variant leading-relaxed">{p.detail}</p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {variant === 'full' && (
              <div className="p-5 sm:p-6 rounded-2xl bg-primary text-on-primary relative overflow-hidden">
                <div className="absolute -end-10 -top-10 w-48 h-48 rounded-full bg-secondary/25 blur-2xl pointer-events-none" />
                <div className="relative z-10">
                  <h3 className="text-[13px] font-bold text-mint-soft uppercase tracking-widest mb-3 flex items-center gap-1.5">
                    <span aria-hidden="true" className="material-symbols-outlined text-[16px]">handshake</span>
                    <span>Assurances to institutional donors</span>
                  </h3>
                  <ul className="space-y-2">
                    {SECURITY_DONOR_ASSURANCES.map((a) => (
                      <li key={a} className="flex items-start gap-2 text-[12px] text-surface-variant leading-relaxed">
                        <span aria-hidden="true" className="material-symbols-outlined text-mint-soft text-[15px] mt-0.5 shrink-0">
                          check_circle
                        </span>
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
