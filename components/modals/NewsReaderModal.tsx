'use client';

import React, { useId } from 'react';
import { useModalA11y } from '@/lib/useModalA11y';
import type { NewsItem } from '@/lib/data';

interface NewsReaderModalProps {
  news: NewsItem | null;
  onClose: () => void;
}

/**
 * Full-text reader for a dispatch. `NewsItem.fullText` previously existed but
 * was never rendered anywhere — every "Read dossier" control opened the same
 * PDF modal. One canonical reader fixes that without adding a router.
 */
export default function NewsReaderModal({ news, onClose }: NewsReaderModalProps) {
  const titleId = useId();
  const panelRef = useModalA11y<HTMLDivElement>({ open: Boolean(news), onClose });

  if (!news) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-primary/60 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
        className="my-8 flex w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-muted-border bg-surface-crisp shadow-2xl outline-none"
      >
        <div className="flex items-start justify-between gap-4 border-b border-muted-border bg-surface-container-low p-6">
          <div className="min-w-0">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-primary-container px-2.5 py-0.5 font-label-sm text-[10px] font-bold uppercase tracking-wider text-surface-crisp">
                {news.category}
              </span>
              <span className="font-label-sm text-[11px] text-on-surface-variant">{news.date}</span>
              <span aria-hidden="true" className="text-on-surface-variant">
                •
              </span>
              <span className="font-label-sm text-[11px] text-on-surface-variant">{news.readTime}</span>
            </div>
            <h2 id={titleId} className="font-headline-sm text-lg text-primary sm:text-xl">
              {news.title}
            </h2>
            {(news.author || news.location) && (
              <p className="mt-1 font-label-sm text-xs text-on-surface-variant">
                {[news.author, news.location].filter(Boolean).join(' • ')}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-muted-border bg-surface-crisp text-primary transition-colors hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            aria-label="Close dispatch"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-xl">
              close
            </span>
          </button>
        </div>

        <div className="max-h-[60vh] space-y-4 overflow-y-auto p-6 sm:p-8">
          <p className="font-body-md text-[15px] leading-relaxed text-on-surface">{news.fullText}</p>
          <p className="border-t border-muted-border pt-4 font-body-sm text-[11px] leading-relaxed text-on-surface-variant">
            Prototype note: this dispatch is sample content supplied for design review. Sources and publication
            approvals are confirmed before launch.
          </p>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-muted-border bg-surface-container-low p-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-full px-5 font-label-md text-xs text-on-surface-variant transition-colors hover:text-primary"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
