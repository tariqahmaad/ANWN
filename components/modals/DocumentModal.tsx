'use client';

import React, { useEffect, useId, useState } from 'react';
import { useModalA11y } from '@/lib/useModalA11y';
import { DOCUMENTS, type AnwnDocument } from '@/lib/data';

interface DocumentModalProps {
  docType: string | null;
  onClose: () => void;
}

export default function DocumentModal({ docType, onClose }: DocumentModalProps) {
  const [downloaded, setDownloaded] = useState(false);
  const titleId = useId();
  const panelRef = useModalA11y<HTMLDivElement>({ open: Boolean(docType), onClose });

  // Closing one preview and opening another must never show the previous
  // document's "downloaded" banner.
  useEffect(() => {
    setDownloaded(false);
  }, [docType]);

  if (!docType) return null;

  const current: AnwnDocument | undefined = DOCUMENTS[docType];

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => {
      setDownloaded(false);
    }, 4000);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/60 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
      role="presentation"
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="max-w-2xl w-full bg-surface-crisp rounded-3xl overflow-hidden shadow-2xl border border-muted-border my-8 flex flex-col outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-surface-container-low border-b border-muted-border flex items-start justify-between gap-4">
          <div className="min-w-0">
            <span className="font-label-sm text-[11px] font-bold text-secondary uppercase tracking-widest block">
              {current ? `${current.category} • ${current.date}` : 'Prototype archive'}
            </span>
            <h2 id={titleId} className="font-headline-sm text-primary mt-1">
              {current ? current.title : 'Document not available in this prototype'}
            </h2>
            {current && (
              <span className="font-label-sm text-xs text-on-surface-variant block mt-0.5">
                {current.author} • {current.pages}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close document preview"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-muted-border bg-surface-crisp text-primary transition-colors hover:bg-surface-container cursor-pointer ms-2"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-4 overflow-y-auto max-h-[55vh]">
          {current ? (
            <>
              {current.content.map((paragraph, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-surface-container/60 border border-muted-border text-on-surface font-body-sm leading-relaxed"
                >
                  {paragraph}
                </div>
              ))}

              {downloaded && (
                <div role="status" className="p-4 rounded-xl bg-secondary-fixed/40 border border-secondary-fixed-dim text-primary flex items-center gap-3">
                  <span aria-hidden="true" className="material-symbols-outlined text-secondary text-2xl">info</span>
                  <div>
                    <p className="font-label-sm text-xs font-bold">Preview only</p>
                    <p className="font-body-sm text-xs text-on-surface-variant">
                      Signed PDFs are not published in this prototype. The final document will be released by the
                      client with a published checksum.
                    </p>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="p-4 rounded-xl bg-surface-container/60 border border-muted-border text-on-surface font-body-sm leading-relaxed">
              <p className="font-label-sm text-xs font-bold text-primary">
                Document not available in this prototype
              </p>
              <p className="mt-1 text-on-surface-variant">
                This archive entry has no preview in the prototype build, and no substitute document is shown in its
                place. The final signed text is released by the client at launch.
              </p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-5 bg-surface-container-low border-t border-muted-border flex flex-wrap items-center justify-between gap-3">
          <span className="font-label-sm text-xs text-on-surface-variant flex items-center gap-1">
            <span aria-hidden="true" className="material-symbols-outlined text-sm text-tertiary-container">description</span>
            <span>Document preview</span>
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 rounded-full font-label-md text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              Close
            </button>
            {current && current.downloadable !== false && (
              <button
                type="button"
                onClick={handleDownload}
                className="min-h-[44px] px-5 rounded-full bg-primary text-on-primary font-label-md text-xs font-bold hover:bg-primary-container transition-all shadow-md flex items-center gap-2 cursor-pointer"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-base">visibility</span>
                <span>Preview notice</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
