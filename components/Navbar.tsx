'use client';

import React, { useState } from 'react';
import { TRANSLATIONS } from '@/lib/data';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  lang: 'en' | 'fa' | 'ps';
  onLangChange: (lang: 'en' | 'fa' | 'ps') => void;
  onOpenDonate: () => void;
  onOpenContact: () => void;
}

export default function Navbar({
  currentPath,
  onNavigate,
  lang,
  onLangChange,
  onOpenDonate,
  onOpenContact,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const navLinks = [
    { id: 'home', label: t.navHome },
    { id: 'about-us', label: t.navAbout },
    { id: 'programs', label: t.navPrograms },
    { id: 'news-events', label: t.navNews },
    { id: 'resources', label: t.navResources },
    { id: 'gallery', label: t.navGallery },
    { id: 'contact', label: t.navContact },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Utility Ribbon */}
      <div className="bg-primary-container text-surface-container border-b border-primary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-10 flex items-center justify-between font-label-sm text-[12px]">
          {/* Contact Details */}
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              className="flex items-center gap-1.5 text-surface-container-high hover:text-surface transition-colors"
              href="tel:+93700123456"
              title="Call Kabul Headquarters"
            >
              <span className="material-symbols-outlined text-[15px] text-mint-soft">call</span>
              <span className="hidden xs:inline">{t.callUs}</span>
              <span className="xs:hidden">Hotline</span>
            </a>
            <span className="text-primary-fixed-dim/40">|</span>
            <a
              className="flex items-center gap-1.5 text-surface-container-high hover:text-surface transition-colors"
              href="mailto:info@anwn.af"
              title="Encrypted Inquiries"
            >
              <span className="material-symbols-outlined text-[15px] text-mint-soft">mail</span>
              <span>{t.emailUs}</span>
            </a>
          </div>

          {/* Quick Channels & Multilingual Switcher */}
          <div className="flex items-center gap-3 sm:gap-6">
            <div className="hidden md:flex items-center gap-3 text-surface-container-high">
              <button
                type="button"
                onClick={() => handleNavClick('resources')}
                className="hover:text-surface transition-colors"
                title="Public Portal & Dossiers"
              >
                <span className="material-symbols-outlined text-[16px]">public</span>
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('news-events')}
                className="hover:text-surface transition-colors"
                title="Advocacy Channels & Dispatches"
              >
                <span className="material-symbols-outlined text-[16px]">share</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenContact()}
                className="hover:text-surface transition-colors"
                title="Direct Secure Intake"
              >
                <span className="material-symbols-outlined text-[16px]">forum</span>
              </button>
            </div>

            <span className="hidden md:inline text-primary-fixed-dim/40">|</span>

            {/* Language Switcher */}
            <div
              className="flex items-center bg-primary/80 rounded-full px-2 py-0.5 gap-2 border border-secondary-fixed-dim/20"
              role="radiogroup"
              aria-label="Language selection"
            >
              <button
                onClick={() => onLangChange('en')}
                className={`text-[12px] font-semibold transition-colors px-1 rounded ${
                  lang === 'en' ? 'text-surface font-bold text-mint-soft' : 'text-surface-container-high hover:text-surface'
                }`}
                type="button"
              >
                EN
              </button>
              <span className="text-primary-fixed-dim/40 text-[10px]">•</span>
              <button
                onClick={() => onLangChange('fa')}
                className={`text-[12px] transition-colors px-1 rounded ${
                  lang === 'fa' ? 'text-surface font-bold text-mint-soft' : 'text-surface-container-high hover:text-surface'
                }`}
                type="button"
              >
                دری
              </button>
              <span className="text-primary-fixed-dim/40 text-[10px]">•</span>
              <button
                onClick={() => onLangChange('ps')}
                className={`text-[12px] transition-colors px-1 rounded ${
                  lang === 'ps' ? 'text-surface font-bold text-mint-soft' : 'text-surface-container-high hover:text-surface'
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
      <div className="bg-surface/95 backdrop-blur-xl border-b border-muted-border shadow-[0_8px_30px_rgba(30,27,46,0.06)]">
        <div className="h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3.5 text-left group focus:outline-none"
          >
            <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-secondary/40 shadow-sm shrink-0 bg-primary-container">
              <img
                alt="ANWN Emblem"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                src="https://lh3.googleusercontent.com/aida/AEtjO1VyAl_EijQAeUxmNClzPvrDJ_vkCbZWxY-C3t-5iqGQtjbXn1urOYuRcqlZRaPDjZj8zUUDgt7aZE3jox5mV0BEm3JkZSPUDKENw0jI7MVycEpCWSVGYhp_0GZTe-jI_3kzvvA6EYFcrLLhIBzt4Jevz8Aso88N3GrixSVm8dloezfKiRQrtlnRr9HZhJ25zMTR-QH4wRClHeIq2CBNyfUm5tow10WNZeOxTAdRxAgB8JlnC-tiJQE6ej4Q_r9zpH5u0cCVFPaSkA"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-headline-sm text-headline-sm text-primary leading-tight tracking-tight font-bold group-hover:text-secondary transition-colors">
                {t.brandName}
              </span>
              <span className="font-label-sm text-[11px] text-outline leading-tight tracking-normal" dir="rtl">
                {t.brandTagline}
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = currentPath === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3 py-2 font-label-md text-label-md transition-colors rounded-lg ${
                    isActive
                      ? 'bg-surface-container-high text-primary font-bold shadow-xs'
                      : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
                  }`}
                  type="button"
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Action CTAs & Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNavClick('donate')}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-container to-secondary text-on-primary font-label-md text-label-md px-5 py-2.5 rounded-full shadow-[0_4px_20px_-2px_rgba(60,21,123,0.25)] hover:shadow-[0_10px_28px_-4px_rgba(60,21,123,0.35)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px] text-mint-soft">volunteer_activism</span>
              <span>{t.donateBtn}</span>
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg text-primary hover:bg-surface-container-high transition-colors focus:outline-none"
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
        {mobileMenuOpen && (
          <div className="xl:hidden bg-surface-crisp border-b border-muted-border px-6 py-6 shadow-xl animate-in slide-in-from-top duration-200">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = currentPath === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className={`text-left px-4 py-3 rounded-xl font-label-md text-[15px] transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-primary-container text-on-primary font-bold'
                        : 'text-on-surface hover:bg-surface-container-low'
                    }`}
                    type="button"
                  >
                    <span>{link.label}</span>
                    <span className="material-symbols-outlined text-lg">arrow_forward_ios</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-6 pt-4 border-t border-muted-border flex flex-col gap-3">
              <div className="flex items-center justify-between text-outline text-sm">
                <span>Select Language:</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onLangChange('en')}
                    className={`px-2 py-1 rounded text-xs font-bold ${lang === 'en' ? 'bg-primary text-white' : 'bg-surface-container'}`}
                  >
                    EN
                  </button>
                  <button
                    onClick={() => onLangChange('fa')}
                    className={`px-2 py-1 rounded text-xs font-bold ${lang === 'fa' ? 'bg-primary text-white' : 'bg-surface-container'}`}
                  >
                    دری
                  </button>
                  <button
                    onClick={() => onLangChange('ps')}
                    className={`px-2 py-1 rounded text-xs font-bold ${lang === 'ps' ? 'bg-primary text-white' : 'bg-surface-container'}`}
                  >
                    پښتو
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
