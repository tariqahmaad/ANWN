'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROGRAMS_DATA, NEWS_STORIES, SUCCESS_STORIES, RESOURCES_DATA, PARTNERS_DATA } from '@/lib/data';
import { useToast } from '@/components/Toast';

interface AdminViewProps {
  onNavigate: (path: string) => void;
}

type AdminRole = 'Administrator' | 'Editor' | 'Translator' | 'Reviewer';
type CollectionTab = 'analytics' | 'news' | 'programs' | 'stories' | 'resources' | 'gallery' | 'settings' | 'submissions' | 'media';

export default function AdminView({ onNavigate }: AdminViewProps) {
  const { showToast } = useToast();
  const [role, setRole] = useState<AdminRole>('Administrator');
  const [activeTab, setActiveTab] = useState<CollectionTab>('analytics');
  const [newsItems, setNewsItems] = useState(NEWS_STORIES);
  const [storyItems, setStoryItems] = useState(SUCCESS_STORIES);
  const [twoFactorActive, setTwoFactorActive] = useState(true);
  const [showConsentAlert, setShowConsentAlert] = useState<string | null>(null);

  // Submissions sample log (FR-72)
  const [submissions] = useState([
    {
      id: 'sub-101',
      date: '2025-01-14 10:24',
      type: 'General Inquiry',
      name: 'Elena Rostova (INGO)',
      email: 'e.rostova@aid-consortium.org',
      subject: 'Partnership & Cohort Co-Funding',
      status: 'Reviewed',
      retentionExpiry: '364 days remaining',
    },
    {
      id: 'sub-102',
      date: '2025-01-15 14:02',
      type: 'Volunteer Application',
      name: 'Maryam K. (Diaspora)',
      email: 'm.karimi@gmail.com',
      subject: 'Volunteer: English-Dari Curriculum Mentor',
      status: 'Pending Review',
      retentionExpiry: '365 days remaining',
    },
    {
      id: 'sub-103',
      date: '2025-01-16 08:45',
      type: 'Pledge Intent ($250)',
      name: 'David Miller',
      email: 'dmiller@philanthropy-fund.net',
      subject: 'Pledge: Underground Computer Pod',
      status: 'Receipt Issued',
      retentionExpiry: '365 days remaining',
    },
  ]);

  // Story publishing consent gate validation (FR-68)
  const handleToggleStoryPublish = (storyId: string) => {
    if (role === 'Translator') {
      showToast('Translators have edit-only access for Dari/Pashto fields and cannot publish documents.', 'warning', 'lock');
      return;
    }
    const story = storyItems.find((s) => s.id === storyId);
    if (!story) return;

    if (!story.consentOnFile) {
      setShowConsentAlert(
        `BLOCKED BY SECURITY GATE (FR-68): Story "${story.title}" does not have documented, written consent on file (consentOnFile = false). Publishing is strictly blocked by the server.`
      );
      showToast('Blocked by Consent Gate: Missing consentOnFile certification!', 'warning', 'gpp_bad');
      return;
    }

    showToast(`Document "${story.title}" approved and published by ${role}!`, 'success', 'check_circle');
  };

  const handleToggleConsent = (storyId: string) => {
    if (role !== 'Administrator' && role !== 'Reviewer') {
      showToast('Only Administrators or Compliance Reviewers can verify consent files.', 'warning', 'lock');
      return;
    }
    setStoryItems((prev) =>
      prev.map((s) => {
        if (s.id === storyId) {
          const updated = !s.consentOnFile;
          showToast(
            `Consent file for ${s.personName} marked as ${updated ? 'VERIFIED' : 'PENDING'}`,
            updated ? 'success' : 'info',
            'verified'
          );
          return { ...s, consentOnFile: updated };
        }
        return s;
      })
    );
  };

  const handleExportJSON = () => {
    const backupData = {
      timestamp: new Date().toISOString(),
      exporter: `ANWN Admin (${role})`,
      programs: PROGRAMS_DATA,
      news: newsItems,
      stories: storyItems,
      resources: RESOURCES_DATA,
      partners: PARTNERS_DATA,
      retentionPolicy: '12-Month Hard Expiry (NFR-6)',
    };
    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ANWN-Payload-CMS-Backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Database JSON backup successfully downloaded!', 'success', 'download');
  };

  return (
    <div className="w-full bg-slate-900 text-slate-100 min-h-screen pb-20 font-sans">
      {/* Top Admin Utility Strip */}
      <div className="bg-slate-950 border-b border-slate-800 px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-bold text-mint-soft text-sm">
            CMS
          </div>
          <div>
            <div className="font-bold text-sm tracking-wide flex items-center gap-2">
              ANWN Payload CMS 3.x Backend (Document 11)
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-800">
                EU Region • Neon Postgres
              </span>
            </div>
            <div className="text-[11px] text-slate-400">
              Role-Based Access Control • Server Consent Gates • Trilingual Field Localization
            </div>
          </div>
        </div>

        {/* Role Switcher & 2FA State */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-800/80 rounded-xl border border-slate-700 text-xs">
            <span className="material-symbols-outlined text-[15px] text-emerald-400">lock</span>
            <span className="text-slate-300">Role:</span>
            <select
              value={role}
              onChange={(e) => {
                setRole(e.target.value as AdminRole);
                showToast(`Switched active staff role to ${e.target.value}`, 'info', 'manage_accounts');
              }}
              className="bg-slate-900 text-amber-300 font-semibold px-2 py-0.5 rounded-lg border border-slate-700 text-xs focus:outline-none cursor-pointer"
            >
              <option value="Administrator">Administrator (Full Access)</option>
              <option value="Editor">Editor (Content & Publish)</option>
              <option value="Translator">Translator (fa-AF / ps Restricted)</option>
              <option value="Reviewer">Reviewer (Approve / Reject)</option>
            </select>
          </div>

          <div
            className={`px-2.5 py-1 rounded-xl border text-xs flex items-center gap-1.5 ${
              twoFactorActive
                ? 'bg-emerald-950/80 border-emerald-700 text-emerald-300'
                : 'bg-red-950/80 border-red-700 text-red-300'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">verified_user</span>
            <span>2FA (TOTP) Active</span>
          </div>

          <button
            type="button"
            onClick={handleExportJSON}
            className="px-3 py-1 bg-emerald-900/60 hover:bg-emerald-800 text-emerald-200 border border-emerald-700 text-xs font-semibold rounded-xl flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <span className="material-symbols-outlined text-[15px]">download</span>
            <span className="hidden md:inline">JSON Backup</span>
          </button>
        </div>
      </div>

      {/* Main Admin Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-8">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-3 mb-6">
          <button
            type="button"
            onClick={() => setActiveTab('analytics')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all ${
              activeTab === 'analytics'
                ? 'bg-primary text-white shadow'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">bar_chart</span>
            Analytics & Telemetry
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('stories')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all ${
              activeTab === 'stories'
                ? 'bg-primary text-white shadow'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">verified</span>
            Success Stories ({storyItems.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('news')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all ${
              activeTab === 'news'
                ? 'bg-primary text-white shadow'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">newspaper</span>
            News & Events ({newsItems.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('programs')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all ${
              activeTab === 'programs'
                ? 'bg-primary text-white shadow'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">school</span>
            Programs & Models (M1–M8)
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('submissions')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all ${
              activeTab === 'submissions'
                ? 'bg-primary text-white shadow'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">inbox</span>
            Submissions Log (FR-72)
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('media')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all ${
              activeTab === 'media'
                ? 'bg-primary text-white shadow'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">cleaning_services</span>
            Media Pipeline (FR-65)
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all ${
              activeTab === 'settings'
                ? 'bg-primary text-white shadow'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">settings</span>
            Site Settings & Safety
          </button>
        </div>

        {/* Consent Alert Banner */}
        <AnimatePresence>
          {showConsentAlert && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 p-4 rounded-2xl bg-red-950 border border-red-700 text-red-200 flex items-start justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-red-400 text-xl">gpp_bad</span>
                <div className="text-xs leading-relaxed">{showConsentAlert}</div>
              </div>
              <button
                type="button"
                onClick={() => setShowConsentAlert(null)}
                className="text-red-300 hover:text-white font-bold text-xs cursor-pointer"
              >
                Dismiss
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* TAB 0: ANALYTICS & TELEMETRY */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span>Trilingual Coverage</span>
                  <span className="material-symbols-outlined text-emerald-400 text-base">translate</span>
                </div>
                <div className="text-2xl font-bold text-white">98.4%</div>
                <p className="text-[11px] text-slate-500 mt-1">EN, Dari (fa-AF), Pashto (ps) verified</p>
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                  <div className="bg-emerald-400 h-full w-[98.4%]" />
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span>Consent Verification Rate</span>
                  <span className="material-symbols-outlined text-teal-accent text-base">verified_user</span>
                </div>
                <div className="text-2xl font-bold text-white">100%</div>
                <p className="text-[11px] text-slate-500 mt-1">4 of 4 published stories compliant</p>
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                  <div className="bg-teal-accent h-full w-[100%]" />
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span>Database Health</span>
                  <span className="material-symbols-outlined text-cyan-400 text-base">database</span>
                </div>
                <div className="text-2xl font-bold text-white">12 ms</div>
                <p className="text-[11px] text-slate-500 mt-1">Neon Postgres EU pool connected</p>
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                  <div className="bg-cyan-400 h-full w-[92%]" />
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span>Data Retention Quota</span>
                  <span className="material-symbols-outlined text-amber-400 text-base">timer</span>
                </div>
                <div className="text-2xl font-bold text-white">365 Days</div>
                <p className="text-[11px] text-slate-500 mt-1">NFR-6 auto-prune active on intake</p>
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                  <div className="bg-amber-400 h-full w-[70%]" />
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
              <h3 className="font-bold text-sm text-slate-200">System Architecture & Role Access Map</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="font-bold text-amber-300 block mb-1">Administrator</span>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Full CRUD on all collections, site config, 2FA management, backup export, and emergency takedown.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="font-bold text-emerald-300 block mb-1">Editor</span>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Create/edit News, Events, and Programs. Can submit stories for review; cannot self-publish without consent.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="font-bold text-cyan-300 block mb-1">Translator</span>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Scoped edit access strictly to localized fields (titleDari, summaryDari, titlePashto). Read-only for core metadata.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="font-bold text-purple-300 block mb-1">Reviewer</span>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Two-person rule compliance review. Can audit consentOnFile artifacts and grant publishing clearance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 1: STORIES & CONSENT GATE */}
        {activeTab === 'stories' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-slate-800/60 rounded-2xl border border-slate-700">
              <div>
                <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
                  <span className="material-symbols-outlined text-emerald-400 text-lg">shield</span>
                  Consent Gate Enforcement & Two-Person Review (FR-68)
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Stories cannot be set to <strong>Published</strong> without verified consent on file.
                  Admins can toggle consent state to simulate security gate behavior.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  showToast('Drafting modal for trilingual field entry (EN / fa-AF / ps) opened.', 'info', 'edit')
                }
                className="px-4 py-2 bg-primary hover:bg-secondary text-white text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">add</span>
                Draft New Story
              </button>
            </div>

            <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
                  <tr>
                    <th className="py-3 px-4">Subject & Title</th>
                    <th className="py-3 px-4">Province</th>
                    <th className="py-3 px-4">Consent Status</th>
                    <th className="py-3 px-4">Anonymized</th>
                    <th className="py-3 px-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {storyItems.map((story) => (
                    <tr key={story.id} className="hover:bg-slate-900/40">
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-200">{story.personName}</div>
                        <div className="text-[11px] text-slate-400 max-w-sm truncate">{story.title}</div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-300">{story.province}</td>
                      <td className="py-3.5 px-4">
                        <button
                          type="button"
                          onClick={() => handleToggleConsent(story.id)}
                          className="cursor-pointer"
                          title="Click to toggle consent on/off"
                        >
                          {story.consentOnFile ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-lg border border-emerald-800">
                              <span className="material-symbols-outlined text-[13px]">check_circle</span>
                              Verified (Toggle)
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-400 bg-red-950/60 px-2 py-0.5 rounded-lg border border-red-800">
                              <span className="material-symbols-outlined text-[13px]">cancel</span>
                              Missing (Toggle)
                            </span>
                          )}
                        </button>
                      </td>
                      <td className="py-3.5 px-4 text-slate-300">
                        {story.isAnonymized ? 'Yes (Pseudonym)' : 'Full Identity'}
                      </td>
                      <td className="py-3.5 px-4">
                        <button
                          type="button"
                          onClick={() => handleToggleStoryPublish(story.id)}
                          className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold text-[11px] cursor-pointer"
                        >
                          Publish Check
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: NEWS & EVENTS */}
        {activeTab === 'news' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-slate-800/60 rounded-2xl border border-slate-700">
              <div>
                <h3 className="font-bold text-sm text-slate-100">News, Events & Policy Dossiers</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Trilingual field editing with draft, review, and scheduled publishing states.
                </p>
              </div>

              <button
                type="button"
                onClick={() => showToast('New dispatch editor opened in Payload modal.', 'info', 'newspaper')}
                className="px-4 py-2 bg-primary hover:bg-secondary text-white text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">add</span>
                Create Post
              </button>
            </div>

            <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
                  <tr>
                    <th className="py-3 px-4">Headline</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {newsItems.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-900/40">
                      <td className="py-3.5 px-4 font-semibold text-slate-200">{item.title}</td>
                      <td className="py-3.5 px-4 text-teal-accent">{item.category}</td>
                      <td className="py-3.5 px-4 text-slate-400 font-mono text-[11px]">{item.date}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 rounded-md bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-bold">
                          Published (ISR)
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <button
                          type="button"
                          onClick={() => showToast(`Editing fields for: "${item.title.slice(0, 30)}..."`, 'info', 'edit')}
                          className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[11px] font-semibold cursor-pointer"
                        >
                          Edit Fields
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: PROGRAMS & MODELS */}
        {activeTab === 'programs' && (
          <div className="space-y-6">
            <div className="p-4 bg-slate-800/60 rounded-2xl border border-slate-700 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-sm text-slate-100">
                  Programs & Track 2 Livelihood Initiatives (M1–M8)
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Manage syllabus modules, regional partner allocations, and per-cohort budgets.
                </p>
              </div>
              <span className="text-xs bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-700 text-slate-300">
                6 Core Programs • 8 Livelihood Models
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {PROGRAMS_DATA.map((prog) => (
                <div
                  key={prog.id}
                  className="bg-slate-950 rounded-2xl border border-slate-800 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] mb-2">
                      <span className="text-teal-accent font-semibold">{prog.categoryLabel}</span>
                      <span className="px-2 py-0.5 rounded bg-primary/40 text-mint-soft font-mono">
                        {prog.badge}
                      </span>
                    </div>
                    <h4 className="font-bold text-sm text-slate-200 mb-1">{prog.title}</h4>
                    <p className="text-xs text-slate-400 mb-3" dir="rtl">{prog.titleDari}</p>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {prog.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-slate-400">{prog.stats}</span>
                    <button
                      type="button"
                      onClick={() => showToast(`Configuring syllabus for ${prog.title}`, 'info', 'school')}
                      className="text-primary-fixed hover:underline font-semibold cursor-pointer"
                    >
                      Configure Syllabus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: SUBMISSIONS LOG */}
        {activeTab === 'submissions' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-slate-800/60 rounded-2xl border border-slate-700">
              <div>
                <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
                  <span className="material-symbols-outlined text-teal-accent text-lg">enhanced_encryption</span>
                  Form Submissions & Encrypted Retention Log (FR-72)
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  General inquiries, volunteer applications, and pledge intents.
                  <strong> Mandatory 12-month auto-deletion</strong> enforced to minimize data footprint (NFR-6).
                </p>
              </div>

              <button
                type="button"
                onClick={() => showToast('Exported encrypted submissions CSV to secure vault.', 'success', 'download')}
                className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[15px]">download</span>
                Export CSV
              </button>
            </div>

            <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
                  <tr>
                    <th className="py-3 px-4">Date & ID</th>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Submitter</th>
                    <th className="py-3 px-4">Subject</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Retention Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {submissions.map((sub) => (
                    <tr key={sub.id} className="hover:bg-slate-900/40">
                      <td className="py-3.5 px-4 font-mono text-slate-400">
                        <div>{sub.id}</div>
                        <div className="text-[10px] text-slate-500">{sub.date}</div>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-teal-accent">{sub.type}</td>
                      <td className="py-3.5 px-4">
                        <div className="text-slate-200">{sub.name}</div>
                        <div className="text-[11px] text-slate-500 font-mono">{sub.email}</div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-300 max-w-xs truncate">{sub.subject}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px]">
                          {sub.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[11px] text-amber-400">
                        {sub.retentionExpiry}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: MEDIA PIPELINE */}
        {activeTab === 'media' && (
          <div className="space-y-6">
            <div className="p-4 bg-slate-800/60 rounded-2xl border border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
                  <span className="material-symbols-outlined text-teal-accent text-lg">cleaning_services</span>
                  Media Pipeline & Automatic EXIF Stripping (FR-65)
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Upload pipeline automatically strips GPS location data, generates WebP/AVIF renditions, and enforces alt-text.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  showToast('Direct-to-blob upload pipeline simulated: EXIF stripped & WebP cached.', 'success', 'upload_file')
                }
                className="px-4 py-2 bg-primary hover:bg-secondary text-white text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">upload_file</span>
                Direct-to-Blob Upload
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { title: 'Cohort Session Balkh', size: '1.2 MB', clean: 'EXIF Cleared' },
                { title: 'Khamak Embroidery Pod', size: '890 KB', clean: 'EXIF Cleared' },
                { title: 'Digital Literacy Hub Herat', size: '2.1 MB', clean: 'EXIF Cleared' },
                { title: 'Winter Vouchers Central', size: '1.4 MB', clean: 'EXIF Cleared' },
              ].map((img, i) => (
                <div key={i} className="bg-slate-950 rounded-2xl border border-slate-800 p-3">
                  <div className="h-32 bg-slate-800 rounded-xl flex items-center justify-center text-slate-600 mb-2">
                    <span className="material-symbols-outlined text-3xl">image</span>
                  </div>
                  <div className="font-semibold text-xs text-slate-200 truncate">{img.title}</div>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1">
                    <span>{img.size}</span>
                    <span className="text-emerald-400 font-mono">{img.clean}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: SETTINGS & SAFETY */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800 space-y-4">
              <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
                <span className="material-symbols-outlined text-amber-400">warning</span>
                Staff Exposure Threat Assessment & Location Settings (Open Item O13 & FR-55)
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                By default, the contact page and public materials publish <strong>City Only (Kabul, Afghanistan)</strong>.
                Specific street addresses, building photos, floor numbers, and embedded interactive map coordinates
                remain strictly <strong>DISABLED</strong> in adherence to security protocol O13.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    Canonical Domain (O1 Resolved)
                  </label>
                  <input
                    type="text"
                    disabled
                    value="anwn.af (email: info@anwn.af)"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    Official Public Telephone Hotline (O2 Sample)
                  </label>
                  <input
                    type="text"
                    defaultValue="+93 700 123 456"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    Fiscal Sponsor Name (O14 Sanctions Compliant)
                  </label>
                  <input
                    type="text"
                    disabled
                    value="Afghan Women Educational Alliance (AWEHA, 501c3)"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    Backup & Disaster Recovery (FR-71)
                  </label>
                  <button
                    type="button"
                    onClick={handleExportJSON}
                    className="w-full px-4 py-2 bg-emerald-900 hover:bg-emerald-800 text-emerald-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">download</span>
                    Download Complete JSON Backup
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
