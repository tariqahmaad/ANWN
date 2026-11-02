'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import LightboxModal, { GalleryItem } from '@/components/modals/LightboxModal';
import BrandImage from '@/components/BrandImage';

interface GalleryViewProps {
  onNavigate: (path: string) => void;
}

const GALLERY_PHOTOS: GalleryItem[] = [
  {
    id: 'photo-1',
    title: 'Women Leaders Fellowship Cohort 2025',
    province: 'Kabul',
    category: 'Civic Governance',
    date: '2024–2025',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmgY21-TWu55OaNprum3vXmTpE5Qvhq-N9niws93tCqXTmvcfr2oKDiqSwD49D36aA93TwYiPawoSQkVU06ajbznIrtna4N9NjdhkRjIhlJt4Lr9yzL-zF80LUxIgY4Jso5PgNjpN4cqjIGJo_KMwrB9r7T_jMw5vjuB_2EPfV6XFzzjYtssPTaSszSkui73QaDiA4pQ_ptHybCcbl7CHaNe3KgyGbg5LYBQ54iBBtTVYpI_CHdoNt2DZ0CKy6ebFGRg',
    caption:
      'Emerging female leaders gathered for the hybrid provincial fellowship seminar on constitutional advocacy, public diplomacy, and community mobilization.',
    captionDari: 'گردهمایی رهبران زن جوان در برنامه رهبری و دادخواهی مدنی در کابل.',
  },
  {
    id: 'photo-2',
    title: 'Consultative Council Deliberation & Strategic Planning',
    province: 'Regional Hub',
    category: 'Leadership & Steering',
    date: '2024 Mandate',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD59iv-lgaWv19A3PVwk0YWkxYRumFne60AwEi-_Imh7iYKKb75qV4Bant23gh5mzVCFIgdb4QCF6M46dou3wbTcLrlMukwtupFS6jM89SwTktU1kjkuW4_ycH4jxMh7cZKs_m9Lm9dCGKP4k4od2rIoxyjWbr7cLi1uu5emWWXDUvOxoE95Y-HNAOVz4ojytlX8eYNswgPRSxXEk_iLGo4U6yb9cdoReRyIxIVFge5ON8PKZUeC57vAf6xN1sno2rgXw',
    caption:
      'Consultative Council deliberating on decentralized funding protection and emergency winter mutual aid protocols.',
    captionDari: 'جلسه شورای مشورتی در مورد برنامه‌های کمک‌های اضطراری زمستانی.',
  },
  {
    id: 'photo-3',
    title: 'Decentralized Coding & Digital Literacy Lab',
    province: 'Balkh',
    category: 'Digital Education',
    date: 'Autumn 2024',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDWPXBl_oJsei7rxiBzWTE_Ts0x1yYgSgcucgUZNeAW8Z4lwznZ-MFRY5uMHejg04LIS6y9N-EqMP140ZXIVwcuZ0j_2HuWvet24JAL7oeMffloG5IzS6Kl5gl2SG5WsFz3M0Wb5eh71UZrZ0PfCtKCJ2XN-U4-8vQGAd4RCI-jyrZoWAJkw0NpFxUQGlxSM4HC5VBbj45EfT0P7I8wRAVDZjhYCSA3eT4Qf20fvYYGJwaLVRYrjDMe',
    caption:
      'Young Afghan scholars mastering remote computing, Python programming, and encrypted communication on offline solar workstations.',
    captionDari: 'آموزش برنامه‌نویسی و سواد دیجیتال برای دختران با استفاده از انرژی خورشیدی در بلخ.',
  },
  {
    id: 'photo-4',
    title: 'Artisan Textile Guild & Saffron Processing Hub',
    province: 'Herat',
    category: 'Economic Sovereignty',
    date: 'Winter 2024',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADS5H9_dwlw7cCqF-HPgW00mcA7L6RYbyBUihXJ6H9LsJWdT5FvK59ITvo9ry5Xq1lea51Vy_GveRwT4LpWkdAo95FZgW8fD_rsXKzIXNAs3R0uRwgQqVb8dy7bvi5DCCkkt5GntBCU0f5h1oC4vA8UZesXPD3MkyJQu7sbTcIn7avIegFjrj_v2jOXErECiGGXhTNopGqLMOxJNqtgJ5ELLPN9Kz09yeeOX1Y2if5Whqh9bkh7H9r',
    caption:
      'Master craftswomen training next-generation apprentices in organic silk spinning, intricate needlecraft, and standardized saffron packaging.',
    captionDari: 'کارگاه تولید صنایع دستی و بسته‌بندی معیاری زعفران در ولایت هرات.',
  },
  {
    id: 'photo-5',
    title: 'Cross-Border Trade Linkages & Export Showcase',
    province: 'Regional Trade Hub',
    category: 'Economic Sovereignty',
    date: 'Quarter 3 2024',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDAwuGYSyuz8NZznL6pyAL-CW3HEMm7CT4MvkhEnZ79IuekOCQlT2kawbpmhWFl3ZpGE0aoKiyWhX2bg2xONy5mzUlDfY4BI3DRTSspwg5qgiTz9GQJMWLHkd4bwzAxZ5ZELcoHj1mJM5_dEV0R8jpnYrTO1ZPRN9f_p7N-6X6hi6vp-Dgb4JhvBY_CZT-KOXHVTS4quvq_kPjKNJ3NNHReZih42q7QuP6q6vKs0MjbvUvNnYQq2YS8',
    caption:
      'Presenting verified female artisan collectives products to fair-trade buyers and diaspora retail partners.',
    captionDari: 'نمایش محصولات دست‌دوز زنان افغان برای بازارهای صادراتی و دیاسپورا.',
  },
  {
    id: 'photo-6',
    title: 'Ground Research & Provincial Household Documentation',
    province: 'Nangarhar',
    category: 'Empirical Research',
    date: 'November 2024',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkyqyf27AbjoRr8mmE69lmopVysIdxBMcYOubA_G8tF_cL-IU3zvBZBog7TP4nybn0r0ENfUtr50DtR8v_2EXlpIBMo7imVUtoOCYz4lQKF9QlximDXiBeK-Hw6jjAuL7lYAmsmRI8xhI7EeoB0z3gdPu7S3ZnlJXGMOdlW1DP_s62d6cOn2tAtq2EOYyV5fHwdvB01nd3MsX_bDJxou3hdrc-Nh3GHyz-I57ZZ6IsFSxI1Ap7WRXT',
    caption:
      'Field researchers gathering anonymized survey data on socio-economic resilience and girls access to clandestine study pods.',
    captionDari: 'جمع‌آوری ارقام و مستندسازی پژوهشی وضعیت آموزش دختران در مناطق شرقی.',
  },
];

export default function GalleryView({ onNavigate }: GalleryViewProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Civic Governance', 'Leadership & Steering', 'Digital Education', 'Economic Sovereignty', 'Empirical Research'];

  const filteredPhotos =
    selectedCategory === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === selectedCategory);

  return (
    <div className="flex flex-col w-full bg-background min-h-screen pb-20">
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
            <span className="text-muted-border">/</span>
            <span className="text-primary font-bold">Field Documentation</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-headline-lg text-primary tracking-tight">
                Field Documentation & Visual Archives
              </h1>
              <p className="font-body-lg text-sm sm:text-base text-on-surface-variant max-w-2xl mt-1">
                Illustrative imagery — consented field photography will replace these placeholders. The
                collection illustrates Afghan women&apos;s perseverance, underground classrooms, cooperative
                craft guilds, and national solidarity councils.
              </p>
            </div>
            <span className="font-label-sm text-secondary font-semibold bg-surface-container px-3 py-1.5 rounded-full border border-muted-border text-xs flex items-center gap-1.5">
              <span className="material-symbols-outlined text-tertiary-container text-sm">verified_user</span>
              <span>Anonymized captions · no identifiable locations.</span>
            </span>
          </div>
        </div>
      </section>

      {/* Category Filter Bar */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-8 w-full">
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2.5 min-h-[44px] inline-flex items-center rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-surface-crisp border border-muted-border text-on-surface-variant hover:text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-8 w-full">
        {filteredPhotos.length === 0 && (
          <div role="status" className="bg-surface-crisp rounded-3xl border border-muted-border p-10 text-center space-y-3">
            <span aria-hidden="true" className="material-symbols-outlined text-4xl text-on-surface-variant/60">
              photo_library
            </span>
            <p className="font-headline-sm text-lg text-primary">No photographs in this collection yet</p>
            <p className="font-body-sm text-xs text-on-surface-variant max-w-sm mx-auto">
              Consented field photography replaces these placeholders at launch. Choose “All” to see the archive.
            </p>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPhotos.map((item) => (
            <motion.button
              type="button"
              whileHover={{ y: -6 }}
              key={item.id}
              onClick={() => setSelectedPhoto(item)}
              aria-label={item.title}
              className="group text-start cursor-pointer bg-surface-crisp rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-muted-border flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-surface-container">
                <BrandImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-surface font-label-sm text-xs flex items-center gap-1 text-white font-bold">
                    <span className="material-symbols-outlined text-sm">fullscreen</span>
                    <span>Click for High-Res View</span>
                  </span>
                </div>
                <div className="absolute top-3 start-3 bg-primary-container/90 text-surface text-[11px] font-semibold px-2.5 py-1 rounded-full backdrop-blur-md text-white">
                  {item.category}
                </div>
              </div>
              <div className="p-6 flex flex-col gap-2 flex-1 justify-between">
                <div>
                  <h2 className="font-headline-sm text-base sm:text-lg text-primary group-hover:text-secondary transition-colors font-bold leading-snug">
                    {item.title}
                  </h2>
                  <p className="font-body-sm text-xs text-on-surface-variant mt-1.5 line-clamp-2 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
                <div className="pt-4 border-t border-muted-border/60 flex items-center justify-between text-on-surface-variant font-label-sm text-[11px]">
                  <span className="font-semibold text-primary">{item.province}</span>
                  <span>{item.date}</span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal with Keyboard Navigation */}
      <LightboxModal
        item={selectedPhoto}
        items={filteredPhotos}
        onClose={() => setSelectedPhoto(null)}
        onNavigate={(nextItem) => setSelectedPhoto(nextItem)}
      />
    </div>
  );
}
