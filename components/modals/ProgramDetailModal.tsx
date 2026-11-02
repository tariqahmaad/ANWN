'use client';

import React from 'react';
import { Program } from '@/lib/data';
import { useModalA11y } from '@/lib/useModalA11y';
import BrandImage from '@/components/BrandImage';

interface ProgramDetailModalProps {
  program: Program | null;
  onClose: () => void;
  onEnroll: (program: Program) => void;
}

export default function ProgramDetailModal({
  program,
  onClose,
  onEnroll,
}: ProgramDetailModalProps) {
  const panelRef = useModalA11y<HTMLDivElement>({
    open: Boolean(program),
    onClose,
  });

  if (!program) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="program-detail-title"
        tabIndex={-1}
        className="max-w-2xl w-full bg-surface-crisp rounded-3xl overflow-hidden shadow-2xl border border-muted-border my-8 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Visual */}
        <div className="relative h-60 w-full bg-surface-container overflow-hidden">
          <BrandImage
            src={program.image}
            alt={program.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="absolute top-4 right-4 h-11 w-11 rounded-full bg-surface-crisp/80 hover:bg-surface-crisp text-primary flex items-center justify-center transition-colors shadow-md cursor-pointer"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-xl">close</span>
          </button>
          <div className="absolute bottom-4 left-6 right-6 text-on-primary">
            <span className="inline-block px-3 py-1 rounded-full bg-secondary text-surface text-[11px] font-bold uppercase tracking-wider mb-2">
              {program.categoryLabel} • {program.badge}
            </span>
            <h2 id="program-detail-title" className="font-headline-md text-headline-md text-surface font-bold leading-tight drop-shadow">
              {program.title}
            </h2>
            <p className="font-label-md text-mint-soft font-semibold" dir="rtl">
              {program.titleDari}
            </p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto max-h-[60vh]">
          <div>
            <h3 className="font-label-sm text-xs font-bold text-secondary uppercase tracking-widest mb-1">
              Program Mandate & Scope
            </h3>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              {program.description}
            </p>
          </div>

          <div className="bg-surface-container-low p-4 rounded-2xl space-y-2 border border-muted-border">
            <span className="font-label-sm text-xs font-bold text-primary uppercase tracking-wide block">
              Core Modules & Pedagogical Pillars
            </span>
            <ul className="space-y-2">
              {program.details.curriculum.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2.5 font-body-sm text-[13px] text-on-surface">
                  <span aria-hidden="true" className="material-symbols-outlined text-teal-accent text-base">check_circle</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-surface-container border border-muted-border">
              <span className="font-label-sm text-[11px] text-on-surface-variant font-semibold uppercase block">
                Active Cohort Schedule
              </span>
              <p className="font-body-sm text-[13px] text-primary font-medium mt-1">
                {program.details.cohorts}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-surface-container border border-muted-border">
              <span className="font-label-sm text-[11px] text-on-surface-variant font-semibold uppercase block">
                Provincial Impact
              </span>
              <p className="font-body-sm text-[13px] text-primary font-medium mt-1">
                {program.details.impactSummary}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="p-6 bg-surface-container-low border-t border-muted-border flex items-center justify-between gap-4">
          <span className="font-label-sm text-[12px] text-on-surface-variant">
            Location: {program.location}
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full font-label-md text-sm text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onEnroll(program)}
              className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-md text-sm font-bold shadow-md hover:bg-secondary transition-all cursor-pointer"
            >
              Apply or Partner
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
