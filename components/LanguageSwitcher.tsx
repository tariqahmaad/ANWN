'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export type Lang = 'en' | 'fa' | 'ps';

interface LanguageSwitcherProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  /** `onPrimary` sits on the dark utility ribbon; `surface` on light panels. */
  tone?: 'onPrimary' | 'surface';
  /** `sm` = compact utility bar, `md` = 44px touch target (mobile drawer). */
  size?: 'sm' | 'md';
  /** Unique per rendered instance so the two switchers animate independently. */
  groupId: string;
  onSelect?: () => void;
}

const LANGS: { id: Lang; short: string; long: string }[] = [
  { id: 'en', short: 'EN', long: 'English' },
  { id: 'fa', short: 'دری', long: 'Dari · دری' },
  { id: 'ps', short: 'پښتو', long: 'Pashto · پښتو' },
];

/**
 * Language switcher — segmented pill with a sliding thumb.
 * Implements docs/05-design-system §4 "Language switcher": segmented pill,
 * active segment filled, thumb animation, focus-visible, aria-pressed.
 * One control for the whole site (docs/04 §2 trilingual policy).
 */
export default function LanguageSwitcher({
  lang,
  onLangChange,
  tone = 'onPrimary',
  size = 'sm',
  groupId,
  onSelect,
}: LanguageSwitcherProps) {
  const reduceMotion = useReducedMotion();
  const buttonsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const isDark = tone === 'onPrimary';
  const isLarge = size === 'md';

  const select = (id: Lang) => {
    onLangChange(id);
    onSelect?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const lastIndex = LANGS.length - 1;
    let nextIndex: number | null = null;

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIndex = index === lastIndex ? 0 : index + 1;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nextIndex = index === 0 ? lastIndex : index - 1;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = lastIndex;

    if (nextIndex === null) return;
    e.preventDefault();
    const next = LANGS[nextIndex];
    select(next.id);
    buttonsRef.current[nextIndex]?.focus();
  };

  return (
    <div
      className={`inline-flex items-center rounded-full ${
        isLarge ? 'gap-0.5 p-1' : 'gap-0.5 p-0.5'
      } ${
        isDark ? 'bg-primary-container/90 border border-secondary/30' : 'bg-surface-container border border-muted-border'
      }`}
      role="radiogroup"
      aria-label="Language selection"
    >
      <span
        className={`material-symbols-outlined shrink-0 ${
          isLarge ? 'text-[18px] mx-1.5' : 'text-[15px] mx-1'
        } ${isDark ? 'text-mint' : 'text-secondary'}`}
        aria-hidden="true"
      >
        translate
      </span>

      {LANGS.map((item, index) => {
        const isActive = lang === item.id;
        return (
          <button
            key={item.id}
            ref={(el) => {
              buttonsRef.current[index] = el;
            }}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={item.long}
            title={item.long}
            onClick={() => select(item.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`relative isolate rounded-full font-label-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isLarge
                ? 'px-3 h-11 min-w-[52px] text-[13px]'
                : 'px-2.5 h-8 min-w-[38px] text-[12px]'
            } ${
              isDark
                ? 'focus-visible:outline-primary-fixed-dim'
                : 'focus-visible:outline-secondary'
            } ${
              isActive
                ? isDark
                  ? 'text-primary font-bold'
                  : 'text-white font-bold'
                : isDark
                  ? 'text-surface-container-high hover:text-surface'
                  : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={`lang-thumb-${groupId}`}
                aria-hidden="true"
                className={`absolute inset-0 -z-10 rounded-full ${
                  isDark ? 'bg-surface-crisp' : 'bg-primary'
                }`}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 420, damping: 34 }
                }
              />
            )}
            <span className="relative z-10">
              {isLarge ? (
                <>
                  {/* Narrow phones get the short code; roomier drawers get the full word. */}
                  <span className="sm:hidden">{item.short}</span>
                  <span className="hidden sm:inline">{item.long.split(' · ')[0]}</span>
                </>
              ) : (
                item.short
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
