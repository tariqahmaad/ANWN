'use client';

import React, { useState, useMemo, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROGRAMS_DATA, LIVELIHOOD_MODELS, SUCCESS_STORIES, NEWS_STORIES, RESOURCES_DATA, type NewsItem } from '@/lib/data';
import { useModalA11y } from '@/lib/useModalA11y';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
  onSelectProgram?: (programId: string) => void;
  /** Open a library document straight from a result (no dead-end page hop). */
  onOpenDocument?: (docType: string) => void;
  /** Open the dispatch reader straight from a result. */
  onSelectNews?: (news: NewsItem) => void;
}

export default function SearchModal({
  isOpen,
  onClose,
  onNavigate,
  onSelectProgram,
  onOpenDocument,
  onSelectNews,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClose = useCallback(() => {
    setQuery('');
    onClose();
  }, [onClose]);

  const panelRef = useModalA11y<HTMLDivElement>({
    open: isOpen,
    onClose: handleClose,
    initialFocusRef: inputRef,
  });

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();

    const results: Array<{
      id: string;
      title: string;
      subtitle: string;
      category: string;
      icon: string;
      action: () => void;
    }> = [];

    // Search Programs
    PROGRAMS_DATA.forEach((prog) => {
      if (
        prog.title.toLowerCase().includes(q) ||
        prog.description.toLowerCase().includes(q) ||
        prog.categoryLabel.toLowerCase().includes(q) ||
        prog.titleDari.toLowerCase().includes(q)
      ) {
        results.push({
          id: `prog-${prog.id}`,
          title: prog.title,
          subtitle: `${prog.categoryLabel} • ${prog.stats}`,
          category: 'Programs',
          icon: 'school',
          action: () => {
            onNavigate('programs');
            if (onSelectProgram) onSelectProgram(prog.id);
            onClose();
          },
        });
      }
    });

    // Search Livelihood Models (M1–M8)
    LIVELIHOOD_MODELS.forEach((model) => {
      if (
        model.title.toLowerCase().includes(q) ||
        model.code.toLowerCase().includes(q) ||
        model.description.toLowerCase().includes(q) ||
        model.skills.some((s) => s.toLowerCase().includes(q))
      ) {
        results.push({
          id: `model-${model.code}`,
          title: `${model.code}: ${model.title}`,
          subtitle: `${model.sector} • Timeline: ${model.incomeTimeline}`,
          category: 'Track 2 Livelihoods',
          icon: 'work',
          action: () => {
            onNavigate('programs');
            onClose();
          },
        });
      }
    });

    // Search Stories
    SUCCESS_STORIES.forEach((story) => {
      if (
        story.personName.toLowerCase().includes(q) ||
        story.title.toLowerCase().includes(q) ||
        story.province.toLowerCase().includes(q) ||
        story.pullQuote.toLowerCase().includes(q)
      ) {
        results.push({
          id: `story-${story.id}`,
          title: `${story.personName} (${story.province} Province)`,
          subtitle: story.title,
          category: 'Stories',
          icon: 'auto_stories',
          action: () => {
            onNavigate('stories');
            onClose();
          },
        });
      }
    });

    // Search News & Dispatches
    NEWS_STORIES.forEach((news) => {
      if (
        news.title.toLowerCase().includes(q) ||
        news.summary.toLowerCase().includes(q) ||
        news.category.toLowerCase().includes(q)
      ) {
        results.push({
          id: `news-${news.id}`,
          title: news.title,
          subtitle: `${news.category} • ${news.date}`,
          category: 'Dispatches',
          icon: 'campaign',
          action: () => {
            if (onSelectNews) onSelectNews(news);
            else onNavigate('news-events');
            onClose();
          },
        });
      }
    });

    // Search Resources
    RESOURCES_DATA.forEach((res) => {
      if (
        res.title.toLowerCase().includes(q) ||
        res.categoryLabel.toLowerCase().includes(q) ||
        res.description.toLowerCase().includes(q)
      ) {
        results.push({
          id: `res-${res.id}`,
          title: res.title,
          subtitle: `${res.categoryLabel} • ${res.fileSize}`,
          category: 'Resources',
          icon: 'description',
          action: () => {
            if (onOpenDocument) onOpenDocument(res.id);
            else onNavigate('resources');
            onClose();
          },
        });
      }
    });

    return results.slice(0, 10);
  }, [query, onNavigate, onSelectProgram, onOpenDocument, onSelectNews, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 sm:px-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-primary/40 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site search"
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl bg-surface-crisp rounded-3xl shadow-2xl border border-muted-border overflow-hidden z-10"
          >
            {/* Search Input Bar */}
            <div className="p-4 sm:p-5 border-b border-muted-border flex items-center gap-3">
              <span aria-hidden="true" className="material-symbols-outlined text-secondary text-2xl">search</span>
              <input
                ref={inputRef}
                type="text"
                aria-label="Search the site"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search programs, livelihood models, stories, dispatches..."
                className="w-full text-base sm:text-lg font-medium text-primary placeholder-outline focus:outline-none bg-transparent"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="text-on-surface-variant hover:text-primary p-1 rounded-full cursor-pointer"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-lg">close</span>
                </button>
              )}
              <kbd className="hidden sm:inline-block px-2 py-0.5 text-[11px] font-mono font-semibold bg-surface-container text-on-surface-variant rounded border border-muted-border">
                ESC
              </kbd>
            </div>

            {/* Suggestions / Results */}
            <div className="max-h-[60vh] overflow-y-auto p-3">
              <div role="status" aria-live="polite" className="sr-only">
                {query.trim() === ''
                  ? ''
                  : `${searchResults.length} ${searchResults.length === 1 ? 'result' : 'results'} found.`}
              </div>
              {query.trim() === '' ? (
                <div className="p-6 text-center">
                  <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-4">
                    Quick Navigation Suggestions
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {[
                      { label: 'Track 2 Models (M1–M8)', path: 'programs?tab=livelihoods' },
                      { label: 'Fatima’s Story', path: 'stories' },
                      { label: 'Women in Leadership', path: 'programs?program=women-in-leadership' },
                      { label: 'Annual Financial Audit', doc: 'audit-2023' },
                      { label: 'UN CEDAW Submission', doc: 'cedaw-shadow-report-2024' },
                      { label: 'Donate & Ways to Give', path: 'donate' },
                    ].map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => {
                          if ('doc' in item && item.doc && onOpenDocument) onOpenDocument(item.doc);
                          else if ('path' in item && item.path) onNavigate(item.path);
                          onClose();
                        }}
                        className="px-3 py-1.5 rounded-full bg-surface-container text-xs font-medium text-primary hover:bg-secondary-fixed hover:text-primary transition-colors cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : searchResults.length > 0 ? (
                <div className="space-y-1">
                  {searchResults.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.action}
                      className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-surface-container transition-all text-start group cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-secondary-fixed/50 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                          <span aria-hidden="true" className="material-symbols-outlined text-lg">{item.icon}</span>
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-primary group-hover:text-secondary transition-colors">
                            {item.title}
                          </h4>
                          <p className="text-xs text-on-surface-variant">{item.subtitle}</p>
                        </div>
                      </div>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-surface-container-high text-secondary shrink-0">
                        {item.category}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-on-surface-variant">
                  <span aria-hidden="true" className="material-symbols-outlined text-4xl mb-2 text-on-surface-variant/60">
                    manage_search
                  </span>
                  <p className="text-sm font-medium">No results found for &ldquo;{query}&rdquo;</p>
                  <p className="text-xs mt-1 text-on-surface-variant/70">
                    Try searching for &quot;M1&quot;, &quot;artisan&quot;, &quot;literacy&quot;, or &quot;leadership&quot;.
                  </p>
                </div>
              )}
            </div>

            {/* Footer Bar */}
            <div className="p-3 bg-surface-container-low border-t border-muted-border flex items-center justify-between text-[11px] text-on-surface-variant px-5">
              <span>Press <kbd className="font-mono bg-surface px-1 py-0.5 rounded border border-muted-border">Cmd+K</kbd> anywhere to open</span>
              <button
                type="button"
                onClick={handleClose}
                className="text-secondary font-semibold hover:underline cursor-pointer"
              >
                Close Search
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
