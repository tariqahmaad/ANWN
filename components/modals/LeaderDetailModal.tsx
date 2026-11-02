'use client';

import React, { useState } from 'react';
import { Leader } from '@/lib/data';
import { useModalA11y } from '@/lib/useModalA11y';
import BrandImage from '@/components/BrandImage';

interface LeaderDetailModalProps {
  leader: Leader | null;
  onClose: () => void;
}

export default function LeaderDetailModal({ leader, onClose }: LeaderDetailModalProps) {
  const [noteSent, setNoteSent] = useState(false);
  const [message, setMessage] = useState('');

  const panelRef = useModalA11y<HTMLDivElement>({
    open: Boolean(leader),
    onClose,
  });

  if (!leader) return null;

  const handleSendNote = (e: React.FormEvent) => {
    e.preventDefault();
    setNoteSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="leader-detail-title"
        tabIndex={-1}
        className="max-w-2xl w-full bg-surface-crisp rounded-3xl overflow-hidden shadow-2xl border border-muted-border my-8 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-6 sm:p-8 bg-surface-container-low border-b border-muted-border flex items-start justify-between relative">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-md shrink-0 border-2 border-secondary/40">
              <BrandImage
                src={leader.image}
                alt={leader.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="font-label-sm text-[11px] font-bold text-secondary uppercase tracking-wider block">
                {leader.wing} • {leader.location}
              </span>
              <h2 id="leader-detail-title" className="font-headline-md text-headline-md text-primary font-bold leading-tight mt-0.5">
                {leader.name}
              </h2>
              <span className="font-label-md text-sm text-on-surface-variant font-semibold">
                {leader.title}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="h-11 w-11 rounded-full bg-surface-crisp hover:bg-surface text-primary flex items-center justify-center transition-colors shadow-sm cursor-pointer border border-muted-border"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto max-h-[60vh]">
          <div>
            <h3 className="font-label-sm text-xs font-bold text-secondary uppercase tracking-widest mb-1.5">
              Biography & Leadership Role
            </h3>
            <p className="font-body-md text-on-surface-variant leading-relaxed text-[15px]">
              {leader.bio}
            </p>
          </div>

          <div className="bg-surface-container-low p-5 rounded-2xl space-y-3 border border-muted-border">
            <h4 className="font-label-sm text-xs font-bold text-primary uppercase tracking-wide">
              Academic & Institutional Credentials
            </h4>
            <ul className="space-y-2">
              {leader.credentials.map((cred, idx) => (
                <li key={idx} className="flex items-start gap-2.5 font-body-sm text-[13px] text-on-surface">
                  <span aria-hidden="true" className="material-symbols-outlined text-teal-accent text-base shrink-0 mt-0.5">
                    verified
                  </span>
                  <span>{cred}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Note Transmission Form */}
          <div className="p-5 rounded-2xl bg-surface-container border border-muted-border">
            <h4 className="font-label-sm text-xs font-bold text-primary uppercase tracking-wide mb-2 flex items-center gap-1.5">
              <span aria-hidden="true" className="material-symbols-outlined text-sm text-secondary">encrypted</span>
              <span>Encrypted Institutional Dispatch to {leader.name}</span>
            </h4>

            {noteSent ? (
              <div className="p-3 bg-primary/10 text-primary rounded-xl text-xs flex items-center gap-2">
                <span aria-hidden="true" className="material-symbols-outlined text-teal-accent text-base">check_circle</span>
                <span>Prototype only: this note was not transmitted. In the live service it would be sent securely to {leader.email}.</span>
              </div>
            ) : (
              <form onSubmit={handleSendNote} className="space-y-3">
                <textarea
                  rows={2}
                  required
                  placeholder={`Send a confidential inquiry or partnership note to ${leader.name}...`}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-surface-crisp font-body-sm text-xs border border-muted-border focus:outline-none focus:ring-1 focus:ring-secondary resize-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-full bg-secondary text-white font-label-sm text-xs font-bold hover:bg-secondary-container hover:text-on-secondary-container transition-colors cursor-pointer"
                >
                  Send Encrypted Note
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-6 bg-surface-container-low border-t border-muted-border flex items-center justify-between">
          <span className="font-label-sm text-xs text-on-surface-variant">{leader.email}</span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-primary text-on-primary font-label-sm text-xs font-bold hover:bg-secondary transition-colors cursor-pointer"
          >
            Close Profile
          </button>
        </div>
      </div>
    </div>
  );
}
