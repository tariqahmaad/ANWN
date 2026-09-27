'use client';

import React, { useState } from 'react';

interface DonationConfirmationModalProps {
  details: {
    amount: number;
    frequency: string;
    donorName: string;
    email: string;
    anonymous: boolean;
    method: string;
  } | null;
  onClose: () => void;
}

export default function DonationConfirmationModal({
  details,
  onClose,
}: DonationConfirmationModalProps) {
  const [receiptNumber] = useState(
    () => 'ANWN-' + Math.floor(100000 + Math.random() * 900000)
  );
  const [dateStr] = useState(() =>
    new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  );

  if (!details) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="max-w-xl w-full bg-surface-crisp rounded-3xl overflow-hidden shadow-2xl border border-muted-border my-8 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decorative Top Banner */}
        <div className="bg-gradient-to-r from-primary-container via-primary to-secondary p-8 text-on-primary text-center relative overflow-hidden">
          <div className="w-16 h-16 rounded-full bg-surface-crisp/20 backdrop-blur-md text-mint-soft flex items-center justify-center mx-auto mb-3 border border-white/20">
            <span className="material-symbols-outlined text-3xl">volunteer_activism</span>
          </div>
          <span className="font-label-sm text-xs font-bold tracking-widest text-mint-soft uppercase block mb-1">
            Solidarity Contribution Confirmed
          </span>
          <h2 className="font-headline-md text-headline-md text-surface font-bold">
            Tashakor. Thank You for Standing With Us.
          </h2>
          <p className="font-body-sm text-surface-variant/90 mt-1 max-w-sm mx-auto" dir="rtl">
            له موږ سره ستاسو د ملاتړ او پيوستون څخه ډېره مننه.
          </p>
        </div>

        {/* Receipt Details */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="bg-surface-container-low rounded-2xl p-5 border border-muted-border space-y-3">
            <div className="flex justify-between items-center text-xs font-label-sm text-outline pb-2 border-b border-muted-border">
              <span>Receipt Ref: {receiptNumber}</span>
              <span>{dateStr}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="font-body-sm text-on-surface-variant">Donation Amount:</span>
              <span className="font-stat-counter text-2xl font-bold text-primary">
                ${details.amount.toFixed(2)} USD
              </span>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-on-surface-variant">Frequency:</span>
              <span className="font-semibold text-secondary">{details.frequency}</span>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-on-surface-variant">Contributor:</span>
              <span className="font-semibold text-on-surface">
                {details.anonymous ? 'Anonymous Supporter' : details.donorName}
              </span>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-on-surface-variant">Disbursement Method:</span>
              <span className="font-semibold text-on-surface">{details.method}</span>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-on-surface-variant">Direct Aid Allocation:</span>
              <span className="font-bold text-teal-accent">92.4% Verified Grassroots Flow</span>
            </div>
          </div>

          <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed text-center">
            A cryptographically signed tax-deductible receipt has been dispatched to{' '}
            <strong className="text-primary">{details.email}</strong>. 501(c)(3) partnered oversight
            ensures your gift immediately supports solar distance tablets, teacher stipends, and
            clandestine safe learning pods.
          </p>
        </div>

        {/* Modal Actions */}
        <div className="p-5 bg-surface-container-low border-t border-muted-border flex items-center justify-between">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 text-xs font-label-md text-secondary hover:text-primary transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">print</span>
            <span>Print Official Receipt</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-md text-xs font-bold hover:bg-secondary transition-all shadow-md cursor-pointer"
          >
            Return to Network Portal
          </button>
        </div>
      </div>
    </div>
  );
}
