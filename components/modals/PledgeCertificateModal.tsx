'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useToast } from '@/components/Toast';

interface PledgeCertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  pledgeDetails: {
    amount: number;
    currency: string;
    cohortName?: string;
    donorName: string;
    designation: string;
    date: string;
    refCode: string;
  } | null;
}

export default function PledgeCertificateModal({
  isOpen,
  onClose,
  pledgeDetails,
}: PledgeCertificateModalProps) {
  const { showToast } = useToast();

  if (!isOpen || !pledgeDetails) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(pledgeDetails.refCode);
    showToast('Pledge reference code copied!', 'success', 'content_copy');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-primary/60 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border-2 border-secondary/30 overflow-hidden z-10 p-6 sm:p-8 text-primary my-auto print:m-0 print:border-none print:shadow-none"
        >
          {/* Certificate Header Banner */}
          <div className="text-center pb-6 border-b border-muted-border">
            <div className="w-16 h-16 mx-auto rounded-full bg-primary flex items-center justify-center text-mint shadow-md mb-3">
              <span className="material-symbols-outlined text-3xl">diversity_3</span>
            </div>
            <span className="text-[11px] font-mono tracking-widest uppercase text-secondary font-bold">
              Official Donor Record & Pledge Slip
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary mt-1">
              Afghanistan National Women&apos;s Network
            </h2>
            <p className="text-xs text-outline mt-0.5" dir="rtl">
              شبکه ملی زنان افغانستان • افغانستان اومن نیشنل نیتورک
            </p>
          </div>

          {/* Certificate Body */}
          <div className="py-6 space-y-5">
            <div className="bg-surface-container-low p-4 rounded-2xl border border-muted-border flex items-center justify-between">
              <div>
                <span className="text-xs text-outline block">Pledge Reference Code</span>
                <span className="font-mono text-sm sm:text-base font-bold text-secondary">
                  {pledgeDetails.refCode}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyCode}
                className="px-3 py-1.5 rounded-lg bg-surface border border-muted-border text-xs font-semibold text-primary hover:bg-surface-container transition-colors inline-flex items-center gap-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">content_copy</span>
                <span>Copy Code</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm">
              <div>
                <span className="text-outline block">Beneficiary Initiative:</span>
                <span className="font-bold text-primary">{pledgeDetails.designation}</span>
              </div>
              <div>
                <span className="text-outline block">Pledged Amount:</span>
                <span className="font-bold text-teal text-base">
                  {pledgeDetails.currency} {pledgeDetails.amount.toLocaleString()}
                </span>
              </div>
              <div>
                <span className="text-outline block">Registered Donor / Ally:</span>
                <span className="font-bold text-primary">{pledgeDetails.donorName}</span>
              </div>
              <div>
                <span className="text-outline block">Date of Pledge:</span>
                <span className="font-bold text-primary">{pledgeDetails.date}</span>
              </div>
            </div>

            {/* Fiscal Sponsor Status (FR-50) */}
            <div className="p-4 rounded-2xl bg-secondary-fixed/20 border border-secondary/20 text-xs text-primary space-y-1">
              <div className="flex items-center gap-1.5 font-bold">
                <span className="material-symbols-outlined text-secondary text-base">verified</span>
                <span>501(c)(3) Fiscal Sponsorship Recognition</span>
              </div>
              <p className="text-[12px] text-slate-text/80 leading-relaxed">
                Charitable contributions in the United States and European Union are processed under 501(c)(3) tax-exempt fiscal sponsorship with the Global Civic Foundation. Donors receive deduction documentation upon wire settlement.
              </p>
            </div>
          </div>

          {/* Certificate Actions */}
          <div className="pt-4 border-t border-muted-border flex items-center justify-between print:hidden">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-muted-border text-xs font-bold text-primary hover:bg-surface transition-colors cursor-pointer"
            >
              Close
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrint}
                className="px-5 py-2.5 rounded-full bg-primary hover:bg-secondary text-white text-xs font-bold shadow-md transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">print</span>
                <span>Print / Save as PDF</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
