'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useModalA11y } from '@/lib/useModalA11y';
import BrandImage from '@/components/BrandImage';

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  province: string;
  image: string;
  caption: string;
  captionDari?: string;
  date: string;
}

interface LightboxModalProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  onClose: () => void;
  onNavigate: (item: GalleryItem) => void;
}

export default function LightboxModal({
  item,
  items,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const panelRef = useModalA11y<HTMLDivElement>({
    open: Boolean(item),
    onClose,
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!item) return;
      if (e.key === 'ArrowRight') {
        const idx = items.findIndex((i) => i.id === item.id);
        if (idx < items.length - 1) onNavigate(items[idx + 1]);
      }
      if (e.key === 'ArrowLeft') {
        const idx = items.findIndex((i) => i.id === item.id);
        if (idx > 0) onNavigate(items[idx - 1]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, items, onNavigate]);

  if (!item) return null;

  const currentIndex = items.findIndex((i) => i.id === item.id);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-primary/90 backdrop-blur-xl"
        />

        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          tabIndex={-1}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative max-w-4xl w-full bg-surface-crisp rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[92vh]"
        >
          {/* Top Bar */}
          <div className="px-6 py-4 border-b border-muted-border flex items-center justify-between bg-surface-container-low shrink-0">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 rounded-full bg-secondary-fixed text-primary text-xs font-bold">
                {item.province}
              </span>
              <span className="text-xs text-on-surface-variant font-medium">
                Photo {currentIndex + 1} of {items.length}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="h-11 w-11 flex items-center justify-center rounded-lg bg-surface border border-muted-border text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-xl">close</span>
            </button>
          </div>

          {/* Image Canvas with Nav Arrows */}
          <div className="relative flex-1 bg-black/95 flex items-center justify-center overflow-hidden min-h-[320px] max-h-[60vh]">
            <BrandImage
              src={item.image}
              alt={item.title}
              className="max-h-full max-w-full object-contain"
              referrerPolicy="no-referrer"
            />

            {/* Prev Button */}
            {currentIndex > 0 && (
              <button
                type="button"
                onClick={() => onNavigate(items[currentIndex - 1])}
                aria-label="Previous photo"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-2xl">arrow_back</span>
              </button>
            )}

            {/* Next Button */}
            {currentIndex < items.length - 1 && (
              <button
                type="button"
                onClick={() => onNavigate(items[currentIndex + 1])}
                aria-label="Next photo"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-2xl">arrow_forward</span>
              </button>
            )}
          </div>

          {/* Caption & Safety Details */}
          <div className="p-6 bg-surface-crisp border-t border-muted-border space-y-2 shrink-0">
            <div className="flex items-center justify-between">
              <h3 id="lightbox-title" className="font-serif text-lg sm:text-xl font-bold text-primary">
                {item.title}
              </h3>
              <span className="text-xs text-on-surface-variant">{item.date}</span>
            </div>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              {item.caption}
            </p>
            {item.captionDari && (
              <p className="text-xs sm:text-sm text-secondary leading-relaxed pt-1" dir="rtl">
                {item.captionDari}
              </p>
            )}
            <div className="pt-2 flex items-center gap-1.5 text-[11px] text-on-surface-variant border-t border-muted-border/60">
              <span aria-hidden="true" className="material-symbols-outlined text-tertiary-container text-sm">verified_user</span>
              <span>Illustrative imagery. Captions use province-level locations only.</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
