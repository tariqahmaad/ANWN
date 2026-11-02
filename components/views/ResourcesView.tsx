'use client';

import React, { useState, useMemo, useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useToast } from '@/components/Toast';
import { useModalA11y } from '@/lib/useModalA11y';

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
      'Dual-custody verification ledger audit of direct-aid disbursement to women’s cooperatives across 34 provinces.',
    icon: 'verified',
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
    citation: "ANWN Educational Directorate. (2024). 4-Level Digital Literacy Ladder Curriculum and Offline Deployment Protocol. Kabul: Open Learning Division.",
  },
];

export default function ResourcesView({ onOpenDocument, onNavigate }: ResourcesViewProps) {
  const { showToast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDocForCitation, setSelectedDocForCitation] = useState<DocItem | null>(null);
  const citationTitleId = useId();
  const citationPanelRef = useModalA11y<HTMLDivElement>({
    open: selectedDocForCitation !== null,
    onClose: () => setSelectedDocForCitation(null),
  });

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

  const handlePreviewNotice = () => {
    showToast('Preview only — signed PDFs are released by the client at launch.', 'info', 'info');
  };

  return (
    <div className="flex flex-col w-full bg-background min-h-screen pb-20">
      {/* Editorial Header */}
      <section className="w-full bg-surface-crisp py-12 px-4 sm:px-6 lg:px-12 border-b border-muted-border">
        <div className="max-w-7xl mx-auto flex flex-col gap-4">
          <div className="flex items-center gap-2 font-label-sm text-label-sm text-secondary uppercase tracking-widest font-semibold">
            <button
              onClick={() => onNavigate('home')}
              className="hover:underline text-on-surface-variant cursor-pointer"
              type="button"
            >
              Home
            </button>
            <span className="text-muted-border">/</span>
            <span className="text-primary font-bold">Resources & Archives</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-headline-lg text-primary tracking-tight break-words">
                Public Archives & Policy Dossiers
              </h1>
              <p className="font-body-lg text-sm sm:text-base text-on-surface-variant max-w-2xl mt-1">
                Verified documentation, institutional audit reports, human rights submissions, and
                decentralized educational toolkits available for academic and diplomatic partners.
              </p>
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant font-label-sm text-xs bg-surface-container px-3 py-1.5 rounded-full border border-muted-border">
              <span aria-hidden="true" className="material-symbols-outlined text-tertiary-container text-sm">
                description
              </span>
              <span>Preview editions · citations available</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-8 w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-surface-crisp p-4 rounded-2xl border border-muted-border shadow-sm">
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <label htmlFor="resources-search" className="sr-only">
              Search reports and dossiers
            </label>
            <span aria-hidden="true" className="material-symbols-outlined absolute start-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
              search
            </span>
            <input
              id="resources-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search reports and dossiers..."
              className="w-full ps-9 pe-4 py-2.5 rounded-xl bg-surface-container border border-muted-border text-sm text-primary focus:outline-none focus:ring-2 focus:ring-secondary/40 font-medium min-h-[44px]"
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
                    : 'bg-surface-container text-on-surface-variant hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Documents Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 w-full">
        {filteredDocs.length === 0 && (
          <div role="status" className="bg-surface-crisp rounded-3xl border border-muted-border p-10 text-center space-y-3">
            <span aria-hidden="true" className="material-symbols-outlined text-4xl text-on-surface-variant/60">
              search_off
            </span>
            <p className="font-headline-sm text-lg text-primary">No documents match this filter</p>
            <p className="font-body-sm text-xs text-on-surface-variant max-w-sm mx-auto">
              Clear the search or pick “All” to see the full library.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="min-h-[44px] px-5 rounded-full bg-primary text-white text-xs font-bold hover:bg-primary-container transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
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
                    <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-[11px] font-semibold">
                      {doc.pages}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-secondary-fixed/40 text-primary font-label-sm text-[11px] font-bold">
                      {doc.format}
                    </span>
                  </div>
                </div>

                <div>
                  <span className="font-label-sm text-[11px] text-tertiary-container uppercase font-bold tracking-wider">
                    {doc.category}
                  </span>
                  <h2 className="font-headline-sm text-lg text-primary leading-snug mt-1">
                    {doc.title}
                  </h2>
                  <p className="text-xs text-secondary font-semibold mt-1" dir="rtl" lang="fa">
                    {doc.titleDari}
                  </p>
                </div>

                <p className="font-body-sm text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  {doc.description}
                </p>

                <div className="flex flex-wrap items-center gap-2 font-label-sm text-[11px] text-on-surface-variant">
                  <span className="rounded-full bg-surface-container px-2.5 py-1">{doc.date}</span>
                  <span className="rounded-full bg-surface-container px-2.5 py-1">{doc.pages}</span>
                </div>
              </div>

              <div className="pt-6 border-t border-muted-border mt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedDocForCitation(doc)}
                  className="min-h-[44px] text-xs text-on-surface-variant hover:text-primary font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-sm">format_quote</span>
                  <span>Cite This Work</span>
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenDocument(doc.id)}
                    className="min-h-[44px] px-4 py-2 rounded-full border border-muted-border text-primary hover:bg-surface-container text-xs font-bold transition-colors cursor-pointer"
                  >
                    Executive Summary
                  </button>

                  <button
                    type="button"
                    onClick={handlePreviewNotice}
                    className="min-h-[44px] px-4 py-2 rounded-full bg-primary hover:bg-primary-container text-white text-xs font-bold shadow-sm transition-colors cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <span aria-hidden="true" className="material-symbols-outlined text-sm">download</span>
                    <span>Preview PDF</span>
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
              aria-hidden="true"
              className="fixed inset-0 bg-primary/60 backdrop-blur-md"
            />
            <motion.div
              ref={citationPanelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={citationTitleId}
              tabIndex={-1}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-xl bg-surface-crisp rounded-3xl p-6 sm:p-8 shadow-2xl border border-muted-border z-10 space-y-4 outline-none"
            >
              <div className="flex items-center justify-between gap-3 border-b border-muted-border pb-3">
                <h2 id={citationTitleId} className="font-headline-sm text-lg text-primary">
                  Academic Citation (APA / Chicago)
                </h2>
                <button
                  type="button"
                  onClick={() => setSelectedDocForCitation(null)}
                  aria-label="Close citation dialog"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-container cursor-pointer"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-lg">close</span>
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-surface-container border border-muted-border font-serif text-xs text-primary leading-relaxed">
                {selectedDocForCitation.citation}
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedDocForCitation(null)}
                  className="min-h-[44px] px-4 py-2 rounded-full border border-muted-border text-xs font-bold text-primary hover:bg-surface-container transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleCopyCitation(selectedDocForCitation.citation)}
                  className="min-h-[44px] px-5 py-2 rounded-full bg-primary hover:bg-primary-container text-white text-xs font-bold shadow-md transition-colors cursor-pointer inline-flex items-center gap-1.5"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-sm">content_copy</span>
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
