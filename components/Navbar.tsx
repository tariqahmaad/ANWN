'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { TRANSLATIONS } from '@/lib/data';
import LanguageSwitcher from '@/components/LanguageSwitcher';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  lang: 'en' | 'fa' | 'ps';
  onLangChange: (lang: 'en' | 'fa' | 'ps') => void;
  onOpenDonate: () => void;
  onOpenContact: () => void;
  onOpenSearch?: () => void;
}

interface NavChild {
  label: string;
  target: string;
  /** Render bold — used for section entry points. */
  strong?: boolean;
  badge?: { text: string; tone: 'teal' | 'primary' };
}

interface NavGroup {
  target: string;
  /** Dropdown width on desktop. */
  width: 'w-52' | 'w-64';
  children: NavChild[];
}

/** One drawer row: either a page link, or a section that expands to sub-headers. */
type MenuEntry =
  | { kind: 'link'; id: string; label: string }
  | { kind: 'group'; id: 'about' | 'programs' | 'news'; label: string };

/**
 * Single source of truth for the menu's sub-items (§4 reuse law).
 * The desktop hover dropdowns AND the mobile expand/collapse drawer both
 * render from this — never duplicate a label across the two.
 */
const MENU_GROUPS: Record<'about' | 'programs' | 'news', NavGroup> = {
  about: {
    target: 'about-us',
    width: 'w-52',
    children: [
      { label: 'Who We Are', target: 'about-us', strong: true },
      { label: 'Our Journey (2016–2024)', target: 'about-us' },
      { label: 'Success Stories', target: 'stories', strong: true, badge: { text: 'Verified', tone: 'teal' } },
    ],
  },
  programs: {
    target: 'programs',
    width: 'w-64',
    children: [
      { label: 'All Civic Initiatives', target: 'programs', strong: true },
      { label: 'Women in Leadership Fellowship', target: 'programs' },
      { label: '4-Level Digital Literacy Ladder', target: 'programs' },
      {
        label: 'Track 2: Livelihood Models (M1–M8)',
        target: 'programs',
        strong: true,
        badge: { text: 'Doc 10', tone: 'primary' },
      },
    ],
  },
  news: {
    target: 'news-events',
    width: 'w-52',
    children: [
      { label: 'All Dispatches & News', target: 'news-events', strong: true },
      { label: 'Field Milestones & Events', target: 'news-events' },
      { label: 'Policy Dossiers', target: 'news-events' },
    ],
  },
};

function ChildBadge({ badge }: { badge: NavChild['badge'] }) {
  if (!badge) return null;
  return (
    <span
      className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
        badge.tone === 'teal' ? 'bg-teal-accent/15 text-teal-accent' : 'bg-primary/10 text-primary'
      }`}
    >
      {badge.text}
    </span>
  );
}

/**
 * One recipe for all seven desktop nav buttons (§4.6 — this class-string was
 * duplicated 8×, so the bar's fit could not be tuned in a single place).
 * `whitespace-nowrap` keeps a label like "News & Events" from breaking across
 * two lines. Padding stays `px-1.5` at every width on purpose: the row lives
 * inside `max-w-7xl` + `px-12`, so content is capped at 1184px and the wider
 * Dari/Pashto labels leave no room for roomier padding.
 */
const navBtn = (isActive: boolean) =>
  `flex items-center gap-0.5 whitespace-nowrap px-1.5 py-2 font-label-md text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
    isActive
      ? 'bg-surface-container text-primary font-bold'
      : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
  }`;

export default function Navbar({
  currentPath,
  onNavigate,
  lang,
  onLangChange,
  onOpenDonate,
  onOpenContact,
  onOpenSearch,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [expandedGroups, setExpandedGroups] = useState<string[]>([]);
  const reduceMotion = useReducedMotion();
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  // The drawer is a deliberate superset of the desktop bar: the same seven
  // top-bar entries, plus Partners, which the desktop bar keeps in the footer
  // (FR-3 / docs/03 §3 cap the top nav at seven). One ordered list so flat links
  // and expandable sections can never drift out of sequence (§4).
  const MOBILE_MENU: MenuEntry[] = [
    { kind: 'link', id: 'home', label: t.navHome },
    { kind: 'group', id: 'about', label: t.navAbout },
    { kind: 'group', id: 'programs', label: t.navPrograms },
    { kind: 'group', id: 'news', label: t.navNews },
    { kind: 'link', id: 'resources', label: t.navResources },
    { kind: 'link', id: 'gallery', label: t.navGallery },
    { kind: 'link', id: 'partners', label: t.navPartners },
    { kind: 'link', id: 'contact', label: t.navContact },
  ];

  const toggleGroup = (id: string) => {
    setExpandedGroups((prev) => (prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]));
  };

  // Land on a page → its section's sub-headers are already open (adds only, so a
  // manual collapse on the same page is respected).
  useEffect(() => {
    const match = (Object.keys(MENU_GROUPS) as (keyof typeof MENU_GROUPS)[]).find(
      (key) => MENU_GROUPS[key].target === currentPath
    );
    if (match) {
      setExpandedGroups((prev) => (prev.includes(match) ? prev : [...prev, match]));
    }
  }, [currentPath]);

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    setExpandedGroups([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Utility Ribbon */}
      <div className="bg-primary text-surface-container border-b border-primary-container">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-10 flex flex-nowrap items-center justify-between gap-3 font-label-sm text-[12px]">
          {/* Contact Details */}
          <div className="flex min-w-0 items-center gap-4 sm:gap-6">
            <a
              className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-surface-container-high hover:text-surface transition-colors"
              href="tel:+93700123456"
              title="Call Kabul Headquarters"
            >
              <span className="material-symbols-outlined text-[15px] text-mint-soft">call</span>
              <span className="hidden sm:inline">{t.callUs}</span>
              <span className="sm:hidden">Hotline</span>
            </a>
            <span className="hidden sm:inline text-primary-fixed-dim/40">|</span>
            <a
              className="hidden sm:flex shrink-0 items-center gap-1.5 whitespace-nowrap text-surface-container-high hover:text-surface transition-colors"
              href="mailto:info@anwn.af"
              title="Official Institutional Inquiries"
            >
              <span className="material-symbols-outlined text-[15px] text-mint-soft">mail</span>
              <span>{t.emailUs}</span>
            </a>
          </div>

          {/* The ribbon carries contact details and the language switcher only.
              Search is rendered once, in the main bar — the same control
              appearing in both bars was the main source of clutter (§4.6). */}
          <div className="shrink-0">
            {/* On phones the ribbon is too narrow for the switcher; the mobile
                drawer carries the 44px equivalent instead. */}
            <div className="hidden sm:block">
              <LanguageSwitcher lang={lang} onLangChange={onLangChange} groupId="navbar-ribbon" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="bg-surface/95 backdrop-blur-xl border-b border-muted-border shadow-sm">
        <div className="h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-nowrap items-center justify-between gap-2">
          {/* Brand Logo Lockup — the row's fixed identity block on desktop
              (`xl:shrink-0`), where the nav is visible and nothing may
              collapse behind it. Below xl the nav lives in the drawer, so the
              brand stays shrinkable (`shrink` + `min-w-0`) and long Dari/Pashto
              names ellipsise inside the cap instead of overflowing a 320px
              screen. The logo itself is always `shrink-0`. */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex min-w-0 shrink xl:shrink-0 items-center gap-3 text-start group focus:ring-2 focus:ring-secondary/40 rounded-xl cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden bg-white shadow-inner shrink-0 ring-1 ring-muted-border group-hover:scale-105 transition-transform">
              <Image
                src="/brand/anwn-logo.jpg"
                alt="ANWN logo"
                width={40}
                height={40}
                className="h-full w-full object-cover"
                priority
              />
            </div>
            {/* `flex min-w-0 flex-col` blockifies the spans so `truncate`
                actually ellipsises (on inline elements text-overflow is a
                no-op and the name paints over the nav). The `xl:max-w` cap
                keeps the lockup inside the 1184px row budget in fa/ps. */}
            <div className="flex min-w-0 flex-col xl:max-w-[190px]">
              <span className="truncate whitespace-nowrap font-headline-sm text-lg sm:text-xl text-primary leading-tight tracking-tight font-bold group-hover:text-secondary transition-colors">
                {t.brandName}
              </span>
              <span
                className="hidden 2xl:block truncate whitespace-nowrap font-label-sm text-[11px] text-outline leading-tight"
                dir="rtl"
              >
                {t.brandTagline}
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links with Dropdowns */}
          <nav className="hidden xl:flex shrink-0 items-center gap-0.5">
            {/* 1. Home */}
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className={navBtn(currentPath === 'home')}
            >
              {t.navHome}
            </button>

            {/* 2. About Us ▾ */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('about')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() => handleNavClick('about-us')}
                className={navBtn(currentPath === 'about-us' || currentPath === 'stories')}
                aria-haspopup="true"
                aria-expanded={activeDropdown === 'about'}
              >
                <span>{t.navAbout}</span>
                <span className="material-symbols-outlined text-[15px]">expand_more</span>
              </button>

              <AnimatePresence>
                {activeDropdown === 'about' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className={`absolute top-full start-0 ${MENU_GROUPS.about.width} bg-surface-crisp rounded-2xl shadow-xl border border-muted-border p-2 z-50`}
                  >
                    {MENU_GROUPS.about.children.map((child) => (
                      <button
                        type="button"
                        key={child.label}
                        onClick={() => handleNavClick(child.target)}
                        className={`w-full text-start px-3 py-2 rounded-xl text-xs transition-colors block cursor-pointer ${
                          child.strong
                            ? 'font-semibold text-primary hover:bg-surface-container'
                            : 'text-on-surface-variant hover:bg-surface-container hover:text-primary'
                        } ${child.badge ? 'flex items-center justify-between gap-2' : ''}`}
                      >
                        <span>{child.label}</span>
                        {child.badge && <ChildBadge badge={child.badge} />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 3. Programs ▾ */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('programs')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() => handleNavClick('programs')}
                className={navBtn(currentPath === 'programs')}
                aria-haspopup="true"
                aria-expanded={activeDropdown === 'programs'}
              >
                <span>{t.navPrograms}</span>
                <span className="material-symbols-outlined text-[15px]">expand_more</span>
              </button>

              <AnimatePresence>
                {activeDropdown === 'programs' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className={`absolute top-full start-0 ${MENU_GROUPS.programs.width} bg-surface-crisp rounded-2xl shadow-xl border border-muted-border p-2 z-50`}
                  >
                    {MENU_GROUPS.programs.children.map((child) => (
                      <button
                        type="button"
                        key={child.label}
                        onClick={() => handleNavClick(child.target)}
                        className={`w-full text-start px-3 py-2 rounded-xl text-xs transition-colors block cursor-pointer ${
                          child.strong
                            ? 'font-semibold text-primary hover:bg-surface-container'
                            : 'text-on-surface-variant hover:bg-surface-container hover:text-primary'
                        } ${child.badge ? 'flex items-center justify-between gap-2' : ''}`}
                      >
                        <span>{child.label}</span>
                        {child.badge && <ChildBadge badge={child.badge} />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 4. News & Events ▾ */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('news')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() => handleNavClick('news-events')}
                className={navBtn(currentPath === 'news-events')}
                aria-haspopup="true"
                aria-expanded={activeDropdown === 'news'}
              >
                <span>{t.navNews}</span>
                <span className="material-symbols-outlined text-[15px]">expand_more</span>
              </button>

              <AnimatePresence>
                {activeDropdown === 'news' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className={`absolute top-full start-0 ${MENU_GROUPS.news.width} bg-surface-crisp rounded-2xl shadow-xl border border-muted-border p-2 z-50`}
                  >
                    {MENU_GROUPS.news.children.map((child) => (
                      <button
                        type="button"
                        key={child.label}
                        onClick={() => handleNavClick(child.target)}
                        className={`w-full text-start px-3 py-2 rounded-xl text-xs transition-colors block cursor-pointer ${
                          child.strong
                            ? 'font-semibold text-primary hover:bg-surface-container'
                            : 'text-on-surface-variant hover:bg-surface-container hover:text-primary'
                        }`}
                      >
                        <span>{child.label}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 5. Resources */}
            <button
              type="button"
              onClick={() => handleNavClick('resources')}
              className={navBtn(currentPath === 'resources')}
            >
              {t.navResources}
            </button>

            {/* 6. Gallery */}
            <button
              type="button"
              onClick={() => handleNavClick('gallery')}
              className={navBtn(currentPath === 'gallery')}
            >
              {t.navGallery}
            </button>

            {/* 7. Contact — the last top-bar item. Partners is deliberately not
                here: FR-3 / docs/03 §3 cap the top nav at 7 items + the Donate
                CTA, and list Partners under the footer utility nav. It stays
                reachable from the footer and the mobile drawer. */}
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className={navBtn(currentPath === 'contact')}
            >
              {t.navContact}
            </button>
          </nav>

          {/* Action CTA Button & Search Trigger */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Search trigger. Deliberately a compact icon button at every
                width — NOT an inline field. The row is capped at 1184px
                (`max-w-7xl` + `px-12`), and a 256px field plus full brand plus
                seven nav labels cannot fit in Dari/Pashto; that combination is
                what crushed the brand behind the Home tab. The full search UI
                is the SearchModal (plus ⌘K and the drawer's full-width
                control), so this trigger is chrome, not a second search
                implementation (§4). Hidden below lg, where the drawer covers
                it with a ≥44px equivalent. */}
            {onOpenSearch && (
              <button
                type="button"
                onClick={onOpenSearch}
                className="hidden lg:flex shrink-0 h-10 w-10 items-center justify-center rounded-full border border-muted-border bg-surface-container text-outline hover:bg-surface-container-high hover:border-secondary/40 transition-colors cursor-pointer"
                title="Search (Cmd+K)"
                aria-label="Search"
              >
                <span className="material-symbols-outlined text-lg shrink-0">search</span>
              </button>
            )}

            <button
              onClick={() => handleNavClick('donate')}
              className="inline-flex shrink-0 items-center gap-1.5 sm:gap-2 bg-primary hover:bg-primary-container text-white px-3 sm:px-4 xl:px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm tracking-wide whitespace-nowrap shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer group"
              type="button"
            >
              <span className="material-symbols-outlined text-[17px] text-mint-soft group-hover:scale-110 transition-transform">
                favorite
              </span>
              <span className="font-sans font-bold">{t.donateBtn}</span>
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg text-primary hover:bg-surface-container transition-colors focus:ring-2 focus:ring-secondary/40 rounded-lg cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <span className="material-symbols-outlined text-2xl">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="xl:hidden bg-surface-crisp border-b border-muted-border px-6 py-6 shadow-2xl overflow-hidden"
            >
              {/* Mobile Search Bar */}
              {onOpenSearch && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenSearch();
                  }}
                  className="w-full mb-3 py-2.5 px-4 bg-surface-container text-primary font-medium text-xs rounded-xl flex items-center gap-2 border border-muted-border"
                >
                  <span className="material-symbols-outlined text-lg text-secondary">search</span>
                  <span className="text-outline">Search all programs, models, stories...</span>
                </button>
              )}

              {/* Prominent Mobile Donate CTA */}
              <button
                onClick={() => handleNavClick('donate')}
                className="w-full mb-4 py-3 bg-primary text-white font-bold text-sm rounded-xl shadow-md flex items-center justify-center gap-2 cursor-pointer"
                type="button"
              >
                <span className="material-symbols-outlined text-[18px] text-mint-soft">favorite</span>
                <span>{t.donateBtn}</span>
              </button>

              <nav className="flex flex-col gap-1.5">
                {MOBILE_MENU.map((entry) => {
                  /* ---------- Flat page link (no sub-headers) ---------- */
                  if (entry.kind === 'link') {
                    const isActive = currentPath === entry.id;
                    return (
                      <button
                        type="button"
                        key={entry.id}
                        onClick={() => handleNavClick(entry.id)}
                        className={`text-start px-4 py-3 min-h-[44px] rounded-xl text-xs font-semibold transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                          isActive
                            ? 'bg-primary-container text-white font-bold'
                            : 'text-primary hover:bg-surface-container'
                        }`}
                      >
                        <span>{entry.label}</span>
                        <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
                      </button>
                    );
                  }

                  /* ---------- Expandable section (tap to expand / collapse) ---------- */
                  const isOpen = expandedGroups.includes(entry.id);
                  const groupConfig = MENU_GROUPS[entry.id];
                  const isActive = currentPath === groupConfig.target;
                  const panelId = `mobile-subnav-${entry.id}`;

                  return (
                    <div key={entry.id} className="flex flex-col">
                      <button
                        type="button"
                        onClick={() => toggleGroup(entry.id)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className={`text-start px-4 py-3 min-h-[44px] rounded-xl text-xs font-semibold transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                          isActive
                            ? 'bg-primary-container text-white font-bold'
                            : 'text-primary hover:bg-surface-container'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{entry.label}</span>
                          {isActive && !isOpen && (
                            <span className="text-[10px] font-bold bg-mint-soft/25 text-mint-soft px-1.5 py-0.5 rounded uppercase">
                              Current
                            </span>
                          )}
                        </span>
                        <span
                          className={`material-symbols-outlined text-base transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        >
                          expand_more
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            key="panel"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={reduceMotion ? { duration: 0 } : { duration: 0.22, ease: 'easeOut' }}
                            className="overflow-hidden"
                          >
                            <div className="flex flex-col gap-1 ps-3 pe-1 mt-1 mb-1 border-s-2 border-secondary/25">
                              {groupConfig.children.map((child) => {
                                const childActive = currentPath === child.target;
                                return (
                                  <button
                                    key={child.label}
                                    type="button"
                                    onClick={() => handleNavClick(child.target)}
                                    className={`text-start px-3 py-3 min-h-[44px] rounded-xl text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                                      childActive
                                        ? 'bg-surface-container text-primary font-bold'
                                        : 'text-on-surface-variant hover:bg-surface-container hover:text-primary'
                                    } ${child.strong ? 'font-semibold' : ''}`}
                                  >
                                    <span>{child.label}</span>
                                    {child.badge ? (
                                      <ChildBadge badge={child.badge} />
                                    ) : (
                                      <span className="material-symbols-outlined text-sm opacity-50">
                                        chevron_right
                                      </span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </nav>

              <div className="mt-6 pt-4 border-t border-muted-border flex items-center justify-between gap-3 flex-wrap">
                <span className="text-xs text-outline">Change Language:</span>
                <LanguageSwitcher
                  lang={lang}
                  onLangChange={onLangChange}
                  groupId="navbar-drawer"
                  tone="surface"
                  size="md"
                  onSelect={() => setMobileMenuOpen(false)}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
