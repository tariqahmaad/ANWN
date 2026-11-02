'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SUCCESS_STORIES, Story, PLACEHOLDER_IMAGE } from '@/lib/data';
import StoryReaderModal from '@/components/modals/StoryReaderModal';
import BrandImage from '@/components/BrandImage';
import { useToast } from '@/components/Toast';
import { copyText } from '@/lib/utils';

interface StoriesViewProps {
  onNavigate: (path: string) => void;
  onSelectProgram: (programId: string) => void;
}

export default function StoriesView({ onNavigate, onSelectProgram }: StoriesViewProps) {
  const { showToast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [readingStory, setReadingStory] = useState<Story | null>(null);

  const categories = ['all', 'Leadership & Education', 'Economic Autonomy', 'Human Rights'];

  const consentedStories = SUCCESS_STORIES.filter((s) => s.consentOnFile === true);

  const filteredStories =
    selectedCategory === 'all'
      ? consentedStories
      : consentedStories.filter((s) => s.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  const handleQuickCopyQuote = async (quote: string, author: string) => {
    const copied = await copyText(`"${quote}" — ${author}, Afghanistan National Women's Network`);
    if (copied) {
      showToast('Quote copied to clipboard!', 'success', 'format_quote');
    } else {
      showToast('Copy blocked by browser — select the quote manually.', 'warning', 'info');
    }
  };

  return (
    <div className="w-full pb-20">
      {/* Title Strip */}
      <section className="bg-primary text-surface py-12 md:py-16 border-b border-primary-container">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex items-center gap-2 text-primary-fixed-dim font-label-sm text-xs mb-3">
            <button
              onClick={() => onNavigate('home')}
              className="hover:text-surface transition-colors cursor-pointer"
            >
              Home
            </button>
            <span>/</span>
            <button
              onClick={() => onNavigate('about-us')}
              className="hover:text-surface transition-colors cursor-pointer"
            >
              About Us
            </button>
            <span>/</span>
            <span className="text-surface font-semibold">Success Stories</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed/20 border border-secondary-fixed/40 text-mint-soft text-xs font-semibold uppercase tracking-wider mb-3">
                <span className="material-symbols-outlined text-[15px]">verified</span>
                Verified Beneficiary Testimonies
              </div>
              <h1 className="font-headline-lg tracking-tight text-surface">
                Voices of Resilience & Sovereignty
              </h1>
              <p className="font-body-md text-surface-variant max-w-2xl mt-3 text-base md:text-lg leading-relaxed">
                Firsthand accounts from women who have turned closed classrooms into underground digital hubs,
                established independent production cooperatives, and defended constitutional human rights.
              </p>
            </div>

            {/* Media & Consent Safety Disclaimer (04 §4) */}
            <div className="bg-primary-container/80 border border-secondary/30 rounded-2xl p-4 max-w-sm text-xs text-surface-variant leading-relaxed">
              <div className="flex items-center gap-2 text-mint-soft font-semibold mb-1">
                <span className="material-symbols-outlined text-[16px]">lock</span>
                Strict Digital Safety Policy
              </div>
              All stories are published strictly with documented, informed consent. Names and specific street
              addresses are safeguarded through verified pseudonyms to protect participants from retaliation.
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="bg-surface-crisp border-b border-muted-border py-4 sticky top-[120px] z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2.5 min-h-[44px] inline-flex items-center rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-surface-container text-on-surface-variant hover:text-primary hover:bg-surface-container-high'
                }`}
              >
                {cat === 'all' ? 'All Stories' : cat}
              </button>
            ))}
          </div>

          <div className="text-xs text-on-surface-variant font-medium">
            Showing <strong>{filteredStories.length}</strong> verified accounts
          </div>
        </div>
      </section>

      {/* Story Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-10">
        {filteredStories.length === 0 && (
          <div role="status" className="bg-surface-crisp rounded-3xl border border-muted-border p-10 text-center space-y-3">
            <span aria-hidden="true" className="material-symbols-outlined text-4xl text-on-surface-variant/60">
              auto_stories
            </span>
            <p className="font-headline-sm text-lg text-primary">No consented accounts in this category yet</p>
            <p className="font-body-sm text-xs text-on-surface-variant max-w-sm mx-auto">
              Stories publish only after documented informed consent. Choose “All Stories” to see the rest.
            </p>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStories.map((story) => (
            <motion.article
              whileHover={{ y: -6 }}
              key={story.id}
              className="bg-surface-crisp rounded-3xl border border-muted-border overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
            >
              {/* Image banner */}
              <div>
                <div className="relative h-56 bg-primary-container overflow-hidden">
                  {story.isAnonymized ? (
                    /* A face photo would contradict the pseudonym (AGENTS §5 / §6.2). */
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-primary-container">
                      <div className="w-14 h-14 rounded-full bg-secondary/30 flex items-center justify-center text-mint-soft">
                        <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                          visibility_off
                        </span>
                      </div>
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-mint-soft text-center px-6">
                        {story.province}
                      </span>
                    </div>
                  ) : (
                    <BrandImage
                      src={story.photo || PLACEHOLDER_IMAGE}
                      alt={story.title}
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <div className="absolute top-3 start-3 flex flex-wrap gap-2">
                    {!story.isAnonymized && (
                      <span className="px-2.5 py-1 rounded-full bg-primary/90 backdrop-blur-md text-white font-label-sm text-[11px] font-semibold">
                        {story.province}
                      </span>
                    )}
                    {story.isAnonymized && (
                      <span className="px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-mint-soft font-label-sm text-[10px] flex items-center gap-1">
                        <span className="material-symbols-outlined text-[12px]">security</span>
                        Pseudonym Protected
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-3 end-3">
                    <span className="px-2 py-0.5 rounded-md bg-surface-crisp/90 text-primary font-mono text-[10px] font-bold">
                      {story.date}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-tertiary-container uppercase tracking-wider">
                      {story.category}
                    </span>
                    <span className="text-on-surface-variant">•</span>
                    <span className="text-xs font-bold text-primary">{story.personName}</span>
                  </div>

                  <h2 className="font-headline-sm text-lg font-bold text-primary leading-snug hover:text-secondary transition-colors">
                    {story.title}
                  </h2>

                  <blockquote className="font-serif italic text-xs text-on-surface-variant border-s-2 border-secondary ps-3 py-1 my-3 bg-surface-container rounded-e">
                    &ldquo;{story.pullQuote}&rdquo;
                  </blockquote>

                  <p className="text-xs text-on-surface-variant line-clamp-3 leading-relaxed">
                    {story.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-muted-border/60 mt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleQuickCopyQuote(story.pullQuote, story.personName)}
                  className="inline-flex min-h-[44px] items-center gap-1 text-xs text-on-surface-variant hover:text-primary font-semibold cursor-pointer"
                  title="Copy Quote"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-sm">content_copy</span>
                  <span>Quote</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProgram(story.programId)}
                    className="text-xs text-primary font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Program</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setReadingStory(story)}
                    className="px-4 py-2 rounded-full bg-primary hover:bg-secondary text-white text-xs font-bold transition-colors cursor-pointer inline-flex items-center gap-1"
                  >
                    <span>Read Story</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Immersive Story Reader Modal with Audio Snippet and Font Sizer */}
      <StoryReaderModal
        story={readingStory}
        onClose={() => setReadingStory(null)}
        onSelectProgram={onSelectProgram}
      />
    </div>
  );
}
