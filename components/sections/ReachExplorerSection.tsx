'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';

interface RegionalZone {
  id: string;
  name: string;
  nameDari: string;
  provinces: string[];
  coordinators: number;
  learningPods: number;
  activeCohorts: number;
  priorityFocus: string;
  keyChallenge: string;
}

const REGIONAL_ZONES: RegionalZone[] = [
  {
    id: 'central',
    name: 'Central & Capital Zone',
    nameDari: 'حوزه مرکزی و کابل',
    provinces: ['Kabul', 'Parwan', 'Kapisa', 'Panjshir', 'Wardak', 'Logar'],
    coordinators: 28,
    learningPods: 84,
    activeCohorts: 42,
    priorityFocus: 'Civil Rights Fellowship, Digital Scribe BPO, Legal Advocacy Monitoring',
    keyChallenge: 'Surveillance evasion, cellular jamming, physical shura restrictions',
  },
  {
    id: 'northern',
    name: 'Northern Agricultural & Silk Corridors',
    nameDari: 'حوزه شمال و شاهراه ابریشم',
    provinces: ['Balkh', 'Kunduz', 'Samangan', 'Jawzjan', 'Faryab', 'Sar-e Pol', 'Baghlan', 'Takhar', 'Badakhshan'],
    coordinators: 34,
    learningPods: 96,
    activeCohorts: 58,
    priorityFocus: 'Carpet & Silk Guilds (M6), Beekeeping Agritech (M8), Offline Raspberry Pi Mesh',
    keyChallenge: 'Severe winter passes, high solar battery logistics requirements',
  },
  {
    id: 'western',
    name: 'Western Artisan & Border Hubs',
    nameDari: 'حوزه غرب و هرات',
    provinces: ['Herat', 'Farah', 'Badghis', 'Ghor', 'Nimruz'],
    coordinators: 22,
    learningPods: 65,
    activeCohorts: 36,
    priorityFocus: 'Saffron & Spice E-Commerce (M2), Traditional Embroidery (M6), Cross-Border Export',
    keyChallenge: 'Border checkpoint confiscations, banking liquidity constraints',
  },
  {
    id: 'southern',
    name: 'Southern & Southwestern Valleys',
    nameDari: 'حوزه جنوب و حوزه هلمند',
    provinces: ['Kandahar', 'Helmand', 'Urozgan', 'Zabul', 'Ghazni', 'Paktika'],
    coordinators: 19,
    learningPods: 45,
    activeCohorts: 24,
    priorityFocus: 'Home-Based Kitchen Gardening (M8), Maternal Health Clinics, Discrete Peer Study',
    keyChallenge: 'Highest security containment; strict reliance on offline and verbal shuras',
  },
  {
    id: 'eastern',
    name: 'Eastern & Central Highlands',
    nameDari: 'حوزه شرق و مناطق مرکزی (بامیان و دایکندی)',
    provinces: ['Nangarhar', 'Laghman', 'Kunar', 'Nuristan', 'Khost', 'Paktia', 'Bamyan', 'Daykundi'],
    coordinators: 25,
    learningPods: 72,
    activeCohorts: 39,
    priorityFocus: 'High-Altitude Greenhouse Crops (M8), Solar Honey Extraction, Community Podcasts',
    keyChallenge: 'Topographical isolation, radio frequency blackouts in mountain gorges',
  },
];

interface ReachExplorerSectionProps {
  onNavigate?: (path: string) => void;
}

/**
 * 34-Province Regional Reach Explorer (moved off the homepage slim-down).
 * Lives on Programs next to Hybrid delivery + Track 2 models.
 */
export default function ReachExplorerSection({ onNavigate }: ReachExplorerSectionProps) {
  const [selectedZone, setSelectedZone] = useState<RegionalZone>(REGIONAL_ZONES[0]);

  return (
    <section className="w-full py-16 bg-surface-container-low border-y border-muted-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
            Grassroots Reach Explorer
          </span>
          <h2 className="font-headline-lg text-primary">
            Autonomous Footprint Across All 34 Provinces
          </h2>
          <p className="font-body-md text-on-surface-variant text-[14px]">
            Explore how ANWN deploys decentralized coordination, safe learning pods, and Track 2 livelihood networks across Afghanistan&apos;s geographic corridors.
          </p>
        </div>

        {/* Regional Zone Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {REGIONAL_ZONES.map((zone) => (
            <button
              key={zone.id}
              type="button"
              onClick={() => setSelectedZone(zone)}
              aria-pressed={selectedZone.id === zone.id}
              className={`min-h-[44px] px-4 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedZone.id === zone.id
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-surface-crisp border border-muted-border text-primary hover:bg-surface-container'
              }`}
            >
              <span>{zone.name.trim()}</span>
            </button>
          ))}
        </div>

        {/* Selected Zone Card */}
        <motion.div
          key={selectedZone.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-surface-crisp rounded-3xl p-6 sm:p-8 shadow-sm border border-muted-border grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="material-symbols-outlined text-secondary text-2xl">location_on</span>
              <h3 className="font-headline-sm text-xl font-bold text-primary">
                {selectedZone.name}
              </h3>
            </div>
            <p className="text-xs text-secondary font-bold" dir="rtl">
              {selectedZone.nameDari}
            </p>
            <div className="pt-2">
              <span className="text-xs text-on-surface-variant uppercase font-semibold block mb-2">
                Covered Provinces:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedZone.provinces.map((p, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-surface-container text-primary font-medium text-xs border border-muted-border"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('donate')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-tertiary-container hover:underline cursor-pointer pt-1"
              >
                <span>Sponsor work in this zone</span>
                <span aria-hidden="true" className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            )}
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-surface-container border border-muted-border flex flex-col justify-between">
              <span className="text-xs text-on-surface-variant">Provincial Delegates</span>
              <span className="text-2xl font-bold text-primary my-1">{selectedZone.coordinators}</span>
              <span className="text-[11px] text-tertiary-container font-semibold">Active Delegates</span>
            </div>

            <div className="p-4 rounded-2xl bg-surface-container border border-muted-border flex flex-col justify-between">
              <span className="text-xs text-on-surface-variant">Safe Learning Pods</span>
              <span className="text-2xl font-bold text-secondary my-1">{selectedZone.learningPods}</span>
              <span className="text-[11px] text-on-surface-variant">Underground Pods</span>
            </div>

            <div className="p-4 rounded-2xl bg-surface-container border border-muted-border flex flex-col justify-between">
              <span className="text-xs text-on-surface-variant">Livelihood Cohorts</span>
              <span className="text-2xl font-bold text-primary my-1">{selectedZone.activeCohorts}</span>
              <span className="text-[11px] text-tertiary-container font-semibold">M1–M8 Running</span>
            </div>

            <div className="sm:col-span-3 p-4 rounded-2xl bg-secondary-fixed/20 border border-secondary/20 space-y-1.5 text-xs">
              <div className="flex items-center gap-1.5 text-primary font-bold">
                <span aria-hidden="true" className="material-symbols-outlined text-sm text-secondary">tune</span>
                <span>Priority Field Interventions:</span>
              </div>
              <p className="text-slate-text/80">{selectedZone.priorityFocus}</p>
              <div className="pt-1 flex items-center gap-1.5 text-on-surface-variant">
                <span aria-hidden="true" className="material-symbols-outlined text-sm text-on-surface-variant">security</span>
                <span className="font-semibold text-primary">Security Mitigations:</span>
                <span>{selectedZone.keyChallenge}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
