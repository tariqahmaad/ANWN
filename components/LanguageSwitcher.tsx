'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export type Lang = 'en' | 'fa' | 'ps';

interface LanguageSwitcherProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  /** `onPrimary` sits on the dark utility ribbon; `surface` on light panels. */
  tone?: 'onPrimary' | 'surface';
  /** `sm` = 32px utility-bar control, `md` = 44px touch target (drawer). */
  size?: 'sm' | 'md';
  /** Stretch to the container width (mobile drawer). */
  fullWidth?: boolean;
  /** Unique per rendered instance so the two switchers animate independently. */
  groupId: string;
  onSelect?: () => void;
  /** Localized group label (defaults to English). */
  ariaLabel?: string;
}

interface LangOption {
  id: Lang;
  /** Utility-bar label — the language's own short form. */
  short: string;
  /** Drawer label — the language's own full form. */
  label: string;
  /** Screen-reader / tooltip name, bilingual. */
  accessibleName: string;
  langTag: string;
  rtl: boolean;
}

const LANGS: LangOption[] = [
  { id: 'en', short: 'EN', label: 'English', accessibleName: 'English', langTag: 'en', rtl: false },
  { id: 'fa', short: 'دری', label: 'دری', accessibleName: 'Dari · دری', langTag: 'fa', rtl: true },
  { id: 'ps', short: 'پښتو', label: 'پښتو', accessibleName: 'Pashto · پښتو', langTag: 'ps', rtl: true },
];

/**
 * Language switcher (docs/05 §4, docs/04 §2).
 *
 * A single segmented control rather than a menu: all three languages stay
 * visible, one click switches, and the same component renders in the dark
 * utility ribbon and the light mobile drawer. Deliberate choices:
 *
 * - **No icon inside the track.** The previous layout put a `translate`
 *   glyph inside the pill, which read as a fourth, disabled segment and made
 *   the active language look cramped against it. The native labels ("EN",
 *   "دری", "پښتو") are the affordance; context is supplied by the row label
 *   in the drawer and by the group's accessible name everywhere.
 * - **Fixed LTR order.** `dir="ltr"` keeps EN · دری · پښتو in the same
 *   visual order in every locale, so the control does not mirror or jump
 *   under the user's cursor when they switch to a right-to-left language.
 *   Arrow-key movement therefore matches the physical order.
 * - **Equal segments + one sliding thumb.** The active language is a filled
 *   pill that animates between fixed slots (spring, or instant when the OS
 *   asks for reduced motion), so the control never reflows.
 * - **44px targets in the drawer**, 32px in the dense ribbon (the drawer is
 *   the ≥44px fallback required by AGENTS §3.5).
 */
export default function LanguageSwitcher({
  lang,
  onLangChange,
  tone = 'onPrimary',
  size = 'sm',
  fullWidth = false,
  groupId,
  onSelect,
  ariaLabel = 'Language selection',
}: LanguageSwitcherProps) {
  const reduceMotion = useReducedMotion();
  const buttonsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const isDark = tone === 'onPrimary';
  const isLarge = size === 'md';

  const select = (id: Lang) => {
    onLangChange(id);
    onSelect?.();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const lastIndex = LANGS.length - 1;
    let nextIndex: number | null = null;

    // The track is always LTR, so physical arrow direction is the tab order.
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = index === lastIndex ? 0 : index + 1;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = index === 0 ? lastIndex : index - 1;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = lastIndex;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    select(LANGS[nextIndex].id);
    buttonsRef.current[nextIndex]?.focus();
  };

  return (
    <div dir="ltr" className={`${fullWidth ? 'flex w-full' : 'inline-flex'} items-center gap-2`}>
      {/* Context cue, outside the interactive track so it never reads as a
          fourth segment. The drawer already labels the row, so it is omitted
          there to keep the full-width control edge-to-edge. */}
      {!fullWidth && (
        <span
          aria-hidden="true"
          className={`material-symbols-outlined text-[15px] ${isDark ? 'text-mint-soft' : 'text-secondary'}`}
        >
          language
        </span>
      )}

      <div
        role="radiogroup"
        aria-label={ariaLabel}
        aria-orientation="horizontal"
        dir="ltr"
        className={`${fullWidth ? 'flex w-full' : 'inline-flex'} items-center rounded-full ${
          isLarge ? 'gap-1 p-1' : 'gap-0.5 p-0.5'
        } ${
          isDark
            ? 'border border-surface-crisp/25 bg-surface-crisp/10 shadow-inner'
            : 'border border-muted-border bg-surface-container'
        }`}
      >
      {LANGS.map((item, index) => {
        const isActive = lang === item.id;
        return (
          <button
            key={item.id}
            ref={(element) => {
              buttonsRef.current[index] = element;
            }}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={item.accessibleName}
            title={item.accessibleName}
            tabIndex={isActive ? 0 : -1}
            onClick={() => select(item.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`relative isolate flex items-center justify-center rounded-full font-label-sm transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isLarge ? 'h-11 px-3 text-[13px]' : 'h-7 px-3 text-[12px]'
            } ${fullWidth ? 'flex-1' : isLarge ? 'min-w-[64px]' : 'min-w-[52px]'} ${
              isDark ? 'focus-visible:outline-primary-fixed-dim' : 'focus-visible:outline-secondary'
            } ${
              isActive
                ? `font-bold ${isDark ? 'text-primary' : 'text-on-primary'}`
                : isDark
                  ? 'font-semibold text-surface-container-high hover:bg-surface-crisp/15 hover:text-surface'
                  : 'font-semibold text-on-surface-variant hover:bg-surface-crisp/70 hover:text-primary'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={`lang-thumb-${groupId}`}
                aria-hidden="true"
                className={`absolute inset-0 -z-10 rounded-full shadow-sm ${
                  isDark ? 'bg-surface-crisp' : 'bg-primary'
                }`}
                transition={
                  reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 460, damping: 38 }
                }
              />
            )}
            <span
              className={`relative z-10 ${item.rtl ? 'tracking-normal' : ''}`}
              lang={item.langTag}
              dir={item.rtl ? 'rtl' : 'ltr'}
            >
              {isLarge ? item.label : item.short}
            </span>
          </button>
        );
      })}
      </div>
    </div>
  );
}
