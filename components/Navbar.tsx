'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { TRANSLATIONS } from '@/lib/data';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useModalA11y } from '@/lib/useModalA11y';

interface NavbarProps {
  currentPath: string;
  /** Exact target last requested (may carry `?intent` or `#section`). */
  activeTarget?: string;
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

const GROUP_TARGETS = {
  about: 'about-us',
  programs: 'programs',
  news: 'news-events',
} as const;

type GroupKey = keyof typeof GROUP_TARGETS;

/**
 * One recipe for all desktop nav buttons (§4.6 — the class-string was
 * duplicated 8×, so the bar's fit could not be tuned in a single place).
 * `whitespace-nowrap` keeps a label like "News & Events" from breaking across
 * two lines. Padding stays `px-2` on purpose: the row lives inside
 * `max-w-7xl` + `px-12`, so content is capped at 1184px and the wider
 * Dari/Pashto labels leave no room for roomier padding.
 */
const navBtn = (isActive: boolean) =>
  `relative isolate flex items-center gap-0.5 whitespace-nowrap px-2 py-2 font-label-sm rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${
    isActive
      ? 'text-primary'
      : 'text-on-surface-variant hover:text-primary hover:bg-surface-container/70'
  }`;

/**
 * One pill shared by every desktop nav item (`layoutId`), so the active state
 * glides between sections instead of each button painting its own fill. The
 * weight never changes (the bar keeps `font-label-sm`'s 600), which means the
 * row no longer re-measures — and the brand/actions no longer nudge — every
 * time the page changes.
 */
function NavActivePill({ active }: { active: boolean }) {
  const reduceMotion = useReducedMotion();
  if (!active) return null;
  return (
    <motion.span
      aria-hidden="true"
      layoutId="nav-active-pill"
      className="absolute inset-0 -z-10 rounded-lg bg-surface-container"
      transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 36 }}
    />
  );
}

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

/** Desktop hover/focus dropdown — one implementation for all three groups. */
function NavDropdown({
  groupKey,
  group,
  isActive,
  isCurrentPage,
  isOpen,
  onOpen,
  onClose,
  onNavigate,
  activeTarget,
  label,
}: {
  groupKey: GroupKey;
  group: NavGroup;
  isActive: boolean;
  isCurrentPage: boolean;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onNavigate: (path: string) => void;
  activeTarget: string;
  label: string;
}) {
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const openTimer = React.useRef<number | null>(null);
  const closeTimer = React.useRef<number | null>(null);
  const suppressFocusOpen = React.useRef(false);
  const reduceMotion = useReducedMotion();
  const panelId = `nav-dropdown-${groupKey}`;

  const clearTimer = (timer: { current: number | null }) => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  };

  // Hover intent: a short open delay stops menus flashing while the pointer
  // sweeps the bar, and a short close delay lets the pointer cross the bar's
  // bottom edge into the panel without it vanishing. Focus is handled
  // separately and never waits.
  const scheduleOpen = () => {
    clearTimer(closeTimer);
    clearTimer(openTimer);
    if (isOpen) return;
    openTimer.current = window.setTimeout(onOpen, 60);
  };
  const scheduleClose = () => {
    clearTimer(openTimer);
    clearTimer(closeTimer);
    if (wrapperRef.current?.contains(document.activeElement)) return;
    closeTimer.current = window.setTimeout(onClose, 140);
  };

  React.useEffect(
    () => () => {
      clearTimer(openTimer);
      clearTimer(closeTimer);
    },
    []
  );

  const focusPanelItem = (edge: 'first' | 'last') => {
    const items = panelRef.current?.querySelectorAll<HTMLButtonElement>('button');
    if (!items || items.length === 0) return;
    (edge === 'first' ? items[0] : items[items.length - 1])?.focus();
  };

  const handleTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    onOpen();
    const edge = event.key === 'ArrowDown' ? 'first' : 'last';
    window.requestAnimationFrame(() => focusPanelItem(edge));
  };

  const handlePanelKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const items = panelRef.current?.querySelectorAll<HTMLButtonElement>('button');
    if (!items || items.length === 0) return;
    const list = Array.from(items);
    const currentIndex = list.indexOf(document.activeElement as HTMLButtonElement);

    let nextIndex: number | null = null;
    if (event.key === 'ArrowDown') nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % list.length;
    else if (event.key === 'ArrowUp') nextIndex = currentIndex <= 0 ? list.length - 1 : currentIndex - 1;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = list.length - 1;

    if (nextIndex === null) return;
    event.preventDefault();
    list[nextIndex]?.focus();
  };

  return (
    <div
      ref={wrapperRef}
      className="relative flex items-center self-stretch"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') scheduleOpen();
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') scheduleClose();
      }}
      onFocus={() => {
        clearTimer(openTimer);
        clearTimer(closeTimer);
        // Returning focus to the trigger after Escape must not immediately
        // re-open the panel it was just dismissed from.
        if (suppressFocusOpen.current) {
          suppressFocusOpen.current = false;
          return;
        }
        onOpen();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isOpen) {
          event.preventDefault();
          clearTimer(openTimer);
          clearTimer(closeTimer);
          onClose();
          if (document.activeElement !== triggerRef.current) {
            suppressFocusOpen.current = true;
            triggerRef.current?.focus();
          }
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={() => onNavigate(group.target)}
        onKeyDown={handleTriggerKeyDown}
        className={navBtn(isActive)}
        aria-current={isCurrentPage ? 'page' : undefined}
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <NavActivePill active={isActive} />
        <span>{label}</span>
        <span
          aria-hidden="true"
          className={`material-symbols-outlined text-[15px] transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        >
          expand_more
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={panelRef}
            id={panelId}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: reduceMotion ? 0 : 0.15 }}
            onKeyDown={handlePanelKeyDown}
            className={`absolute top-full start-0 ${group.width} bg-surface-crisp rounded-2xl shadow-xl border border-muted-border p-2 z-50`}
          >
            {group.children.map((child) => {
              const childActive = activeTarget === child.target;
              return (
                <button
                  type="button"
                  key={child.label}
                  onClick={() => onNavigate(child.target)}
                  aria-current={childActive ? 'true' : undefined}
                  className={`w-full text-start px-3 py-2.5 rounded-xl text-xs transition-colors block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${
                    childActive
                      ? 'bg-surface-container text-primary font-semibold'
                      : child.strong
                        ? 'font-semibold text-primary hover:bg-surface-container'
                        : 'text-on-surface-variant hover:bg-surface-container hover:text-primary'
                  } ${child.badge ? 'flex items-center justify-between gap-2' : ''}`}
                >
                  <span>{child.label}</span>
                  {child.badge && <ChildBadge badge={child.badge} />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar({
  currentPath,
  activeTarget = currentPath,
  onNavigate,
  lang,
  onLangChange,
  onOpenDonate,
  onOpenContact,
  onOpenSearch,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<GroupKey | null>(null);
  const [expandedGroups, setExpandedGroups] = useState<string[]>([]);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();
  const t = TRANSLATIONS[lang];

  // FR-5 / docs/05 header L3: the bar is calm over the top of the page and
  // turns frosted + elevated only once content is sliding underneath it.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The drawer is CSS-hidden at xl, so growing past that breakpoint while it
  // is open would leave the focus trap and body-scroll lock alive behind a
  // panel nobody can see. Close it (and any open dropdown) on the crossing.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1280px)');
    const onChange = () => {
      setMobileMenuOpen(false);
      setActiveDropdown(null);
    };
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, []);

  // The drawer behaves as an accessible dialog: Esc closes, focus is trapped
  // while open, the page behind it cannot scroll, and focus returns to the
  // toggle on close (NFR-2 / AGENTS §6.5).
  const drawerRef = useModalA11y<HTMLDivElement>({
    open: mobileMenuOpen,
    onClose: () => setMobileMenuOpen(false),
  });

  // Sub-items are localized with the rest of the chrome. Labels come from the
  // same three-locale dictionary, so the desktop dropdown and the mobile
  // drawer can never drift (§4).
  const MENU_GROUPS: Record<GroupKey, NavGroup> = {
    about: {
      target: GROUP_TARGETS.about,
      width: 'w-52',
      children: [
        { label: t.subWhoWeAre, target: 'about-us', strong: true },
        { label: t.subJourney, target: 'about-us#roadmap' },
        {
          label: t.subSuccessStories,
          target: 'stories',
          strong: true,
          badge: { text: t.badgeVerified, tone: 'teal' },
        },
      ],
    },
    programs: {
      target: GROUP_TARGETS.programs,
      width: 'w-64',
      children: [
        { label: t.subAllPrograms, target: 'programs', strong: true },
        { label: t.subLeadership, target: 'programs?program=women-in-leadership' },
        { label: t.subDigitalLadder, target: 'programs?tab=ladder' },
        {
          label: t.subLivelihoods,
          target: 'programs?tab=livelihoods',
          strong: true,
          badge: { text: t.badgeDoc10, tone: 'primary' },
        },
      ],
    },
    news: {
      target: GROUP_TARGETS.news,
      width: 'w-52',
      children: [
        { label: t.subAllNews, target: 'news-events', strong: true },
        { label: t.subMilestones, target: 'news-events?cat=events' },
        { label: t.subDossiers, target: 'news-events?cat=policy-dossier' },
      ],
    },
  };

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
    const match = (Object.keys(GROUP_TARGETS) as GroupKey[]).find(
      (key) => GROUP_TARGETS[key] === currentPath
    );
    if (match) {
      setExpandedGroups((prev) => (prev.includes(match) ? prev : [...prev, match]));
    }
  }, [currentPath]);

  // Scrolling belongs to the page (it knows about `path#section` targets), so
  // this only closes the menus it opened — no second scroll pass here.
  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    setExpandedGroups([]);
  };

  return (
    <header className="fixed top-0 start-0 end-0 z-50">
      {/* Top Utility Ribbon */}
      <div className="bg-primary text-surface-container border-b border-primary-container h-10">
        {/* The utility ribbon is deliberately pinned to LTR: the language
            switcher must stay in the same physical spot (far right) when the
            page switches to Dari/Pashto, instead of jumping to the left edge
            as a mirrored RTL row would. Page content and the main nav still
            mirror normally. */}
        <div dir="ltr" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-full flex flex-nowrap items-center justify-between gap-2 font-label-sm text-[12px]">
          {/* Contact Details */}
          <div className="flex min-w-0 items-center gap-3 sm:gap-6">
            <a
              className="flex min-w-0 items-center gap-1.5 whitespace-nowrap text-surface-container-high hover:text-surface transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface-crisp"
              href="tel:+93700123456"
              title={`${t.callLabel}: ${t.callUs}`}
              aria-label={`${t.callLabel}: ${t.callUs}`}
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[15px] text-mint-soft">
                call
              </span>
              <span className="truncate tabular-nums" dir="ltr">
                {t.callUs}
              </span>
            </a>
            <span aria-hidden="true" className="hidden sm:inline text-primary-fixed-dim/40">
              |
            </span>
            <a
              className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-primary-container hover:text-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface-crisp sm:flex sm:h-auto sm:w-auto sm:justify-start sm:gap-1.5 sm:whitespace-nowrap sm:text-surface-container-high"
              href="mailto:info@anwn.af"
              title={`${t.emailLabel}: ${t.emailUs}`}
              aria-label={`${t.emailLabel}: ${t.emailUs}`}
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[16px] text-mint-soft">
                mail
              </span>
              <span className="hidden sm:inline" dir="ltr">
                {t.emailUs}
              </span>
            </a>
          </div>

          {/* The ribbon carries contact details and the language switcher only.
              Search is rendered once, in the main bar — the same control
              appearing in both bars was the main source of clutter (§4.6). */}
          <div className="shrink-0">
            {/* On phones the ribbon is too narrow for the switcher; the mobile
                drawer carries the 44px equivalent instead. */}
            <div className="hidden sm:block">
              <LanguageSwitcher
                lang={lang}
                onLangChange={onLangChange}
                groupId="navbar-ribbon"
                ariaLabel={t.languageSelection}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div
        className={`transition-[background-color,box-shadow] duration-200 ${
          scrolled ? 'bg-surface-crisp/88 backdrop-blur-xl shadow-md' : 'bg-surface-crisp'
        }`}
      >
        <div className="h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-nowrap items-center justify-between gap-2 border-b border-muted-border">
          {/* Brand Logo Lockup — the row's identity block. It must be able to
              yield (`shrink` + `min-w-0` + `truncate`) instead of overflowing:
              in Dari/Pashto the wordmark is long and the seven nav labels are
              wider than English, so a rigid brand would push the row past the
              1184px container. Below xl the nav lives in the drawer and the
              brand simply uses the freed space. The logo itself is
              always `shrink-0`. */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex min-w-0 shrink items-center gap-3 text-start group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary rounded-xl cursor-pointer"
            aria-label={`${t.brandName} — ${t.brandSubTitle}`}
          >
            <div className="w-10 h-10 rounded-full overflow-hidden bg-white shadow-inner shrink-0 ring-1 ring-muted-border group-hover:scale-105 transition-transform">
              <Image
                src="/brand/anwn-logo.jpg"
                alt=""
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
            <div className="flex min-w-0 flex-col xl:max-w-[240px]">
              <span className="truncate whitespace-nowrap font-headline-sm text-base sm:text-xl text-primary leading-tight tracking-tight font-bold group-hover:text-secondary transition-colors">
                {t.brandName}
              </span>
              {/* The bilingual lockup is the point in English (`ANWN` + the
                  Dari name). In fa/ps `brandName` is already the full name, so
                  the second line would repeat it — render it only when it adds
                  information. */}
              {t.brandTagline !== t.brandName && (
                <span
                  className="hidden lg:block truncate whitespace-nowrap font-label-sm text-[11px] text-on-surface-variant leading-tight"
                  dir="rtl"
                >
                  {t.brandTagline}
                </span>
              )}
            </div>
          </button>

          {/* Desktop Navigation Links with Dropdowns */}
          <nav aria-label={t.navLabel} className="hidden xl:flex shrink-0 items-center gap-2 self-stretch">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className={navBtn(currentPath === 'home')}
              aria-current={currentPath === 'home' ? 'page' : undefined}
            >
              <NavActivePill active={currentPath === 'home'} />
              {t.navHome}
            </button>

            <NavDropdown
              groupKey="about"
              group={MENU_GROUPS.about}
              label={t.navAbout}
              isActive={currentPath === 'about-us' || currentPath === 'stories'}
              isCurrentPage={currentPath === 'about-us'}
              isOpen={activeDropdown === 'about'}
              onOpen={() => setActiveDropdown('about')}
              onClose={() => setActiveDropdown((cur) => (cur === 'about' ? null : cur))}
              onNavigate={handleNavClick}
              activeTarget={activeTarget}
            />

            <NavDropdown
              groupKey="programs"
              group={MENU_GROUPS.programs}
              label={t.navPrograms}
              isActive={currentPath === 'programs'}
              isCurrentPage={currentPath === 'programs'}
              isOpen={activeDropdown === 'programs'}
              onOpen={() => setActiveDropdown('programs')}
              onClose={() => setActiveDropdown((cur) => (cur === 'programs' ? null : cur))}
              onNavigate={handleNavClick}
              activeTarget={activeTarget}
            />

            <NavDropdown
              groupKey="news"
              group={MENU_GROUPS.news}
              label={t.navNews}
              isActive={currentPath === 'news-events'}
              isCurrentPage={currentPath === 'news-events'}
              isOpen={activeDropdown === 'news'}
              onOpen={() => setActiveDropdown('news')}
              onClose={() => setActiveDropdown((cur) => (cur === 'news' ? null : cur))}
              onNavigate={handleNavClick}
              activeTarget={activeTarget}
            />

            <button
              type="button"
              onClick={() => handleNavClick('resources')}
              className={navBtn(currentPath === 'resources')}
              aria-current={currentPath === 'resources' ? 'page' : undefined}
            >
              <NavActivePill active={currentPath === 'resources'} />
              {t.navResources}
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('gallery')}
              className={navBtn(currentPath === 'gallery')}
              aria-current={currentPath === 'gallery' ? 'page' : undefined}
            >
              <NavActivePill active={currentPath === 'gallery'} />
              {t.navGallery}
            </button>

            {/* Contact — the last top-bar item. Partners is deliberately not
                here: FR-3 / docs/03 §3 cap the top nav at 7 items + the Donate
                CTA, and list Partners under the footer utility nav. It stays
                reachable from the footer and the mobile drawer. */}
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className={navBtn(currentPath === 'contact')}
              aria-current={currentPath === 'contact' ? 'page' : undefined}
            >
              <NavActivePill active={currentPath === 'contact'} />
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
                className="hidden lg:flex shrink-0 h-10 w-10 items-center justify-center rounded-full border border-muted-border bg-surface-container text-on-surface-variant hover:bg-surface-container-high hover:border-secondary/40 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                title={t.searchLabel}
                aria-label={t.searchLabel}
              >
                <span aria-hidden="true" className="material-symbols-outlined text-lg shrink-0">
                  search
                </span>
              </button>
            )}

            <button
              onClick={onOpenDonate}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center gap-1.5 rounded-full bg-primary text-white font-bold shadow-md transition-all duration-200 hover:bg-primary-container hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:h-auto sm:w-auto sm:px-4 sm:py-2.5 xl:px-5 sm:text-sm sm:tracking-wide"
              type="button"
              aria-label={t.donateBtn}
              title={t.donateBtn}
            >
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[18px] text-mint-soft group-hover:scale-110 transition-transform"
              >
                favorite
              </span>
              <span className="hidden sm:inline font-sans font-bold">{t.donateBtn}</span>
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-primary hover:bg-surface-container transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary cursor-pointer"
              aria-label={mobileMenuOpen ? t.closeMenu : t.menuLabel}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-2xl">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              ref={drawerRef}
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label={t.navigationMenu}
              tabIndex={-1}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.2 }}
              className="xl:hidden bg-surface-crisp border-b border-muted-border px-4 sm:px-6 py-5 shadow-2xl overflow-y-auto max-h-[calc(100dvh-120px)] outline-none"
            >
              {/* Mobile Search Bar */}
              {onOpenSearch && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenSearch();
                  }}
                  className="w-full mb-3 py-3 px-4 bg-surface-container text-primary font-medium text-xs rounded-xl flex items-center gap-2 border border-muted-border min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-lg text-secondary">
                    search
                  </span>
                  <span className="text-on-surface-variant text-start">{t.searchPlaceholder}</span>
                </button>
              )}

              {/* Prominent Mobile Donate CTA */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDonate();
                }}
                className="w-full mb-4 py-3 min-h-[44px] bg-primary text-white font-bold text-sm rounded-xl shadow-md flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                type="button"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-mint-soft">
                  favorite
                </span>
                <span>{t.donateBtn}</span>
              </button>

              <div className="mb-4 rounded-xl border border-muted-border bg-surface-container-low p-3">
                <span className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold text-on-surface-variant">
                  <span aria-hidden="true" className="material-symbols-outlined text-[15px] text-secondary">
                    language
                  </span>
                  {t.changeLanguage}
                </span>
                <LanguageSwitcher
                  lang={lang}
                  onLangChange={onLangChange}
                  groupId="navbar-drawer"
                  tone="surface"
                  size="md"
                  fullWidth
                  ariaLabel={t.languageSelection}
                  onSelect={() => setMobileMenuOpen(false)}
                />
              </div>

              <nav aria-label={t.navLabel} className="flex flex-col gap-1.5">
                {MOBILE_MENU.map((entry) => {
                  /* ---------- Flat page link (no sub-headers) ---------- */
                  if (entry.kind === 'link') {
                    const isActive = currentPath === entry.id;
                    return (
                      <button
                        type="button"
                        key={entry.id}
                        onClick={() => handleNavClick(entry.id)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`text-start px-4 py-3 min-h-[44px] rounded-xl text-sm font-semibold transition-colors flex items-center justify-between gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${
                          isActive
                            ? 'bg-primary-container text-white font-bold'
                            : 'text-primary hover:bg-surface-container'
                        }`}
                      >
                        <span>{entry.label}</span>
                        <span
                          aria-hidden="true"
                          className="material-symbols-outlined text-sm rtl:rotate-180"
                        >
                          arrow_forward_ios
                        </span>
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
                        aria-current={isActive ? 'page' : undefined}
                        className={`text-start px-4 py-3 min-h-[44px] rounded-xl text-sm font-semibold transition-colors flex items-center justify-between gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${
                          isActive
                            ? 'bg-primary-container text-white font-bold'
                            : 'text-primary hover:bg-surface-container'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{entry.label}</span>
                          {isActive && !isOpen && (
                            <span className="text-[10px] font-bold bg-surface-crisp/20 text-surface px-1.5 py-0.5 rounded-full uppercase">
                              {t.currentPage}
                            </span>
                          )}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`material-symbols-outlined text-base transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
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
                                const childActive = activeTarget === child.target;
                                return (
                                  <button
                                    key={child.label}
                                    type="button"
                                    onClick={() => handleNavClick(child.target)}
                                    aria-current={childActive ? 'true' : undefined}
                                    className={`text-start px-3 py-3 min-h-[44px] rounded-xl text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${
                                      childActive
                                        ? 'bg-surface-container text-primary font-bold'
                                        : 'text-on-surface-variant hover:bg-surface-container hover:text-primary'
                                    } ${child.strong ? 'font-semibold' : ''}`}
                                  >
                                    <span>{child.label}</span>
                                    {child.badge ? (
                                      <ChildBadge badge={child.badge} />
                                    ) : (
                                      <span
                                        aria-hidden="true"
                                        className="material-symbols-outlined text-sm opacity-50 rtl:rotate-180"
                                      >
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

              {/* Contact shortcuts keep the phone/email reachable with a
                  ≥44px target, which the 40px desktop ribbon cannot provide. */}
              <div className="mt-5 grid gap-1.5 border-t border-muted-border pt-4">
                <a
                  href="tel:+93700123456"
                  className="flex min-h-[44px] items-center gap-2.5 rounded-xl px-3 text-sm font-semibold text-primary hover:bg-surface-container transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-lg text-teal-accent">
                    call
                  </span>
                  <span dir="ltr" className="tabular-nums">
                    {t.callUs}
                  </span>
                </a>
                <a
                  href="mailto:info@anwn.af"
                  className="flex min-h-[44px] items-center gap-2.5 rounded-xl px-3 text-sm font-semibold text-primary hover:bg-surface-container transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-lg text-teal-accent">
                    mail
                  </span>
                  <span dir="ltr">{t.emailUs}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenContact();
                  }}
                  className="flex min-h-[44px] items-center gap-2.5 rounded-xl px-3 text-sm font-semibold text-primary hover:bg-surface-container transition-colors text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-lg text-teal-accent">
                    contact_support
                  </span>
                  <span>{t.navContact}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
