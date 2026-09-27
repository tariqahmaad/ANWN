'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Story } from '@/lib/data';
import { useToast } from '@/components/Toast';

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
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlayingAudio) {
      interval = setInterval(() => {
        setAudioProgress((prev) => {
          if (prev >= 100) {
            setIsPlayingAudio(false);
            return 0;
          }
          return prev + 2;
        });
      }, 500);
    }
    return () => clearInterval(interval);
  }, [isPlayingAudio]);

  if (!story) return null;

  const handleCopyQuote = () => {
    if (story.pullQuote) {
      navigator.clipboard?.writeText(`"${story.pullQuote}" — ${story.personName}, Afghanistan National Women's Network`);
      showToast('Inspirational quote copied to clipboard!', 'success', 'format_quote');
    }
  };

  const handleShareStory = () => {
    if (navigator.share) {
      navigator.share({
        title: story.title,
        text: story.pullQuote,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location.href);
      showToast('Story link copied to clipboard!', 'success', 'share');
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
              <span className="text-xs text-outline font-medium hidden sm:inline">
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
                    fontSize === 'normal' ? 'bg-primary text-white' : 'text-outline hover:text-primary'
                  }`}
                  title="Normal font size"
                >
                  A
                </button>
                <button
                  type="button"
                  onClick={() => setFontSize('large')}
                  className={`px-2 py-0.5 text-xs font-semibold rounded cursor-pointer ${
                    fontSize === 'large' ? 'bg-primary text-white' : 'text-outline hover:text-primary'
                  }`}
                  title="Larger font size"
                >
                  A+
                </button>
                <button
                  type="button"
                  onClick={() => setFontSize('xlarge')}
                  className={`px-2 py-0.5 text-xs font-semibold rounded cursor-pointer ${
                    fontSize === 'xlarge' ? 'bg-primary text-white' : 'text-outline hover:text-primary'
                  }`}
                  title="Extra large font size"
                >
                  A++
                </button>
              </div>

              {/* Share */}
              <button
                type="button"
                onClick={handleShareStory}
                className="p-1.5 rounded-lg bg-surface border border-muted-border text-outline hover:text-primary transition-colors cursor-pointer"
                title="Share Story"
              >
                <span className="material-symbols-outlined text-lg">share</span>
              </button>

              {/* Close */}
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg bg-surface border border-muted-border text-outline hover:text-primary transition-colors cursor-pointer"
                title="Close"
              >
                <span className="material-symbols-outlined text-lg">close</span>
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
              <h2 className="font-headline-lg text-2xl sm:text-3xl text-primary font-bold">
                {story.title}
              </h2>
              <div className="flex items-center gap-3 mt-2 text-sm text-outline">
                <span className="font-semibold text-primary">{story.personName}</span>
                <span>•</span>
                <span>{story.province} Hub</span>
                <span>•</span>
                <span className="text-teal font-medium">Documented 2024</span>
              </div>
            </div>

            {/* Simulated Audio Narration Snippet Player */}
            <div className="p-4 rounded-2xl bg-secondary-fixed/30 border border-secondary/20 flex flex-col sm:flex-row items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setIsPlayingAudio(!isPlayingAudio);
                  if (!isPlayingAudio) {
                    showToast('Playing anonymized oral testimony snippet', 'info', 'volume_up');
                  }
                }}
                className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center shrink-0 shadow-md hover:bg-secondary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-2xl">
                  {isPlayingAudio ? 'pause' : 'play_arrow'}
                </span>
              </button>
              <div className="w-full">
                <div className="flex items-center justify-between text-xs font-semibold text-primary mb-1">
                  <span>Oral History Audio Snippet (Voice-Altered for Safety)</span>
                  <span>{isPlayingAudio ? `0:${String(Math.floor(audioProgress * 0.25)).padStart(2, '0')}` : '0:25'}</span>
                </div>
                <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-secondary h-full transition-all duration-300 rounded-full"
                    style={{ width: `${audioProgress}%` }}
                  />
                </div>
                <p className="text-[11px] text-outline mt-1">
                  Recorded in strict compliance with FR-38 anonymization protocols.
                </p>
              </div>
            </div>

            {/* Pull Quote Spotlight Box */}
            <div className="relative p-6 rounded-2xl bg-surface-container border-l-4 border-secondary shadow-sm">
              <span className="material-symbols-outlined text-4xl text-secondary/30 absolute top-4 right-4">
                format_quote
              </span>
              <p className="font-serif italic text-lg sm:text-xl text-primary font-medium leading-relaxed pr-8">
                &ldquo;{story.pullQuote}&rdquo;
              </p>
              <div className="mt-3 flex items-center justify-between pt-2 border-t border-muted-border/60">
                <span className="text-xs font-bold text-secondary">{story.personName}</span>
                <button
                  type="button"
                  onClick={handleCopyQuote}
                  className="inline-flex items-center gap-1 text-xs text-primary hover:text-secondary font-semibold cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">content_copy</span>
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
            <div className="p-4 rounded-xl bg-surface-container-low border border-muted-border text-xs text-outline space-y-1">
              <div className="flex items-center gap-1.5 text-primary font-bold">
                <span className="material-symbols-outlined text-teal text-base">verified_user</span>
                <span>Consent & Verification Compliance (FR-38)</span>
              </div>
              <p>
                Consent was granted by {story.personName} with informed understanding of global publication. Personal identifying identifiers, home coordinates, and facial imagery are preserved with digital privacy protections.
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
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
