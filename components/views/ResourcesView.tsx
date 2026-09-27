'use client';

import React from 'react';

interface ResourcesViewProps {
  onOpenDocument: (docType: string) => void;
  onNavigate: (path: string) => void;
}

export default function ResourcesView({ onOpenDocument, onNavigate }: ResourcesViewProps) {
  const documents = [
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
    },
  ];

  return (
    <div className="flex flex-col w-full bg-background min-h-screen">
      {/* Editorial Header */}
      <section className="w-full bg-surface-crisp py-12 px-6 lg:px-12 border-b border-muted-border">
        <div className="max-w-7xl mx-auto flex flex-col gap-4">
          <div className="flex items-center gap-2 font-label-sm text-label-sm text-secondary uppercase tracking-widest font-semibold">
            <button
              onClick={() => onNavigate('home')}
              className="hover:underline text-on-surface-variant cursor-pointer"
              type="button"
            >
              Home
            </button>
            <span className="text-outline-variant">/</span>
            <span className="text-primary font-bold">Resources & Archives</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
                Public Archives & Policy Dossiers
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mt-1">
                Verified documentation, institutional audit reports, human rights submissions, and
                decentralized educational toolkits available for academic and diplomatic partners.
              </p>
            </div>
            <div className="flex items-center gap-2 text-outline font-label-sm text-xs">
              <span className="material-symbols-outlined text-teal-accent text-sm">lock</span>
              <span>Cryptographically signed & verified</span>
            </div>
          </div>
        </div>
      </section>

      {/* Documents Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-14 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="bg-surface-crisp rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between border border-muted-border group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-surface-container-high text-primary font-label-sm text-[11px] font-bold">
                    {doc.category}
                  </span>
                  <span className="font-body-sm text-[12px] text-outline font-medium">
                    {doc.format} • {doc.pages}
                  </span>
                </div>

                <div className="flex items-start gap-4 pt-2">
                  <div className="w-12 h-12 rounded-2xl bg-secondary-fixed/50 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary-container group-hover:text-surface transition-colors">
                    <span className="material-symbols-outlined text-2xl">{doc.icon}</span>
                  </div>
                  <div>
                    <h2
                      onClick={() => onOpenDocument(doc.id)}
                      className="font-headline-sm text-headline-sm text-primary group-hover:text-secondary transition-colors cursor-pointer font-bold leading-snug"
                    >
                      {doc.title}
                    </h2>
                    <p className="font-label-sm text-[12px] text-secondary font-medium mt-0.5" dir="rtl">
                      {doc.titleDari}
                    </p>
                  </div>
                </div>

                <p className="font-body-md text-on-surface-variant text-[14px] leading-relaxed pt-2">
                  {doc.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-muted-border/60 flex items-center justify-between">
                <span className="font-label-sm text-[12px] text-outline">Released: {doc.date}</span>
                <button
                  onClick={() => onOpenDocument(doc.id)}
                  className="inline-flex items-center gap-2 bg-primary text-on-primary font-label-sm text-label-sm px-5 py-2.5 rounded-full hover:bg-secondary transition-all cursor-pointer font-bold shadow-xs hover:scale-105 active:scale-95"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[16px]">visibility</span>
                  <span>View & Download</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
