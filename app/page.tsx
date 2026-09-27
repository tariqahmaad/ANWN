'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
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
import AdminView from '@/components/views/AdminView';

import ProgramDetailModal from '@/components/modals/ProgramDetailModal';
import LeaderDetailModal from '@/components/modals/LeaderDetailModal';
import DocumentModal from '@/components/modals/DocumentModal';
import DonationConfirmationModal from '@/components/modals/DonationConfirmationModal';
import VolunteerModal from '@/components/modals/VolunteerModal';
import PartnerModal from '@/components/modals/PartnerModal';
import SearchModal from '@/components/modals/SearchModal';

import { ToastProvider } from '@/components/Toast';
import { PROGRAMS_DATA, Program, Leader } from '@/lib/data';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>('home');
  const [lang, setLang] = useState<'en' | 'fa' | 'ps'>('en');

  // Modals state
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [selectedLeader, setSelectedLeader] = useState<Leader | null>(null);
  const [documentModalType, setDocumentModalType] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [donationSuccess, setDonationSuccess] = useState<{
    amount: number;
    frequency: string;
    donorName: string;
    email: string;
    anonymous: boolean;
    method: string;
  } | null>(null);
  const [volunteerOpen, setVolunteerOpen] = useState(false);
  const [partnerOpen, setPartnerOpen] = useState(false);

  // Sync scroll to top on path change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPath]);

  // Global Cmd+K / Ctrl+K keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleProgramSelectById = (id: string) => {
    const found = PROGRAMS_DATA.find((p) => p.id === id);
    if (found) {
      setSelectedProgram(found);
    }
  };

  const isRTL = lang === 'fa' || lang === 'ps';

  return (
    <ToastProvider>
      <div
        dir={isRTL ? 'rtl' : 'ltr'}
        className={`min-h-screen flex flex-col bg-background text-on-surface ${
          isRTL ? 'font-sans' : ''
        }`}
      >
        {/* Persistent Navigation Bar */}
        <Navbar
          currentPath={currentPath}
          onNavigate={setCurrentPath}
          lang={lang}
          onLangChange={setLang}
          onOpenDonate={() => setCurrentPath('donate')}
          onOpenContact={() => setCurrentPath('contact')}
          onOpenSearch={() => setSearchOpen(true)}
        />

        {/* Main Screen Content View Router with Smooth Motion Transition */}
        <main className="w-full pt-[120px] bg-background min-h-screen flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPath}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="w-full"
            >
              {currentPath === 'home' && (
                <HomeView
                  onNavigate={setCurrentPath}
                  onSelectProgram={handleProgramSelectById}
                  onSelectNews={() => setDocumentModalType('un-submission')}
                  onOpenDocument={setDocumentModalType}
                  onOpenPartner={() => setPartnerOpen(true)}
                />
              )}

              {currentPath === 'about-us' && (
                <AboutView
                  onNavigate={setCurrentPath}
                  onSelectLeader={setSelectedLeader}
                  onOpenDocument={setDocumentModalType}
                  onOpenPartner={() => setPartnerOpen(true)}
                  onOpenContactLeader={setSelectedLeader}
                />
              )}

              {currentPath === 'programs' && (
                <ProgramsView
                  onNavigate={setCurrentPath}
                  onSelectProgram={handleProgramSelectById}
                  onOpenJoin={() => setVolunteerOpen(true)}
                />
              )}

              {currentPath === 'donate' && (
                <DonateView
                  onNavigate={setCurrentPath}
                  onDonationSuccess={setDonationSuccess}
                  onOpenDocument={setDocumentModalType}
                  onOpenVolunteer={() => setVolunteerOpen(true)}
                  onOpenPartner={() => setPartnerOpen(true)}
                />
              )}

              {currentPath === 'stories' && (
                <StoriesView
                  onNavigate={setCurrentPath}
                  onSelectProgram={handleProgramSelectById}
                />
              )}

              {currentPath === 'partners' && (
                <PartnersView
                  onNavigate={setCurrentPath}
                  onOpenPartner={() => setPartnerOpen(true)}
                />
              )}

              {currentPath === 'news-events' && (
                <NewsView
                  onNavigate={setCurrentPath}
                  onSelectNews={() => setDocumentModalType('un-submission')}
                />
              )}

              {currentPath === 'resources' && (
                <ResourcesView
                  onNavigate={setCurrentPath}
                  onOpenDocument={setDocumentModalType}
                />
              )}

              {currentPath === 'gallery' && (
                <GalleryView onNavigate={setCurrentPath} />
              )}

              {currentPath === 'contact' && (
                <ContactView onNavigate={setCurrentPath} />
              )}

              {currentPath === 'admin' && (
                <AdminView onNavigate={setCurrentPath} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Persistent Footer */}
        <Footer
          onNavigate={setCurrentPath}
          onOpenDocument={setDocumentModalType}
        />

        {/* Modals & Dialogs */}
        <SearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onNavigate={setCurrentPath}
          onSelectProgram={handleProgramSelectById}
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

        <DonationConfirmationModal
          details={donationSuccess}
          onClose={() => setDonationSuccess(null)}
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
