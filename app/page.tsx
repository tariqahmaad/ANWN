'use client';

import React, { useState, useEffect } from 'react';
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

import ProgramDetailModal from '@/components/modals/ProgramDetailModal';
import LeaderDetailModal from '@/components/modals/LeaderDetailModal';
import DocumentModal from '@/components/modals/DocumentModal';
import DonationConfirmationModal from '@/components/modals/DonationConfirmationModal';
import VolunteerModal from '@/components/modals/VolunteerModal';
import PartnerModal from '@/components/modals/PartnerModal';

import { PROGRAMS_DATA, Program, Leader, NewsItem } from '@/lib/data';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>('home');
  const [lang, setLang] = useState<'en' | 'fa' | 'ps'>('en');

  // Modals state
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [selectedLeader, setSelectedLeader] = useState<Leader | null>(null);
  const [documentModalType, setDocumentModalType] = useState<string | null>(null);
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

  const handleProgramSelectById = (id: string) => {
    const found = PROGRAMS_DATA.find((p) => p.id === id);
    if (found) {
      setSelectedProgram(found);
    }
  };

  const isRTL = lang === 'fa' || lang === 'ps';

  return (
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
      />

      {/* Main Screen Content View Router */}
      <main className="w-full pt-[120px] bg-background min-h-screen flex-1">
        {currentPath === 'home' && (
          <HomeView
            onNavigate={setCurrentPath}
            onSelectProgram={handleProgramSelectById}
            onSelectNews={(news) => setDocumentModalType('un-submission')}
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

        {currentPath === 'news-events' && (
          <NewsView
            onNavigate={setCurrentPath}
            onSelectNews={(news) => setDocumentModalType('un-submission')}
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
      </main>

      {/* Persistent Footer */}
      <Footer
        onNavigate={setCurrentPath}
        onOpenDocument={setDocumentModalType}
      />

      {/* Modals */}
      <ProgramDetailModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
        onEnroll={(p) => {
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
  );
}
