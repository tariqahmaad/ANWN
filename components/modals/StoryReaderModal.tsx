'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Story } from '@/lib/data';
import { useToast } from '@/components/Toast';
import { useModalA11y } from '@/lib/useModalA11y';

interface StoryReaderModalProps {
  story: Story | null;
  onClose: () => void;
  onSelectProgram?: (programId: string) => void;
}

export default function StoryReaderModal({
  story,
  onClose,
  onSelectProgram,
}: StoryReaderModalProps) {
  const { showToast } = useToast();
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');

  const panelRef = useModalA11y<HTMLDivElement>({
    open: Boolean(story),
    onClose,
  });

  if (!story) return null;

  const handleCopyQuote = () => {
    if (story.pullQuote) {
      navigator.clipboard?.writeText(`"${story.pullQuote}" — ${story.personName}, Afghanistan National Women's Network`);
      showToast('Inspirational quote copied to clipboard!', 'success', 'format_quote');
    }
  };

  const handleShareStory = async () => {
    // No per-view URLs exist in this prototype, so sharing the address bar
    // would share the homepage. Share the story itself instead.
    const text = `${story.title} — ${story.personName}, ${story.province}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: story.title, text });
      } else {
        await navigator.clipboard.writeText(text);
        showToast('Story summary copied to clipboard.', 'success', 'share');
      }
    } catch {
      showToast('Sharing was cancelled.', 'info', 'share');
    }
  };

  const fontSizeClass =
    fontSize === 'large'
      ? 'text-lg sm:text-xl leading-relaxed'
      : fontSize === 'xlarge'
      ? 'text-xl sm:text-2xl leading-loose'
      : 'text-base sm:text-lg leading-relaxed';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-primary/60 backdrop-blur-md"
        />

        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-reader-title"
          tabIndex={-1}
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          className="relative w-full max-w-3xl bg-surface-crisp rounded-3xl shadow-2xl border border-muted-border overflow-hidden z-10 max-h-[90vh] flex flex-col my-auto"
        >
          {/* Header Controls */}
          <div className="px-6 py-4 border-b border-muted-border flex items-center justify-between bg-surface-container-low shrink-0">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-secondary-fixed text-primary text-[11px] font-bold">
                {story.province} Province
              </span>
              <span className="text-xs text-on-surface-variant font-medium hidden sm:inline">
                Verified Autonomous Voice
              </span>
            </div>

            {/* Reading Settings */}
            <div className="flex items-center gap-2">
              {/* Font Size Selector */}
              <div className="flex items-center bg-surface rounded-lg p-1 border border-muted-border">
                <button
                  type="button"
                  onClick={() => setFontSize('normal')}
                  className={`px-2 py-0.5 text-xs font-semibold rounded cursor-pointer ${
                    fontSize === 'normal' ? 'bg-primary text-white' : 'text-on-surface-variant hover:text-primary'
                  }`}
                  aria-label="Normal font size"
                  title="Normal font size"
                >
                  A
                </button>
                <button
                  type="button"
                  onClick={() => setFontSize('large')}
                  className={`px-2 py-0.5 text-xs font-semibold rounded cursor-pointer ${
                    fontSize === 'large' ? 'bg-primary text-white' : 'text-on-surface-variant hover:text-primary'
                  }`}
                  aria-label="Larger font size"
                  title="Larger font size"
                >
                  A+
                </button>
                <button
                  type="button"
                  onClick={() => setFontSize('xlarge')}
                  className={`px-2 py-0.5 text-xs font-semibold rounded cursor-pointer ${
                    fontSize === 'xlarge' ? 'bg-primary text-white' : 'text-on-surface-variant hover:text-primary'
                  }`}
                  aria-label="Extra large font size"
                  title="Extra large font size"
                >
                  A++
                </button>
              </div>

              {/* Share */}
              <button
                type="button"
                onClick={handleShareStory}
                aria-label="Share story"
                className="p-1.5 rounded-lg bg-surface border border-muted-border text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                title="Share Story"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-lg">share</span>
              </button>

              {/* Close */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="h-11 w-11 flex items-center justify-center rounded-lg bg-surface border border-muted-border text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                title="Close"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>
          </div>

          {/* Scrollable Story Body */}
          <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
            {/* Story Title & Person */}
            <div>
              <div className="text-secondary font-semibold text-xs tracking-wider uppercase mb-1">
                Field Narrative
              </div>
              <h2 id="story-reader-title" className="font-headline-lg text-2xl sm:text-3xl text-primary font-bold">
                {story.title}
              </h2>
              <div className="flex items-center gap-3 mt-2 text-sm text-on-surface-variant">
                <span className="font-semibold text-primary">{story.personName}</span>
                <span>•</span>
                <span>{story.province} Hub</span>
                <span>•</span>
                <span className="text-tertiary-container font-medium">Documented {story.date}</span>
              </div>
            </div>

            {/* Audio narration is not produced for the prototype. */}
            <div className="p-4 rounded-2xl bg-surface-container border border-muted-border flex items-start gap-3">
              <span aria-hidden="true" className="material-symbols-outlined text-tertiary-container text-xl shrink-0">
                volume_off
              </span>
              <div>
                <p className="text-xs font-semibold text-primary">Audio narration not available in this preview</p>
                <p className="text-[11px] text-on-surface-variant mt-0.5 leading-relaxed">
                  Voice-altered oral testimony will be published once the participant has approved the recording.
                </p>
              </div>
            </div>

            {/* Pull Quote Spotlight Box */}
            <div className="relative p-6 rounded-2xl bg-surface-container border-s-4 border-secondary shadow-sm">
              <span aria-hidden="true" className="material-symbols-outlined text-4xl text-secondary/30 absolute top-4 right-4">
                format_quote
              </span>
              <p className="font-serif italic text-lg sm:text-xl text-primary font-medium leading-relaxed pe-8">
                &ldquo;{story.pullQuote}&rdquo;
              </p>
              <div className="mt-3 flex items-center justify-between pt-2 border-t border-muted-border/60">
                <span className="text-xs font-bold text-secondary">{story.personName}</span>
                <button
                  type="button"
                  onClick={handleCopyQuote}
                  className="inline-flex items-center gap-1 text-xs text-primary hover:text-secondary font-semibold cursor-pointer"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-sm">content_copy</span>
                  <span>Copy Quote</span>
                </button>
              </div>
            </div>

            {/* Narrative Body */}
            <div className={`text-slate-text/90 font-serif ${fontSizeClass} space-y-4`}>
              <p>{story.excerpt}</p>
              <p>{story.body}</p>
            </div>

            {/* Safeguard & Verification Footer */}
            <div className="p-4 rounded-xl bg-surface-container-low border border-muted-border text-xs text-on-surface-variant space-y-1">
              <div className="flex items-center gap-1.5 text-primary font-bold">
                <span aria-hidden="true" className="material-symbols-outlined text-tertiary-container text-base">verified_user</span>
                <span>Consent &amp; Publication Standards</span>
              </div>
              <p>
                Published under documented, informed consent, with a pseudonym and province-level location only. Identifiers, home coordinates, and facial imagery are withheld from publication.
              </p>
            </div>
          </div>

          {/* Footer CTA */}
          <div className="p-4 sm:p-5 border-t border-muted-border bg-surface-container-low flex items-center justify-between shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-muted-border text-primary hover:bg-surface text-xs font-bold transition-colors cursor-pointer"
            >
              Close Reader
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                if (onSelectProgram) onSelectProgram(story.programId);
              }}
              className="px-6 py-2.5 rounded-full bg-primary hover:bg-secondary text-white text-xs font-bold shadow-md transition-colors cursor-pointer inline-flex items-center gap-1.5"
            >
              <span>Explore Associated Program</span>
              <span aria-hidden="true" className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
