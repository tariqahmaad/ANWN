'use client';

import React, { useEffect, useState } from 'react';
import { useModalA11y } from '@/lib/useModalA11y';

interface VolunteerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function VolunteerModal({ isOpen, onClose }: VolunteerModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [skills, setSkills] = useState<string[]>([]);
  const [hours, setHours] = useState('2-4 hours / week');
  const [submitted, setSubmitted] = useState(false);

  const panelRef = useModalA11y<HTMLDivElement>({
    open: isOpen,
    onClose,
  });

  useEffect(() => {
    if (isOpen) return;
    setName('');
    setEmail('');
    setSkills([]);
    setHours('2-4 hours / week');
    setSubmitted(false);
  }, [isOpen]);

  if (!isOpen) return null;

  const toggleSkill = (skill: string) => {
    if (skills.includes(skill)) {
      setSkills(skills.filter((s) => s !== skill));
    } else {
      setSkills([...skills, skill]);
    }
  };

  const skillOptions = [
    'Online English Tutoring',
    'Coding & Web Development Mentorship',
    'Dari / Pashto Translation & Proofreading',
    'Digital Security & Privacy Training',
    'Curriculum & Textbook Development',
    'Grant Writing & Advocacy Research',
  ];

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
        aria-labelledby="volunteer-modal-title"
        tabIndex={-1}
        className="max-w-xl w-full bg-surface-crisp rounded-3xl overflow-hidden shadow-2xl border border-muted-border my-8 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 bg-surface-container-low border-b border-muted-border flex items-start justify-between">
          <div>
            <span className="font-label-sm text-[11px] font-bold text-secondary uppercase tracking-widest block">
              Decentralized Solidarity
            </span>
            <h2 id="volunteer-modal-title" className="font-headline-sm text-headline-sm text-primary font-bold mt-0.5">
              Volunteer with ANWN
            </h2>
            <p className="font-body-sm text-xs text-on-surface-variant mt-1">
              Join international specialists and diaspora mentors supporting Afghan girls through secure
              remote platforms.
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
                <span aria-hidden="true" className="material-symbols-outlined text-3xl">how_to_reg</span>
              </div>
              <h3 className="font-headline-sm text-primary font-bold">Application Received</h3>
              <p className="font-body-sm text-on-surface-variant max-w-sm mx-auto text-xs leading-relaxed">
                Thank you, <strong className="text-primary">{name}</strong>. Our volunteer coordination
                team will review your profile and match you with an active clandestine learning pod
                within five business days once this prototype is connected to the live intake service.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="volunteer-name" className="block font-label-sm text-xs font-semibold text-on-surface mb-1">
                    Your Full Name *
                  </label>
                  <input
                    id="volunteer-name"
                    type="text"
                    required
                    aria-required="true"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Maryam Rezaei"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-muted-border text-xs focus:outline-none focus:ring-1 focus:ring-secondary"
                  />
                </div>
                <div>
                  <label htmlFor="volunteer-email" className="block font-label-sm text-xs font-semibold text-on-surface mb-1">
                    Email Address *
                  </label>
                  <input
                    id="volunteer-email"
                    type="email"
                    required
                    aria-required="true"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="mentor@institution.org"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-muted-border text-xs focus:outline-none focus:ring-1 focus:ring-secondary"
                  />
                </div>
              </div>

              <div>
                <span id="volunteer-skills-label" className="block font-label-sm text-xs font-semibold text-on-surface mb-2">
                  Select Areas of Contribution
                </span>
                <div role="group" aria-labelledby="volunteer-skills-label" className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {skillOptions.map((skill) => {
                    const isChecked = skills.includes(skill);
                    return (
                      <button
                        type="button"
                        key={skill}
                        onClick={() => toggleSkill(skill)}
                        className={`text-start p-2.5 rounded-xl border text-xs transition-colors flex items-center gap-2 cursor-pointer ${
                          isChecked
                            ? 'bg-primary-container text-white border-primary'
                            : 'bg-surface-container-low text-on-surface-variant border-muted-border hover:bg-surface-container'
                        }`}
                      >
                        <span aria-hidden="true" className="material-symbols-outlined text-sm">
                          {isChecked ? 'check_box' : 'check_box_outline_blank'}
                        </span>
                        <span className="line-clamp-1">{skill}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="volunteer-hours" className="block font-label-sm text-xs font-semibold text-on-surface mb-1">
                  Weekly Availability
                </label>
                <select
                  id="volunteer-hours"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-muted-border text-xs focus:outline-none focus:ring-1 focus:ring-secondary"
                >
                  <option value="1-2 hours / week">1–2 hours per week</option>
                  <option value="2-4 hours / week">2–4 hours per week</option>
                  <option value="5+ hours / week">5+ hours per week (Intensive Fellowship)</option>
                  <option value="Project-based Advisory">Project-based Advisory & Review</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-primary text-on-primary font-label-md text-xs font-bold shadow-md hover:bg-secondary transition-all cursor-pointer"
              >
                Submit Volunteer Registration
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
