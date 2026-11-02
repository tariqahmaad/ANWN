'use client';

import React, { useEffect, useState } from 'react';
import { useModalA11y } from '@/lib/useModalA11y';

interface PartnerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PartnerModal({ isOpen, onClose }: PartnerModalProps) {
  const [orgName, setOrgName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [partnerType, setPartnerType] = useState('Philanthropic Foundation');
  const [proposal, setProposal] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const panelRef = useModalA11y<HTMLDivElement>({
    open: isOpen,
    onClose,
  });

  useEffect(() => {
    if (isOpen) return;
    setOrgName('');
    setContactName('');
    setEmail('');
    setPartnerType('Philanthropic Foundation');
    setProposal('');
    setSubmitted(false);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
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
        aria-labelledby="partner-modal-title"
        tabIndex={-1}
        className="max-w-xl w-full bg-surface-crisp rounded-3xl overflow-hidden shadow-2xl border border-muted-border my-8 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 bg-surface-container-low border-b border-muted-border flex items-start justify-between">
          <div>
            <span className="font-label-sm text-[11px] font-bold text-secondary uppercase tracking-widest block">
              Institutional Alliances & Grants
            </span>
            <h2 id="partner-modal-title" className="font-headline-sm text-headline-sm text-primary font-bold mt-0.5">
              Partner with the Network
            </h2>
            <p className="font-body-sm text-xs text-on-surface-variant mt-1">
              Join universities, humanitarian foundations, and international coalitions sustaining
              autonomous women-led agency in Afghanistan.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="h-11 w-11 rounded-full bg-surface-crisp hover:bg-surface text-primary flex items-center justify-center transition-colors shadow-sm cursor-pointer border border-muted-border shrink-0 ms-4"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto max-h-[60vh]">
          {submitted ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-teal-accent/20 text-teal-accent flex items-center justify-center mx-auto">
                <span aria-hidden="true" className="material-symbols-outlined text-3xl">handshake</span>
              </div>
              <h3 className="font-headline-sm text-primary font-bold">Alliance Inquiry Logged</h3>
              <p className="font-body-sm text-on-surface-variant max-w-sm mx-auto text-xs leading-relaxed">
                Thank you, <strong className="text-primary">{orgName}</strong>. Our external relations
                directorate in Geneva and Kabul will review your memorandum and initiate direct dialogue
                via secure channels.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="partner-org-name" className="block font-label-sm text-xs font-semibold text-on-surface mb-1">
                    Institution / Entity Name *
                  </label>
                  <input
                    id="partner-org-name"
                    type="text"
                    required
                    aria-required="true"
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="e.g. Oxford Center for Human Rights"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-muted-border text-xs focus:outline-none focus:ring-1 focus:ring-secondary"
                  />
                </div>
                <div>
                  <label htmlFor="partner-entity-type" className="block font-label-sm text-xs font-semibold text-on-surface mb-1">
                    Entity Type
                  </label>
                  <select
                    id="partner-entity-type"
                    value={partnerType}
                    onChange={(e) => setPartnerType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-muted-border text-xs focus:outline-none focus:ring-1 focus:ring-secondary"
                  >
                    <option value="Philanthropic Foundation">Philanthropic Foundation</option>
                    <option value="Academic / University Coalition">Academic / University Coalition</option>
                    <option value="International Human Rights Agency">International Human Rights Agency</option>
                    <option value="Technology & Connectivity Provider">Technology & Connectivity Provider</option>
                    <option value="Diaspora Solidarity Collective">Diaspora Solidarity Collective</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="partner-contact-name" className="block font-label-sm text-xs font-semibold text-on-surface mb-1">
                    Focal Point Representative *
                  </label>
                  <input
                    id="partner-contact-name"
                    type="text"
                    required
                    aria-required="true"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Name & Title"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-muted-border text-xs focus:outline-none focus:ring-1 focus:ring-secondary"
                  />
                </div>
                <div>
                  <label htmlFor="partner-email" className="block font-label-sm text-xs font-semibold text-on-surface mb-1">
                    Institutional Email *
                  </label>
                  <input
                    id="partner-email"
                    type="email"
                    required
                    aria-required="true"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="liaison@institution.org"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-muted-border text-xs focus:outline-none focus:ring-1 focus:ring-secondary"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="partner-proposal" className="block font-label-sm text-xs font-semibold text-on-surface mb-1">
                  Partnership Intent / Brief Summary *
                </label>
                <textarea
                  id="partner-proposal"
                  required
                  aria-required="true"
                  rows={3}
                  value={proposal}
                  onChange={(e) => setProposal(e.target.value)}
                  placeholder="Outline proposed collaboration (e.g. grant allocation, e-learning licenses, solar hardware, legal advocacy coordination)..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-muted-border text-xs focus:outline-none focus:ring-1 focus:ring-secondary resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-primary text-on-primary font-label-md text-xs font-bold shadow-md hover:bg-secondary transition-all cursor-pointer"
              >
                Submit Institutional Partnership Inquiry
              </button>
            </form>
          )}
        </div>

        <div className="p-4 bg-surface-container-low border-t border-muted-border flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full font-label-md text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
