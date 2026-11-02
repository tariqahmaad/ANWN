'use client';

import React from 'react';
import { TRANSLATIONS } from '@/lib/data';
import type { Lang } from '@/components/LanguageSwitcher';

interface TranslationNoticeProps {
  lang: Lang;
  onDismiss: () => void;
}

/**
 * Translation-fallback notice — docs/05 §4 "Notice (translation fallback)".
 * Shown once per page while a locale's long-form content is still English:
 * the page never looks untranslated without explanation, and the reader is
 * told which language the body text is in. English is the source of truth
 * (docs/04 §2), so the notice is never rendered for `en`.
 */
export default function TranslationNotice({ lang, onDismiss }: TranslationNoticeProps) {
  if (lang === 'en') return null;
  const t = TRANSLATIONS[lang];
  const english = TRANSLATIONS.en;

  return (
    <aside
      aria-label={`${t.translationNoticeTitle} — ${english.translationNoticeTitle}`}
      className="w-full border-b border-secondary-fixed-dim bg-secondary-fixed/60"
    >
      <div className="mx-auto flex max-w-7xl items-start gap-3 px-4 py-2.5 sm:items-center sm:px-6 lg:px-12">
        <span aria-hidden="true" className="material-symbols-outlined mt-0.5 shrink-0 text-[18px] text-secondary sm:mt-0">
          translate
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-label-sm text-[12px] font-semibold leading-snug text-on-secondary-fixed">
            {t.translationNoticeTitle}
          </p>
          <p className="font-body-sm text-[12px] leading-snug text-on-secondary-fixed-variant">
            {t.translationNoticeBody}
          </p>
          <p className="font-body-sm text-[11px] leading-snug text-on-surface-variant">
            <span dir="ltr" lang="en">
              ({english.translationNoticeTitle})
            </span>
          </p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          className="flex h-11 w-11 shrink-0 -my-1.5 items-center justify-center rounded-full text-on-secondary-fixed-variant transition-colors hover:bg-surface-crisp hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          aria-label={`${t.translationDismiss} / ${english.translationDismiss}`}
          title={`${t.translationDismiss} / ${english.translationDismiss}`}
        >
          <span aria-hidden="true" className="material-symbols-outlined text-lg">
            close
          </span>
        </button>
      </div>
    </aside>
  );
}
