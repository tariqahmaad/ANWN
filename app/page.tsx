'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import TranslationNotice from '@/components/TranslationNotice';
import HomeView from '@/components/views/HomeView';
import AboutView from '@/components/views/AboutView';
import ProgramsView from '@/components/views/ProgramsView';
import DonateView from '@/components/views/DonateView';
import NewsView from '@/components/views/NewsView';
import ResourcesView from '@/components/views/ResourcesView';
import GalleryView from '@/components/views/GalleryView';
import ContactView from '@/components/views/ContactView';
import StoriesView from '@/components/views/StoriesView';
import PartnersView from '@/components/views/PartnersView';

import ProgramDetailModal from '@/components/modals/ProgramDetailModal';
import LeaderDetailModal from '@/components/modals/LeaderDetailModal';
import DocumentModal from '@/components/modals/DocumentModal';
import NewsReaderModal from '@/components/modals/NewsReaderModal';
import VolunteerModal from '@/components/modals/VolunteerModal';
import PartnerModal from '@/components/modals/PartnerModal';
import SearchModal from '@/components/modals/SearchModal';

import { ToastProvider } from '@/components/Toast';
import { PROGRAMS_DATA, Program, Leader, NewsItem, TRANSLATIONS } from '@/lib/data';
import { isProgramsTab, type ProgramsTab } from '@/components/views/ProgramsView';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>('home');
  const [lang, setLang] = useState<'en' | 'fa' | 'ps'>('en');
  const [dismissedNotice, setDismissedNotice] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const t = TRANSLATIONS[lang];

  // Modals state
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [selectedLeader, setSelectedLeader] = useState<Leader | null>(null);
  const [documentModalType, setDocumentModalType] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [volunteerOpen, setVolunteerOpen] = useState(false);
  const [partnerOpen, setPartnerOpen] = useState(false);

  // Section-aware navigation. A target is `path`, `path#section`, or
  // `path?key=value` for a view-level intent (news category, programs tab,
  // a specific program). The hash is held in a ref because the destination view
  // mounts a beat after the path change (AnimatePresence mode="wait" exits the
  // old view first), so the element cannot be found synchronously. `navSeq`
  // re-runs the scroll effect even when the target path is already showing and
  // also tells a view that the same intent was requested again.
  const pendingSectionRef = useRef<string | null>(null);
  const [navSeq, setNavSeq] = useState(0);
  const [activeTarget, setActiveTarget] = useState('home');
  const [newsCategory, setNewsCategory] = useState('all');
  const [programsTab, setProgramsTab] = useState<ProgramsTab>('core');

  const handleNavigate = (target: string) => {
    const queryIndex = target.indexOf('?');
    const beforeQuery = queryIndex === -1 ? target : target.slice(0, queryIndex);
    const params = new URLSearchParams(queryIndex === -1 ? '' : target.slice(queryIndex + 1));

    const hashIndex = beforeQuery.indexOf('#');
    const path = hashIndex === -1 ? beforeQuery : beforeQuery.slice(0, hashIndex);
    const section = hashIndex === -1 ? '' : beforeQuery.slice(hashIndex + 1);

    pendingSectionRef.current = section || null;
    setActiveTarget(target);

    // View-level intent. Anything unrecognised falls back to the view's own
    // default rather than a blank screen.
    if (path === 'news-events') setNewsCategory(params.get('cat') ?? 'all');
    if (path === 'programs') {
      const tab = params.get('tab');
      setProgramsTab(isProgramsTab(tab) ? tab : 'core');
      const programId = params.get('program');
      if (programId) {
        const found = PROGRAMS_DATA.find((program) => program.id === programId);
        if (found) setSelectedProgram(found);
      }
    }

    setCurrentPath(path);
    setNavSeq((seq) => seq + 1);
  };

  // Scroll to the requested section once its view has mounted, otherwise to the
  // top of the page. The element is retried every 50 ms for ~800 ms; the page
  // owns scrolling (the navbar no longer scrolls as well).
  useEffect(() => {
    const sectionId = pendingSectionRef.current;

    const scrollToTop = () =>
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });

    if (!sectionId) {
      scrollToTop();
      return;
    }

    let interval: number | null = null;
    let attempts = 0;
    const maxAttempts = 16; // 16 × 50 ms ≈ 800 ms

    const tryScrollToSection = () => {
      const el = document.getElementById(sectionId);
      if (!el) return false;
      pendingSectionRef.current = null;
      if (interval !== null) {
        window.clearInterval(interval);
        interval = null;
      }
      el.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
      return true;
    };

    if (tryScrollToSection()) return;

    interval = window.setInterval(() => {
      if (tryScrollToSection()) return;
      attempts += 1;
      if (attempts >= maxAttempts) {
        pendingSectionRef.current = null;
        if (interval !== null) {
          window.clearInterval(interval);
          interval = null;
        }
        scrollToTop();
      }
    }, 50);

    // The ref is cleared once the scroll resolves (or falls back) rather than
    // here, so React 19 StrictMode's dev-only effect replay still finds it.
    return () => {
      if (interval !== null) window.clearInterval(interval);
    };
  }, [currentPath, navSeq, reduceMotion]);

  // Keep the document's language and direction in sync with the switcher so
  // screen readers announce the right locale and RTL typography applies
  // document-wide (not just inside the page wrapper).
  useEffect(() => {
    const isRTL = lang === 'fa' || lang === 'ps';
    document.documentElement.lang = lang;
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
  }, [lang]);

  // Global Cmd+K / Ctrl+K keyboard shortcut. It stands down while another
  // dialog is open, but still toggles Search itself (open → closed) so the
  // shortcut behaves like the hint in the dialog footer.
  const blockingDialogOpen =
    selectedProgram !== null ||
    selectedLeader !== null ||
    documentModalType !== null ||
    selectedNews !== null ||
    volunteerOpen ||
    partnerOpen;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== 'k') return;
      if (blockingDialogOpen) return;
      e.preventDefault();
      setSearchOpen((open) => !open);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [blockingDialogOpen]);

  const handleProgramSelectById = (id: string) => {
    const found = PROGRAMS_DATA.find((p) => p.id === id);
    if (found) {
      setSelectedProgram(found);
    }
  };

  const isRTL = lang === 'fa' || lang === 'ps';
  const noticeKey = `${currentPath}:${lang}`;
  const showTranslationNotice = lang !== 'en' && dismissedNotice !== noticeKey;

  return (
    <ToastProvider lang={lang}>
      <div
        dir={isRTL ? 'rtl' : 'ltr'}
        className={`min-h-screen flex flex-col bg-background text-on-surface ${
          isRTL ? 'font-sans' : ''
        }`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-white focus:shadow-xl"
        >
          {t.skipToContent}
        </a>

        {/* Persistent Navigation Bar */}
        <Navbar
          currentPath={currentPath}
          activeTarget={activeTarget}
          onNavigate={handleNavigate}
          lang={lang}
          onLangChange={setLang}
          onOpenDonate={() => handleNavigate('donate')}
          onOpenContact={() => handleNavigate('contact')}
          onOpenSearch={() => setSearchOpen(true)}
        />

        {/* Main Screen Content View Router with Smooth Motion Transition */}
        <main id="main-content" tabIndex={-1} className="w-full pt-[120px] bg-background min-h-screen flex-1 outline-none">
          {showTranslationNotice && (
            <TranslationNotice lang={lang} onDismiss={() => setDismissedNotice(noticeKey)} />
          )}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPath}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
              className="w-full"
            >
              {currentPath === 'home' && (
                <HomeView
                  lang={lang}
                  onNavigate={handleNavigate}
                  onSelectProgram={handleProgramSelectById}
                  onSelectNews={setSelectedNews}
                  onOpenDocument={setDocumentModalType}
                  onOpenPartner={() => setPartnerOpen(true)}
                />
              )}

              {currentPath === 'about-us' && (
                <AboutView
                  lang={lang}
                  onNavigate={handleNavigate}
                  onSelectLeader={setSelectedLeader}
                  onOpenDocument={setDocumentModalType}
                  onOpenPartner={() => setPartnerOpen(true)}
                />
              )}

              {currentPath === 'programs' && (
                <ProgramsView
                  onNavigate={handleNavigate}
                  onSelectProgram={handleProgramSelectById}
                  onOpenJoin={() => setVolunteerOpen(true)}
                  initialTab={programsTab}
                  intentSeq={navSeq}
                />
              )}

              {currentPath === 'donate' && (
                <DonateView
                  onNavigate={handleNavigate}
                  onOpenDocument={setDocumentModalType}
                  onOpenPartner={() => setPartnerOpen(true)}
                />
              )}

              {currentPath === 'stories' && (
                <StoriesView
                  onNavigate={handleNavigate}
                  onSelectProgram={handleProgramSelectById}
                />
              )}

              {currentPath === 'partners' && (
                <PartnersView
                  onNavigate={handleNavigate}
                  onOpenPartner={() => setPartnerOpen(true)}
                  onOpenDocument={setDocumentModalType}
                />
              )}

              {currentPath === 'news-events' && (
                <NewsView
                  onNavigate={handleNavigate}
                  onSelectNews={setSelectedNews}
                  initialCategory={newsCategory}
                  intentSeq={navSeq}
                />
              )}

              {currentPath === 'resources' && (
                <ResourcesView
                  onNavigate={handleNavigate}
                  onOpenDocument={setDocumentModalType}
                />
              )}

              {currentPath === 'gallery' && (
                <GalleryView onNavigate={handleNavigate} />
              )}

              {currentPath === 'contact' && (
                <ContactView onNavigate={handleNavigate} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Persistent Footer */}
        <Footer
          onNavigate={handleNavigate}
          onOpenDocument={setDocumentModalType}
          lang={lang}
        />

        {/* Modals & Dialogs */}
        <SearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onNavigate={handleNavigate}
          onSelectProgram={handleProgramSelectById}
          onOpenDocument={setDocumentModalType}
          onSelectNews={setSelectedNews}
        />

        <ProgramDetailModal
          program={selectedProgram}
          onClose={() => setSelectedProgram(null)}
          onEnroll={() => {
            setSelectedProgram(null);
            setVolunteerOpen(true);
          }}
        />

        <LeaderDetailModal
          leader={selectedLeader}
          onClose={() => setSelectedLeader(null)}
        />

        <DocumentModal
          docType={documentModalType}
          onClose={() => setDocumentModalType(null)}
        />

        <NewsReaderModal
          news={selectedNews}
          onClose={() => setSelectedNews(null)}
        />

        <VolunteerModal
          isOpen={volunteerOpen}
          onClose={() => setVolunteerOpen(false)}
        />

        <PartnerModal
          isOpen={partnerOpen}
          onClose={() => setPartnerOpen(false)}
        />
      </div>
    </ToastProvider>
  );
}
