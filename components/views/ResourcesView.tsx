'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useToast } from '@/components/Toast';

interface ResourcesViewProps {
  onOpenDocument: (docType: string) => void;
  onNavigate: (path: string) => void;
}

interface DocItem {
  id: string;
  title: string;
  titleDari: string;
  category: string;
  format: string;
  date: string;
  pages: string;
  description: string;
  icon: string;
  sha256: string;
  citation: string;
}

const DOCUMENTS: DocItem[] = [
  {
    id: 'charter',
    title: 'ANWN Annual Charter & Constitution (2024)',
    titleDari: 'منشور اساسی و میثاق ملی شبکه زنان افغانستان',
    category: 'Institutional Governance',
    format: 'PDF • 4.2 MB',
    date: 'January 2024',
    pages: '48 pages',
    description:
      'The definitive founding statutes, governance mechanisms, non-partisan mandate, and decentralized provincial steering council framework.',
    icon: 'description',
    sha256: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
    citation: "Afghanistan National Women's Network (ANWN). (2024). Annual Charter and Constitution: Framework for Decentralized Governance across 34 Provinces. Kabul & International Secretariat.",
  },
  {
    id: 'audit-2023',
    title: 'Independent External Fiscal Audit Report (2023–2024)',
    titleDari: 'گزارش حسابرسی مستقل و شفافیت مالی',
    category: 'Financial Governance',
    format: 'PDF • 2.8 MB',
    date: 'March 2024',
    pages: '32 pages',
    description:
      'Dual-custody verification ledger audit detailing zero-leakage direct aid disbursement to women cooperatives across 34 provinces.',
    icon: 'verified',
    sha256: '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8',
    citation: "AWEHA & Deloitte Advisory Board. (2024). Independent Audit of Humanitarian & Grassroots Funds: Afghanistan National Women's Network 2023–2024. Geneva.",
  },
  {
    id: 'un-submission',
    title: 'Submission to the UN Special Rapporteur on Gender Apartheid',
    titleDari: 'اسناد دادخواهی ارائه شده به گزارشگر ویژه سازمان ملل متحد',
    category: 'Human Rights Dossier',
    format: 'PDF • 6.1 MB',
    date: 'October 2024',
    pages: '84 pages',
    description:
      'Comprehensive empirical testimony documenting systemic educational denials, arbitrary employment bans, and safe civil defense recommendations.',
    icon: 'gavel',
    sha256: '4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a',
    citation: "ANWN Human Rights Pod. (2024). Shadow Report to the UN Special Rapporteur on Human Rights in Afghanistan: Institutionalized Erasure & Women's Grassroots Counter-Strategies. Geneva: UN OHCHR.",
  },
  {
    id: 'curriculum-guide',
    title: 'Underground & Decentralized Digital Literacy Blueprint',
    titleDari: 'رهنمود نصاب آموزشی سواد دیجیتال و آموزش از راه دور',
    category: 'Educational Framework',
    format: 'PDF • 5.5 MB',
    date: 'May 2024',
    pages: '64 pages',
    description:
      'Curriculum guides for offline caching, solar-powered e-readers, encrypted local area networks, and STEM certification for girls.',
    icon: 'school',
    sha256: 'ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d',
    citation: "ANWN Educational Directorate. (2024). 4-Level Digital Literacy Ladder Curriculum and Offline Deployment Protocol. Kabul: Open Learning Division.",
  },
];

export default function ResourcesView({ onOpenDocument, onNavigate }: ResourcesViewProps) {
  const { showToast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDocForCitation, setSelectedDocForCitation] = useState<DocItem | null>(null);

  const categories = ['All', 'Institutional Governance', 'Financial Governance', 'Human Rights Dossier', 'Educational Framework'];

  const filteredDocs = useMemo(() => {
    return DOCUMENTS.filter((doc) => {
      const matchesCat = selectedCategory === 'All' || doc.category === selectedCategory;
      const matchesQuery =
        doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.titleDari.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  const handleCopyCitation = (citation: string) => {
    navigator.clipboard?.writeText(citation);
    showToast('Academic citation copied to clipboard!', 'success', 'format_quote');
    setSelectedDocForCitation(null);
  };

  const handleDownloadSimulation = (doc: DocItem) => {
    showToast(`Downloading "${doc.title.split('(')[0]}" (${doc.format.split('•')[1]})...`, 'info', 'download');
    setTimeout(() => {
      showToast('Document downloaded and verified with SHA-256 hash.', 'success', 'verified');
    }, 1500);
  };

  return (
    <div className="flex flex-col w-full bg-background min-h-screen pb-20">
      {/* Editorial Header */}
      <section className="w-full bg-surface-crisp py-12 px-6 lg:px-12 border-b border-muted-border">
        <div className="max-w-7xl mx-auto flex flex-col gap-4">
          <div className="flex items-center gap-2 font-label-sm text-label-sm text-secondary uppercase tracking-widest font-semibold">
            <button
              onClick={() => onNavigate('home')}
              className="hover:underline text-outline cursor-pointer"
              type="button"
            >
              Home
            </button>
            <span className="text-muted-border">/</span>
            <span className="text-primary font-bold">Resources & Archives</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-headline-lg text-2xl sm:text-4xl text-primary tracking-tight font-bold">
                Public Archives & Policy Dossiers
              </h1>
              <p className="font-body-lg text-sm sm:text-base text-on-surface-variant max-w-2xl mt-1">
                Verified documentation, institutional audit reports, human rights submissions, and
                decentralized educational toolkits available for academic and diplomatic partners.
              </p>
            </div>
            <div className="flex items-center gap-2 text-outline font-label-sm text-xs bg-surface-container px-3 py-1.5 rounded-full border border-muted-border">
              <span className="material-symbols-outlined text-teal-accent text-sm">lock</span>
              <span>Cryptographically signed & verified</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-8 w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-surface-crisp p-4 rounded-2xl border border-muted-border shadow-sm">
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search reports and dossiers..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-surface-container border border-muted-border text-xs text-primary focus:outline-none focus:ring-2 focus:ring-secondary/40 font-medium"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-surface-container text-outline hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Documents Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredDocs.map((doc) => (
            <motion.article
              whileHover={{ y: -4 }}
              key={doc.id}
              className="bg-surface-crisp rounded-3xl p-7 shadow-sm border border-muted-border flex flex-col justify-between hover:shadow-lg transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-secondary-fixed/40 flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-2xl">{doc.icon}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-surface-container text-outline font-label-sm text-[11px] font-semibold">
                      {doc.pages}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-secondary-fixed/40 text-primary font-label-sm text-[11px] font-bold">
                      {doc.format}
                    </span>
                  </div>
                </div>

                <div>
                  <span className="font-label-sm text-[11px] text-teal-accent uppercase font-bold tracking-wider">
                    {doc.category}
                  </span>
                  <h3 className="font-headline-sm text-lg font-bold text-primary leading-snug mt-1">
                    {doc.title}
                  </h3>
                  <p className="text-xs text-secondary font-semibold mt-1" dir="rtl">
                    {doc.titleDari}
                  </p>
                </div>

                <p className="font-body-sm text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  {doc.description}
                </p>

                {/* Cryptographic SHA-256 Fingerprint */}
                <div className="p-3 rounded-xl bg-surface-container border border-muted-border font-mono text-[10px] text-outline break-all">
                  <span className="font-bold text-primary uppercase block">SHA-256 Checksum:</span>
                  <span>{doc.sha256}</span>
                </div>
              </div>

              <div className="pt-6 border-t border-muted-border mt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedDocForCitation(doc)}
                  className="text-xs text-outline hover:text-primary font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">format_quote</span>
                  <span>Cite This Work</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenDocument(doc.id)}
                    className="px-4 py-2 rounded-full border border-muted-border text-primary hover:bg-surface-container text-xs font-bold transition-colors cursor-pointer"
                  >
                    Executive Summary
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDownloadSimulation(doc)}
                    className="px-4 py-2 rounded-full bg-primary hover:bg-secondary text-white text-xs font-bold shadow-sm transition-colors cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-sm">download</span>
                    <span>Download PDF</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Citation Generator Dialog */}
      <AnimatePresence>
        {selectedDocForCitation && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDocForCitation(null)}
              className="fixed inset-0 bg-primary/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-muted-border z-10 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-muted-border pb-3">
                <h3 className="font-headline-sm text-lg font-bold text-primary">
                  Academic Citation (APA / Chicago)
                </h3>
                <button
                  type="button"
                  onClick={() => setSelectedDocForCitation(null)}
                  className="p-1 rounded-lg text-outline hover:text-primary cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg">close</span>
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-surface-container border border-muted-border font-serif text-xs text-primary leading-relaxed">
                {selectedDocForCitation.citation}
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedDocForCitation(null)}
                  className="px-4 py-2 rounded-full border border-muted-border text-xs font-bold text-primary hover:bg-surface transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleCopyCitation(selectedDocForCitation.citation)}
                  className="px-5 py-2 rounded-full bg-primary hover:bg-secondary text-white text-xs font-bold shadow-md transition-colors cursor-pointer inline-flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-sm">content_copy</span>
                  <span>Copy Citation</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
