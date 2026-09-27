'use client';

import React, { useState } from 'react';

interface GalleryViewProps {
  onNavigate: (path: string) => void;
}

interface PhotoItem {
  id: string;
  title: string;
  location: string;
  category: string;
  date: string;
  url: string;
  caption: string;
}

export default function GalleryView({ onNavigate }: GalleryViewProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);

  const photos: PhotoItem[] = [
    {
      id: 'photo-1',
      title: 'Women Leaders Fellowship Cohort 2025',
      location: 'Kabul Regional Center',
      category: 'Civic Governance',
      date: '2024–2025',
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmgY21-TWu55OaNprum3vXmTpE5Qvhq-N9niws93tCqXTmvcfr2oKDiqSwD49D36aA93TwYiPawoSQkVU06ajbznIrtna4N9NjdhkRjIhlJt4Lr9yzL-zF80LUxIgY4Jso5PgNjpN4cqjIGJo_KMwrB9r7T_jMw5vjuB_2EPfV6XFzzjYtssPTaSszSkui73QaDiA4pQ_ptHybCcbl7CHaNe3KgyGbg5LYBQ54iBBtTVYpI_CHdoNt2DZ0CKy6ebFGRg',
      caption:
        'Emerging female leaders gathered for the hybrid provincial fellowship seminar on constitutional advocacy and community mobilization.',
    },
    {
      id: 'photo-2',
      title: 'Executive Council Deliberation & Strategic Planning',
      location: 'Hybrid Provincial Hub Session',
      category: 'Leadership & Steering',
      date: '2024 Mandate',
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD59iv-lgaWv19A3PVwk0YWkxYRumFne60AwEi-_Imh7iYKKb75qV4Bant23gh5mzVCFIgdb4QCF6M46dou3wbTcLrlMukwtupFS6jM89SwTktU1kjkuW4_ycH4jxMh7cZKs_m9Lm9dCGKP4k4od2rIoxyjWbr7cLi1uu5emWWXDUvOxoE95Y-HNAOVz4ojytlX8eYNswgPRSxXEk_iLGo4U6yb9cdoReRyIxIVFge5ON8PKZUeC57vAf6xN1sno2rgXw',
      caption:
        'Consultative Council deliberating on decentralized funding protection and emergency winter mutual aid protocols.',
    },
    {
      id: 'photo-3',
      title: 'Decentralized Coding & Digital Literacy Lab',
      location: 'Balkh Clandestine Learning Pod',
      category: 'Digital Education',
      date: 'Autumn 2024',
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDWPXBl_oJsei7rxiBzWTE_Ts0x1yYgSgcucgUZNeAW8Z4lwznZ-MFRY5uMHejg04LIS6y9N-EqMP140ZXIVwcuZ0j_2HuWvet24JAL7oeMffloG5IzS6Kl5gl2SG5WsFz3M0Wb5eh71UZrZ0PfCtKCJ2XN-U4-8vQGAd4RCI-jyrZoWAJkw0NpFxUQGlxSM4HC5VBbj45EfT0P7I8wRAVDZjhYCSA3eT4Qf20fvYYGJwaLVRYrjDMe',
      caption:
        'Young Afghan scholars mastering remote computing, Python programming, and encrypted communication on offline solar workstations.',
    },
    {
      id: 'photo-4',
      title: 'Artisan Textile Guild & Saffron Processing Hub',
      location: 'Herat Provincial Cooperative',
      category: 'Economic Sovereignty',
      date: 'Winter 2024',
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADS5H9_dwlw7cCqF-HPgW00mcA7L6RYbyBUihXJ6H9LsJWdT5FvK59ITvo9ry5Xq1lea51Vy_GveRwT4LpWkdAo95FZgW8fD_rsXKzIXNAs3R0uRwgQqVb8dy7bvi5DCCkkt5GntBCU0f5h1oC4vA8UZesXPD3MkyJQu7sbTcIn7avIegFjrj_v2jOXErECiGGXhTNopGqLMOxJNqtgJ5ELLPN9Kz09yeeOX1Y2if5Whqh9bkh7H9r',
      caption:
        'Master craftswomen training next-generation apprentices in organic silk spinning, intricate needlecraft, and standardized saffron packaging.',
    },
    {
      id: 'photo-5',
      title: 'Cross-Border Trade Linkages & Export Showcase',
      location: 'Regional Trade Hub',
      category: 'Market Guilds',
      date: 'Quarter 3 2024',
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDAwuGYSyuz8NZznL6pyAL-CW3HEMm7CT4MvkhEnZ79IuekOCQlT2kawbpmhWFl3ZpGE0aoKiyWhX2bg2xONy5mzUlDfY4BI3DRTSspwg5qgiTz9GQJMWLHkd4bwzAxZ5ZELcoHj1mJM5_dEV0R8jpnYrTO1ZPRN9f_p7N-6X6hi6vp-Dgb4JhvBY_CZT-KOXHVTS4quvq_kPjKNJ3NNHReZih42q7QuP6q6vKs0MjbvUvNnYQq2YS8',
      caption:
        'Presenting verified female artisan collectives products to fair-trade buyers and diaspora retail partners.',
    },
    {
      id: 'photo-6',
      title: 'Ground Research & Provincial Household Documentation',
      location: 'Nangarhar & Central Highlands',
      category: 'Empirical Research',
      date: 'November 2024',
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkyqyf27AbjoRr8mmE69lmopVysIdxBMcYOubA_G8tF_cL-IU3zvBZBog7TP4nybn0r0ENfUtr50DtR8v_2EXlpIBMo7imVUtoOCYz4lQKF9QlximDXiBeK-Hw6jjAuL7lYAmsmRI8xhI7EeoB0z3gdPu7S3ZnlJXGMOdlW1DP_s62d6cOn2tAtq2EOYyV5fHwdvB01nd3MsX_bDJxou3hdrc-Nh3GHyz-I57ZZ6IsFSxI1Ap7WRXT',
      caption:
        'Field researchers gathering anonymized survey data on socio-economic resilience and girls access to clandestine study pods.',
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
            <span className="text-primary font-bold">Field Documentation</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
                Field Documentation & Visual Archives
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mt-1">
                Authentic photographic testimony capturing Afghan women&apos;s perseverance, underground
                classrooms, cooperative craft guilds, and national solidarity councils.
              </p>
            </div>
            <span className="font-label-sm text-secondary font-semibold">
              Verified & Anonymously Protected
            </span>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-14 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {photos.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedPhoto(item)}
              className="group cursor-pointer bg-surface-crisp rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-muted-border flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-surface-container">
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-surface font-label-sm text-xs flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">fullscreen</span>
                    <span>Click to expand</span>
                  </span>
                </div>
                <div className="absolute top-3 left-3 bg-primary-container/90 text-surface text-[11px] font-semibold px-2.5 py-1 rounded-full backdrop-blur-md">
                  {item.category}
                </div>
              </div>
              <div className="p-5 flex flex-col gap-1.5 flex-1 justify-between">
                <div>
                  <h3 className="font-headline-sm text-[17px] text-primary group-hover:text-secondary transition-colors font-bold">
                    {item.title}
                  </h3>
                  <p className="font-body-sm text-[12px] text-on-surface-variant mt-1 line-clamp-2">
                    {item.caption}
                  </p>
                </div>
                <div className="pt-3 border-t border-muted-border/60 flex items-center justify-between text-outline font-label-sm text-[11px]">
                  <span>{item.location}</span>
                  <span>{item.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="max-w-4xl w-full bg-surface-crisp rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-black">
              <img
                src={selectedPhoto.url}
                alt={selectedPhoto.title}
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>
            <div className="p-6 bg-surface-crisp flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label-sm text-xs font-bold text-secondary uppercase tracking-wider">
                  {selectedPhoto.category} • {selectedPhoto.location}
                </span>
                <span className="font-label-sm text-xs text-outline">{selectedPhoto.date}</span>
              </div>
              <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
                {selectedPhoto.title}
              </h2>
              <p className="font-body-md text-on-surface-variant text-[14px] leading-relaxed">
                {selectedPhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
