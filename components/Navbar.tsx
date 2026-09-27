'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TRANSLATIONS } from '@/lib/data';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  lang: 'en' | 'fa' | 'ps';
  onLangChange: (lang: 'en' | 'fa' | 'ps') => void;
  onOpenDonate: () => void;
  onOpenContact: () => void;
  onOpenSearch?: () => void;
}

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
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Utility Ribbon */}
      <div className="bg-primary text-surface-container border-b border-primary-container">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-10 flex items-center justify-between font-label-sm text-[12px]">
          {/* Contact Details */}
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              className="flex items-center gap-1.5 text-surface-container-high hover:text-surface transition-colors"
              href="tel:+93700123456"
              title="Call Kabul Headquarters"
            >
              <span className="material-symbols-outlined text-[15px] text-mint">call</span>
              <span className="hidden xs:inline">{t.callUs}</span>
              <span className="xs:hidden">Hotline</span>
            </a>
            <span className="text-primary-fixed-dim/40">|</span>
            <a
              className="flex items-center gap-1.5 text-surface-container-high hover:text-surface transition-colors"
              href="mailto:info@anwn.af"
              title="Official Institutional Inquiries"
            >
              <span className="material-symbols-outlined text-[15px] text-mint">mail</span>
              <span>{t.emailUs}</span>
            </a>
          </div>

          {/* Right Ribbon Controls: Search, Admin Portal & Language Switcher */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Quick Search Trigger in Utility Bar */}
            {onOpenSearch && (
              <button
                type="button"
                onClick={onOpenSearch}
                className="flex items-center gap-1.5 text-[11px] text-surface-container-high hover:text-white transition-colors cursor-pointer px-2 py-0.5 rounded hover:bg-primary-container"
                title="Global Search (Cmd+K)"
              >
                <span className="material-symbols-outlined text-[14px] text-mint">search</span>
                <span className="hidden sm:inline">Search</span>
                <kbd className="hidden md:inline-block px-1 py-0.2 text-[9px] font-mono bg-primary-container/80 rounded border border-white/20">
                  ⌘K
                </kbd>
              </button>
            )}

            <span className="hidden sm:inline text-primary-fixed-dim/40">|</span>

            {/* Admin CMS Portal Trigger */}
            <button
              type="button"
              onClick={() => handleNavClick('admin')}
              className={`flex items-center gap-1.5 text-[11px] font-mono transition-colors cursor-pointer px-2 py-0.5 rounded hover:bg-primary-container ${
                currentPath === 'admin'
                  ? 'text-mint font-bold bg-primary-container'
                  : 'text-surface-container-high hover:text-surface'
              }`}
              title="Staff Admin Backend (Document 11)"
            >
              <span className="material-symbols-outlined text-[14px]">tune</span>
              <span className="hidden md:inline">{t.navAdmin}</span>
            </button>

            <span className="hidden sm:inline text-primary-fixed-dim/40">|</span>

            {/* Language Switcher (FR-1, FR-2) */}
            <div
              className="flex items-center bg-primary-container/90 rounded-full px-2 py-0.5 gap-1.5 border border-secondary/30"
              role="radiogroup"
              aria-label="Language selection"
            >
              <button
                onClick={() => onLangChange('en')}
                className={`text-[12px] font-semibold transition-all px-2 py-0.5 rounded-full cursor-pointer ${
                  lang === 'en'
                    ? 'text-white font-bold bg-primary shadow-xs'
                    : 'text-surface-container-high hover:text-surface'
                }`}
                type="button"
              >
                EN
              </button>
              <span className="text-primary-fixed-dim/30 text-[10px]">•</span>
              <button
                onClick={() => onLangChange('fa')}
                className={`text-[12px] transition-all px-2 py-0.5 rounded-full cursor-pointer ${
                  lang === 'fa'
                    ? 'text-white font-bold bg-primary shadow-xs'
                    : 'text-surface-container-high hover:text-surface'
                }`}
                type="button"
              >
                دری
              </button>
              <span className="text-primary-fixed-dim/30 text-[10px]">•</span>
              <button
                onClick={() => onLangChange('ps')}
                className={`text-[12px] transition-all px-2 py-0.5 rounded-full cursor-pointer ${
                  lang === 'ps'
                    ? 'text-white font-bold bg-primary shadow-xs'
                    : 'text-surface-container-high hover:text-surface'
                }`}
                type="button"
              >
                پښتو
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="bg-surface/95 backdrop-blur-xl border-b border-muted-border shadow-sm">
        <div className="h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between">
          {/* Brand Logo Lockup */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group focus:outline-none cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-mint shadow-inner shrink-0 group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-2xl">diversity_3</span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline-sm text-lg sm:text-xl text-primary leading-tight tracking-tight font-bold group-hover:text-secondary transition-colors">
                {t.brandName}
              </span>
              <span className="font-label-sm text-[11px] text-outline leading-tight" dir="rtl">
                {t.brandTagline}
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links with Dropdowns */}
          <nav className="hidden lg:flex items-center gap-1">
            {/* 1. Home */}
            <button
              onClick={() => handleNavClick('home')}
              className={`px-3 py-2 font-label-md text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                currentPath === 'home'
                  ? 'bg-surface-container text-primary font-bold'
                  : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
              }`}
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
                onClick={() => handleNavClick('about-us')}
                className={`px-3 py-2 font-label-md text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1 ${
                  currentPath === 'about-us' || currentPath === 'stories'
                    ? 'bg-surface-container text-primary font-bold'
                    : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
                }`}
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
                    className="absolute top-full left-0 w-52 bg-surface-crisp rounded-2xl shadow-xl border border-muted-border p-2 z-50"
                  >
                    <button
                      onClick={() => handleNavClick('about-us')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-primary hover:bg-surface-container transition-colors block cursor-pointer"
                    >
                      Who We Are
                    </button>
                    <button
                      onClick={() => handleNavClick('about-us')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors block cursor-pointer"
                    >
                      Our Journey (2016–2024)
                    </button>
                    <button
                      onClick={() => handleNavClick('stories')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors flex items-center justify-between cursor-pointer"
                    >
                      <span>Success Stories</span>
                      <span className="text-[10px] bg-teal-accent/15 text-teal-accent px-1.5 py-0.5 rounded font-bold">
                        Verified
                      </span>
                    </button>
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
                onClick={() => handleNavClick('programs')}
                className={`px-3 py-2 font-label-md text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1 ${
                  currentPath === 'programs'
                    ? 'bg-surface-container text-primary font-bold'
                    : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
                }`}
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
                    className="absolute top-full left-0 w-64 bg-surface-crisp rounded-2xl shadow-xl border border-muted-border p-2 z-50"
                  >
                    <button
                      onClick={() => handleNavClick('programs')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-primary hover:bg-surface-container transition-colors block cursor-pointer"
                    >
                      All Civic Initiatives
                    </button>
                    <button
                      onClick={() => handleNavClick('programs')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors block cursor-pointer"
                    >
                      Women in Leadership Fellowship
                    </button>
                    <button
                      onClick={() => handleNavClick('programs')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors block cursor-pointer"
                    >
                      4-Level Digital Literacy Ladder
                    </button>
                    <button
                      onClick={() => handleNavClick('programs')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs text-primary font-semibold hover:bg-surface-container transition-colors flex items-center justify-between cursor-pointer"
                    >
                      <span>Track 2: Livelihood Models (M1–M8)</span>
                      <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded font-bold">
                        Doc 10
                      </span>
                    </button>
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
                onClick={() => handleNavClick('news-events')}
                className={`px-3 py-2 font-label-md text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1 ${
                  currentPath === 'news-events'
                    ? 'bg-surface-container text-primary font-bold'
                    : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
                }`}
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
                    className="absolute top-full left-0 w-52 bg-surface-crisp rounded-2xl shadow-xl border border-muted-border p-2 z-50"
                  >
                    <button
                      onClick={() => handleNavClick('news-events')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-primary hover:bg-surface-container transition-colors block cursor-pointer"
                    >
                      All Dispatches & News
                    </button>
                    <button
                      onClick={() => handleNavClick('news-events')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors block cursor-pointer"
                    >
                      Field Milestones & Events
                    </button>
                    <button
                      onClick={() => handleNavClick('news-events')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors block cursor-pointer"
                    >
                      Policy Dossiers
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 5. Resources */}
            <button
              onClick={() => handleNavClick('resources')}
              className={`px-3 py-2 font-label-md text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                currentPath === 'resources'
                  ? 'bg-surface-container text-primary font-bold'
                  : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
              }`}
            >
              {t.navResources}
            </button>

            {/* 6. Gallery */}
            <button
              onClick={() => handleNavClick('gallery')}
              className={`px-3 py-2 font-label-md text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                currentPath === 'gallery'
                  ? 'bg-surface-container text-primary font-bold'
                  : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
              }`}
            >
              {t.navGallery}
            </button>

            {/* 7. Partners */}
            <button
              onClick={() => handleNavClick('partners')}
              className={`px-3 py-2 font-label-md text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                currentPath === 'partners'
                  ? 'bg-surface-container text-primary font-bold'
                  : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
              }`}
            >
              {t.navPartners}
            </button>

            {/* 8. Contact */}
            <button
              onClick={() => handleNavClick('contact')}
              className={`px-3 py-2 font-label-md text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                currentPath === 'contact'
                  ? 'bg-surface-container text-primary font-bold'
                  : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
              }`}
            >
              {t.navContact}
            </button>
          </nav>

          {/* Action CTA Button & Search Trigger */}
          <div className="flex items-center gap-2 sm:gap-3">
            {onOpenSearch && (
              <button
                type="button"
                onClick={onOpenSearch}
                className="p-2 sm:px-3 sm:py-2 rounded-full border border-muted-border bg-surface-container hover:bg-surface-container-high text-primary flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Search (Cmd+K)"
              >
                <span className="material-symbols-outlined text-lg">search</span>
                <span className="hidden xl:inline text-xs font-medium text-outline">Search...</span>
              </button>
            )}

            <button
              onClick={() => handleNavClick('donate')}
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-container text-white px-5 sm:px-6 py-2.5 rounded-full font-bold text-xs sm:text-sm tracking-wide shadow-[0_4px_16px_rgba(60,21,123,0.25)] hover:shadow-[0_6px_22px_rgba(60,21,123,0.38)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer group"
              type="button"
            >
              <span className="material-symbols-outlined text-[17px] text-mint group-hover:scale-110 transition-transform">
                favorite
              </span>
              <span className="font-sans font-bold">{t.donateBtn}</span>
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-primary hover:bg-surface-container transition-colors focus:outline-none cursor-pointer"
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
              className="lg:hidden bg-surface-crisp border-b border-muted-border px-6 py-6 shadow-2xl overflow-hidden"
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
                <span className="material-symbols-outlined text-[18px] text-mint">favorite</span>
                <span>{t.donateBtn}</span>
              </button>

              <nav className="flex flex-col gap-1.5">
                {[
                  { id: 'home', label: t.navHome },
                  { id: 'about-us', label: t.navAbout },
                  { id: 'stories', label: 'Success Stories' },
                  { id: 'programs', label: `${t.navPrograms} & Track 2 (M1–M8)` },
                  { id: 'news-events', label: t.navNews },
                  { id: 'resources', label: t.navResources },
                  { id: 'gallery', label: t.navGallery },
                  { id: 'partners', label: t.navPartners },
                  { id: 'contact', label: t.navContact },
                  { id: 'admin', label: 'Admin CMS Portal' },
                ].map((link) => {
                  const isActive = currentPath === link.id;
                  return (
                    <button
                      key={link.id}
                      onClick={() => handleNavClick(link.id)}
                      className={`text-left px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors flex items-center justify-between cursor-pointer ${
                        isActive
                          ? 'bg-primary-container text-white font-bold'
                          : 'text-primary hover:bg-surface-container'
                      }`}
                      type="button"
                    >
                      <span>{link.label}</span>
                      <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
                    </button>
                  );
                })}
              </nav>

              <div className="mt-6 pt-4 border-t border-muted-border flex items-center justify-between">
                <span className="text-xs text-outline">Change Language:</span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      onLangChange('en');
                      setMobileMenuOpen(false);
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-bold ${
                      lang === 'en' ? 'bg-primary text-white' : 'bg-surface-container text-primary'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    onClick={() => {
                      onLangChange('fa');
                      setMobileMenuOpen(false);
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-bold ${
                      lang === 'fa' ? 'bg-primary text-white' : 'bg-surface-container text-primary'
                    }`}
                  >
                    دری
                  </button>
                  <button
                    onClick={() => {
                      onLangChange('ps');
                      setMobileMenuOpen(false);
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-bold ${
                      lang === 'ps' ? 'bg-primary text-white' : 'bg-surface-container text-primary'
                    }`}
                  >
                    پښتو
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
