'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { NEWS_STORIES, NewsItem } from '@/lib/data';
import { useToast } from '@/components/Toast';

interface HomeViewProps {
  onNavigate: (path: string) => void;
  onSelectProgram: (programId: string) => void;
  onSelectNews: (news: NewsItem) => void;
  onOpenDocument: (docType: string) => void;
  onOpenPartner: () => void;
}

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
    priorityFocus: 'Saffron & Spice Packaging (M3), Traditional Embroidery (M1), Cross-Border Export',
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

const BENEFICIARY_QUOTES = [
  {
    quote: "When schools closed, my world went completely dark. ANWN's discreet offline digital kit gave me my dignity back. I completed my programming certification and now earn enough through remote scribing to feed my mother and four sisters.",
    author: 'Fatima',
    province: 'Herat',
    program: '4-Level Digital Literacy Ladder',
    year: '2024',
  },
  {
    quote: 'We organized 14 women in our village into an artisanal wool and natural dye guild. We do not ask for charity; we create heirloom tapestries that prove Afghan women are the cultural spine of this nation.',
    author: 'Zarifa',
    province: 'Balkh',
    program: 'Heritage Carpet & Textile Guild (M6)',
    year: '2024',
  },
  {
    quote: 'Our solar crop dryer allowed 20 farm households in our valley to preserve our apricot harvest without spoilage. For the first time in three years, our daughters have books and our elders have medicine.',
    author: 'Parisa',
    province: 'Bamyan',
    program: 'Rural Agricultural Micro-Enterprise (M8)',
    year: '2024',
  },
];

export default function HomeView({
  onNavigate,
  onSelectProgram,
  onSelectNews,
  onOpenDocument,
  onOpenPartner,
}: HomeViewProps) {
  const { showToast } = useToast();
  const [selectedZone, setSelectedZone] = useState<RegionalZone>(REGIONAL_ZONES[0]);
  const [quoteIndex, setQuoteIndex] = useState(0);

  const handleNextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % BENEFICIARY_QUOTES.length);
  };

  const handlePrevQuote = () => {
    setQuoteIndex((prev) => (prev - 1 + BENEFICIARY_QUOTES.length) % BENEFICIARY_QUOTES.length);
  };

  const currentQuote = BENEFICIARY_QUOTES[quoteIndex];

  const handleCopyQuote = () => {
    navigator.clipboard?.writeText(`"${currentQuote.quote}" — ${currentQuote.author}, Afghanistan National Women's Network`);
    showToast('Quote copied to clipboard!', 'success', 'format_quote');
  };

  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION WITH ASYMMETRIC BOTANICAL CURVE & EDITORIAL WEIGHT */}
      <section className="relative w-full overflow-hidden bg-surface-container-low pt-12 pb-20 lg:py-24">
        {/* Ambient plume & leaf botanical glow with motion */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 -left-20 w-96 h-96 rounded-full bg-secondary-fixed/50 blur-3xl pointer-events-none"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-tertiary-fixed-dim/20 blur-[100px] pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Hero Typography & Mission Narrative */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 flex flex-col items-start space-y-6"
            >
              {/* Bilingual Top Ribbon & Trust Badge */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-crisp shadow-sm text-primary font-label-sm text-label-sm border border-muted-border">
                  <span className="material-symbols-outlined text-teal-accent text-[17px]">eco</span>
                  <span>EST. 2016 • SOVEREIGN ADVOCACY</span>
                </span>
                <span className="text-secondary font-label-md text-[13px] tracking-wide font-semibold" dir="rtl">
                  افغانستان اومن نیشنل نیتورک
                </span>
              </div>

              {/* Master Headline with Classical Serif Contrast */}
              <div className="space-y-3">
                <h1 className="font-display-hero text-display-hero text-primary tracking-tight leading-[1.12]">
                  Empowering Women, <br className="hidden sm:inline" />
                  <span className="italic font-normal text-secondary">Building a Stronger</span> Afghanistan
                </h1>
                <p
                  className="font-body-md text-slate-text/85 text-[16px] leading-relaxed max-w-xl font-medium"
                  dir="rtl"
                >
                  همبستگی، توانمندی، پیشرفت — از طریق رهبری، آموزش پایدار و مشارکت دادخواهانه در تمام ۳۴ ولایت کشور.
                </p>
              </div>

              {/* Body Description with Editorial Rigor */}
              <p className="font-body-md text-on-surface-variant text-[15px] leading-relaxed max-w-lg">
                ANWN works indefatigably to advance constitutional rights, grassroots leadership, and
                economic agency across Afghanistan through community hubs, protective civil guilds, and
                provincial educational outreach.
              </p>

              {/* Primary & Secondary CTA Group */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  onClick={() => onNavigate('donate')}
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary-container text-white font-label-md text-sm font-bold px-7 py-3.5 rounded-full shadow-[0_4px_18px_rgba(60,21,123,0.28)] hover:shadow-[0_8px_25px_rgba(60,21,123,0.38)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer group"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px] text-mint group-hover:scale-110 transition-transform">
                    favorite
                  </span>
                  <span>Donate Now</span>
                </button>

                <button
                  onClick={() => onNavigate('about-us')}
                  className="inline-flex items-center gap-2 bg-surface-crisp hover:bg-surface-container text-primary font-label-md text-sm font-bold px-6 py-3.5 rounded-full shadow-sm hover:shadow-md border border-muted-border hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                  type="button"
                >
                  <span>Explore Our Mandate</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>

                <button
                  onClick={() => onOpenPartner()}
                  className="inline-flex items-center gap-2 bg-surface-crisp hover:bg-surface-container text-teal-accent font-label-md text-sm font-semibold px-5 py-3.5 rounded-full shadow-sm hover:shadow-md border border-muted-border hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">handshake</span>
                  <span>Partner With Us</span>
                </button>
              </div>

              {/* Grassroots Proof Indicators */}
              <div className="pt-6 grid grid-cols-2 gap-4 w-full max-w-md">
                <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-surface-crisp/80 backdrop-blur-sm shadow-sm border border-muted-border">
                  <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-[20px]">explore</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-primary font-bold">34 Provinces</span>
                    <span className="font-body-sm text-[12px] text-outline">Grassroots Presence</span>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-surface-crisp/80 backdrop-blur-sm shadow-sm border border-muted-border">
                  <div className="w-10 h-10 rounded-full bg-tertiary-fixed-dim/40 flex items-center justify-center text-tertiary-container shrink-0">
                    <span className="material-symbols-outlined text-[20px]">group_add</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-primary font-bold">15,000+</span>
                    <span className="font-body-sm text-[12px] text-outline">Women Supported</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Hero Visual Mosaic: Arching Feather Emblem & Leadership Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-6 relative"
            >
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                {/* Organic curved backdrop shape */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-primary-container/10 via-secondary-container/20 to-mint-soft/20 rounded-[2.5rem] rotate-1 blur-lg pointer-events-none" />

                {/* Image Frame with Editorial Curvature */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-surface-crisp aspect-[4/3] sm:aspect-[16/11]">
                  <img
                    alt="Afghan Women Leaders Fellowship Cohort"
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmgY21-TWu55OaNprum3vXmTpE5Qvhq-N9niws93tCqXTmvcfr2oKDiqSwD49D36aA93TwYiPawoSQkVU06ajbznIrtna4N9NjdhkRjIhlJt4Lr9yzL-zF80LUxIgY4Jso5PgNjpN4cqjIGJo_KMwrB9r7T_jMw5vjuB_2EPfV6XFzzjYtssPTaSszSkui73QaDiA4pQ_ptHybCcbl7CHaNe3KgyGbg5LYBQ54iBBtTVYpI_CHdoNt2DZ0CKy6ebFGRg"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/20 to-transparent" />

                  {/* Feather Overlay Emblem at Top-Right */}
                  <div className="absolute top-4 right-4 bg-surface-crisp/95 backdrop-blur-md rounded-2xl p-3 shadow-md flex items-center gap-2 border border-secondary-fixed/50">
                    <svg className="w-6 h-6 text-secondary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M21 3C11.5 3 4 10.5 4 20C4 20.6 4.4 21 5 21C5.6 21 6 20.6 6 20C6 12.8 11.8 7 19 7C19.6 7 20 6.6 20 6C20 5.4 19.6 5 19 5C19.7 5 20.3 4.4 20.3 3.7C20.3 3.3 20.7 3 21 3Z" />
                    </svg>
                    <div className="text-left">
                      <p className="font-label-sm text-[10px] text-outline uppercase tracking-wider">
                        Coalition Network
                      </p>
                      <p className="font-label-sm text-[11px] text-primary font-bold">
                        Solidarity • Dignity
                      </p>
                    </div>
                  </div>

                  {/* Bottom Overlay Credential */}
                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-on-primary">
                    <div>
                      <span className="inline-block px-2.5 py-1 rounded bg-teal-accent/95 text-surface-crisp font-label-sm text-[11px] font-bold tracking-wide uppercase mb-1">
                        Civic Cohort 2025
                      </span>
                      <h3 className="font-headline-sm text-[18px] text-on-primary drop-shadow font-bold">
                        Women Leaders Fellowship Network
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-surface-crisp/25 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/30">
                      <span className="material-symbols-outlined text-surface text-[20px]">
                        verified_user
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating Micro Metric Badge with motion */}
                <motion.div
                  whileHover={{ y: -4 }}
                  className="absolute -bottom-6 -left-4 sm:left-6 bg-surface-crisp p-4 rounded-2xl shadow-xl flex items-center gap-4 z-20 max-w-xs border border-muted-border"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-container text-mint-soft flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[26px]">school</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-stat-counter text-headline-sm text-primary font-bold">320+</span>
                    <span className="font-body-sm text-[12px] text-on-surface-variant font-medium">
                      Safe Literacy & Civic Clinics
                    </span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FILIGREE MOTIF EDITORIAL DIVIDER */}
      <div className="w-full flex items-center justify-center py-8 bg-background">
        <div className="flex items-center gap-4 max-w-xl w-full px-6">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-secondary/30" />
          <div className="flex items-center gap-2 text-secondary">
            <span className="material-symbols-outlined text-[18px]">psychiatry</span>
            <span className="font-label-sm text-[11px] tracking-widest uppercase text-slate-text/70 font-semibold">
              Solidarity • Empowerment • Prosperity
            </span>
            <span className="material-symbols-outlined text-[18px]">psychiatry</span>
          </div>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-secondary/30" />
        </div>
      </div>

      {/* IMPACT STATISTICS RIBBON (FULL-BLEED DEEP PURPLE BAND) */}
      <section className="w-full bg-primary-container text-on-primary py-12 lg:py-16 shadow-inner relative overflow-hidden">
        {/* Faint background decorative elements */}
        <div className="absolute inset-0 opacity-5 pointer-events-none flex justify-around items-center">
          <span className="material-symbols-outlined text-[200px]">spa</span>
          <span className="material-symbols-outlined text-[260px]">clock_loader_40</span>
          <span className="material-symbols-outlined text-[220px]">spa</span>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6 text-center">
            {/* Stat 1 */}
            <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col items-center space-y-2 p-3">
              <div className="w-10 h-10 rounded-full bg-primary/60 flex items-center justify-center text-mint-soft mb-1">
                <span className="material-symbols-outlined text-[22px]">diversity_1</span>
              </div>
              <div className="font-stat-counter text-stat-counter text-surface-crisp font-bold tracking-tight">
                15,000+
              </div>
              <div className="font-label-sm text-label-sm text-mint-soft tracking-wider uppercase font-semibold">
                Women Empowered
              </div>
              <div className="font-body-sm text-[12px] text-surface-container-high/70" dir="rtl">
                توانمندسازی زنان
              </div>
            </motion.div>

            {/* Stat 2 */}
            <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col items-center space-y-2 p-3">
              <div className="w-10 h-10 rounded-full bg-primary/60 flex items-center justify-center text-mint-soft mb-1">
                <span className="material-symbols-outlined text-[22px]">menu_book</span>
              </div>
              <div className="font-stat-counter text-stat-counter text-surface-crisp font-bold tracking-tight">
                320+
              </div>
              <div className="font-label-sm text-label-sm text-mint-soft tracking-wider uppercase font-semibold">
                Training Cohorts
              </div>
              <div className="font-body-sm text-[12px] text-surface-container-high/70" dir="rtl">
                برنامه‌های ارتقای ظرفیت
              </div>
            </motion.div>

            {/* Stat 3 */}
            <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col items-center space-y-2 p-3">
              <div className="w-10 h-10 rounded-full bg-primary/60 flex items-center justify-center text-mint-soft mb-1">
                <span className="material-symbols-outlined text-[22px]">location_city</span>
              </div>
              <div className="font-stat-counter text-stat-counter text-surface-crisp font-bold tracking-tight">
                85+
              </div>
              <div className="font-label-sm text-label-sm text-mint-soft tracking-wider uppercase font-semibold">
                Communities Reached
              </div>
              <div className="font-body-sm text-[12px] text-surface-container-high/70" dir="rtl">
                جامعه محلی و مدنی
              </div>
            </motion.div>

            {/* Stat 4 */}
            <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col items-center space-y-2 p-3">
              <div className="w-10 h-10 rounded-full bg-primary/60 flex items-center justify-center text-mint-soft mb-1">
                <span className="material-symbols-outlined text-[22px]">verified</span>
              </div>
              <div className="font-stat-counter text-stat-counter text-surface-crisp font-bold tracking-tight">
                45+
              </div>
              <div className="font-label-sm text-label-sm text-mint-soft tracking-wider uppercase font-semibold">
                Projects Completed
              </div>
              <div className="font-body-sm text-[12px] text-surface-container-high/70" dir="rtl">
                پروژه‌های تطبیق شده
              </div>
            </motion.div>

            {/* Stat 5 */}
            <motion.div whileHover={{ scale: 1.05 }} className="col-span-2 md:col-span-1 flex flex-col items-center space-y-2 p-3">
              <div className="w-10 h-10 rounded-full bg-primary/60 flex items-center justify-center text-mint-soft mb-1">
                <span className="material-symbols-outlined text-[22px]">partner_exchange</span>
              </div>
              <div className="font-stat-counter text-stat-counter text-surface-crisp font-bold tracking-tight">
                120+
              </div>
              <div className="font-label-sm text-label-sm text-mint-soft tracking-wider uppercase font-semibold">
                Civic Partners
              </div>
              <div className="font-body-sm text-[12px] text-surface-container-high/70" dir="rtl">
                همکاران و نهادهای حامی
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STRATEGIC FOUNDATIONS: MISSION, VISION, & CORE VALUES */}
      <section className="w-full py-20 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
              Our Core Identity
            </span>
            <h2 className="font-headline-lg text-headline-lg text-primary">
              Rooted in Resilience, Committed to Dignity
            </h2>
            <p className="font-body-md text-on-surface-variant text-[15px] leading-relaxed">
              We stand as a sovereign bridge connecting grassroots female leaders, grassroots educators, and
              international advocacy forums to preserve civil space across Afghanistan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Mission */}
            <motion.div
              whileHover={{ y: -6 }}
              className="bg-surface-crisp rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all border border-muted-border flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-secondary-fixed flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-2xl">flag</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary font-bold">Our Mission</h3>
                <p className="font-body-sm text-secondary font-semibold text-xs" dir="rtl">
                  رسالت ما: دادخواهی، آموزش و همبستگی پایدار
                </p>
                <p className="font-body-md text-on-surface-variant text-[14px] leading-relaxed">
                  To protect and amplify the agency of Afghan women through decentralized community learning,
                  advocacy coalitions, and micro-livelihood ecosystems that survive institutional disruptions.
                </p>
              </div>
              <div className="pt-6 border-t border-muted-border/60 mt-6 flex items-center text-xs text-outline font-semibold">
                <span>Core Pillar 01 • Human Security</span>
              </div>
            </motion.div>

            {/* Vision */}
            <motion.div
              whileHover={{ y: -6 }}
              className="bg-surface-crisp rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all border border-muted-border flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-primary-container text-mint-soft flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl">visibility</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary font-bold">Our Vision</h3>
                <p className="font-body-sm text-secondary font-semibold text-xs" dir="rtl">
                  دیدگاه ما: افغانستانی با برابری حقوق و استقلال زنان
                </p>
                <p className="font-body-md text-on-surface-variant text-[14px] leading-relaxed">
                  An Afghanistan where every woman and girl exercises unimpeded educational freedom,
                  economic independence, and equal voice in shaping national society and constitutional law.
                </p>
              </div>
              <div className="pt-6 border-t border-muted-border/60 mt-6 flex items-center text-xs text-outline font-semibold">
                <span>Core Pillar 02 • Generational Equity</span>
              </div>
            </motion.div>

            {/* Values */}
            <motion.div
              whileHover={{ y: -6 }}
              className="bg-surface-crisp rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all border border-muted-border flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-tertiary-fixed-dim/40 text-tertiary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl">verified</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary font-bold">Core Values</h3>
                <p className="font-body-sm text-secondary font-semibold text-xs" dir="rtl">
                  ارزش‌های بنیادین: شفافیت، استقلال، مصونیت و همدلی
                </p>
                <p className="font-body-md text-on-surface-variant text-[14px] leading-relaxed">
                  Unyielding integrity, localized autonomy, protective confidentiality for beneficiaries, and
                  uncompromising solidarity with women resisting erasure across every province.
                </p>
              </div>
              <div className="pt-6 border-t border-muted-border/60 mt-6 flex items-center text-xs text-outline font-semibold">
                <span>Core Pillar 03 • Sovereign Independence</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* NEW INTERACTIVE FEATURE: 34-PROVINCE REGIONAL REACH EXPLORER */}
      <section className="w-full py-16 bg-surface-container-low border-y border-muted-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
              Grassroots Reach Explorer
            </span>
            <h2 className="font-headline-lg text-2xl sm:text-3xl text-primary font-bold">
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
                className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedZone.id === zone.id
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-surface-crisp border border-muted-border text-primary hover:bg-surface-container'
                }`}
              >
                <span>{zone.name.split('&')[0]}</span>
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
                <span className="material-symbols-outlined text-secondary text-2xl">location_on</span>
                <h3 className="font-headline-sm text-xl font-bold text-primary">
                  {selectedZone.name}
                </h3>
              </div>
              <p className="text-xs text-secondary font-bold" dir="rtl">
                {selectedZone.nameDari}
              </p>
              <div className="pt-2">
                <span className="text-xs text-outline uppercase font-semibold block mb-2">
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
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-surface-container border border-muted-border flex flex-col justify-between">
                <span className="text-xs text-outline">Provincial Delegates</span>
                <span className="text-2xl font-bold text-primary my-1">{selectedZone.coordinators}</span>
                <span className="text-[11px] text-teal-accent font-semibold">Active Delegates</span>
              </div>

              <div className="p-4 rounded-2xl bg-surface-container border border-muted-border flex flex-col justify-between">
                <span className="text-xs text-outline">Safe Learning Pods</span>
                <span className="text-2xl font-bold text-secondary my-1">{selectedZone.learningPods}</span>
                <span className="text-[11px] text-outline">Underground Pods</span>
              </div>

              <div className="p-4 rounded-2xl bg-surface-container border border-muted-border flex flex-col justify-between">
                <span className="text-xs text-outline">Livelihood Cohorts</span>
                <span className="text-2xl font-bold text-primary my-1">{selectedZone.activeCohorts}</span>
                <span className="text-[11px] text-teal-accent font-semibold">M1–M8 Running</span>
              </div>

              <div className="sm:col-span-3 p-4 rounded-2xl bg-secondary-fixed/20 border border-secondary/20 space-y-1.5 text-xs">
                <div className="flex items-center gap-1.5 text-primary font-bold">
                  <span className="material-symbols-outlined text-sm text-secondary">tune</span>
                  <span>Priority Field Interventions:</span>
                </div>
                <p className="text-slate-text/80">{selectedZone.priorityFocus}</p>
                <div className="pt-1 flex items-center gap-1.5 text-outline">
                  <span className="material-symbols-outlined text-sm text-outline">security</span>
                  <span className="font-semibold text-primary">Security Mitigations:</span>
                  <span>{selectedZone.keyChallenge}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CORE PROGRAM DIRECTORY PREVIEW */}
      <section className="w-full py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-3">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
                Impact Pathways
              </span>
              <h2 className="font-headline-lg text-headline-lg text-primary">
                Civic Initiatives & Community Models
              </h2>
            </div>
            <button
              onClick={() => onNavigate('programs')}
              className="inline-flex items-center gap-2 text-primary hover:text-secondary font-label-md text-label-md font-bold self-start md:self-auto transition-colors cursor-pointer"
              type="button"
            >
              <span>Explore All Programs & Models</span>
              <span className="material-symbols-outlined text-[18px]">east</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <motion.div
              whileHover={{ y: -6 }}
              className="bg-surface-crisp rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-muted-border flex flex-col group"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  alt="Civic Leadership"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQNrKlORb1qpje4NGAEZwI83DVRTLewcZmPrjog66znXQOSPEZdsI1Zytk2fPZq00UVHuA8ko5wHEUih3_7Evqy8WFGfiSmmm-tJllEj2DKByMQMCwDR0NCA4BMg0xouBEwCv3l7akozOZwx4yLIPomN3YeKGFijL33QaEVqenXrdVB36Ef8dsbGLzCgAOmDxm6N97kLrbI5Rc6EZcVnHMbdBPqwlhY2CwU1PUHK93nP4PthMYSZ9q"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                <div className="absolute bottom-4 left-4 bg-surface-crisp/95 px-3 py-1 rounded-full text-primary font-label-sm text-[11px] font-bold">
                  Civic Governance
                </div>
              </div>
              <div className="p-7 flex flex-col flex-1 justify-between space-y-5">
                <div className="space-y-2">
                  <h3 className="font-headline-sm text-headline-sm text-primary group-hover:text-secondary transition-colors font-bold">
                    Women in Leadership Fellowship
                  </h3>
                  <p className="font-body-sm text-[12px] text-secondary font-semibold" dir="rtl">
                    د ښځو د رهبرۍ او پرېکړه کونې ملي بهیر
                  </p>
                  <p className="font-body-sm text-on-surface-variant leading-relaxed text-[13px] pt-1">
                    Equipping emerging Afghan women leaders with public advocacy, executive diplomacy, and
                    human rights monitoring frameworks across provincial nodes.
                  </p>
                </div>
                <div className="pt-4 flex items-center justify-between border-t border-muted-border/60">
                  <span className="font-label-sm text-[12px] text-teal-accent font-semibold">
                    1,200+ Fellows Graduated
                  </span>
                  <button
                    onClick={() => onSelectProgram('women-in-leadership')}
                    className="text-primary hover:text-secondary font-label-sm text-label-sm font-bold flex items-center gap-1 cursor-pointer"
                    type="button"
                  >
                    <span>Details</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_right_alt</span>
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              whileHover={{ y: -6 }}
              className="bg-surface-crisp rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-muted-border flex flex-col group"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  alt="4-Level Digital Literacy Ladder"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCqR46-T_m3q09bN79l-g11X-KzV7K513tI-Y7_j9_6M99B1e5H7y9_7M9l9QvC7Z9A0g9L_Y8oK8B9Z1A_Z7Q_1234567890ABCDEF"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://lh3.googleusercontent.com/aida-public/AB6AXuBQNrKlORb1qpje4NGAEZwI83DVRTLewcZmPrjog66znXQOSPEZdsI1Zytk2fPZq00UVHuA8ko5wHEUih3_7Evqy8WFGfiSmmm-tJllEj2DKByMQMCwDR0NCA4BMg0xouBEwCv3l7akozOZwx4yLIPomN3YeKGFijL33QaEVqenXrdVB36Ef8dsbGLzCgAOmDxm6N97kLrbI5Rc6EZcVnHMbdBPqwlhY2CwU1PUHK93nP4PthMYSZ9q';
                  }}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                <div className="absolute bottom-4 left-4 bg-surface-crisp/95 px-3 py-1 rounded-full text-primary font-label-sm text-[11px] font-bold">
                  Digital Access
                </div>
              </div>
              <div className="p-7 flex flex-col flex-1 justify-between space-y-5">
                <div className="space-y-2">
                  <h3 className="font-headline-sm text-headline-sm text-primary group-hover:text-secondary transition-colors font-bold">
                    4-Level Digital Literacy Ladder
                  </h3>
                  <p className="font-body-sm text-[12px] text-secondary font-semibold" dir="rtl">
                    آموزش دیجیتال و مهارت‌های کاری آنلاین
                  </p>
                  <p className="font-body-sm text-on-surface-variant leading-relaxed text-[13px] pt-1">
                    Structured progression from basic digital hygiene to encrypted cloud work, remote
                    scribing, and diaspora micro-BPO customer operations.
                  </p>
                </div>
                <div className="pt-4 flex items-center justify-between border-t border-muted-border/60">
                  <span className="font-label-sm text-[12px] text-teal-accent font-semibold">
                    3,400+ Active Students
                  </span>
                  <button
                    onClick={() => onSelectProgram('digital-literacy')}
                    className="text-primary hover:text-secondary font-label-sm text-label-sm font-bold flex items-center gap-1 cursor-pointer"
                    type="button"
                  >
                    <span>Details</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_right_alt</span>
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              whileHover={{ y: -6 }}
              className="bg-surface-crisp rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-muted-border flex flex-col group"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  alt="Track 2 Livelihood Models"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmgY21-TWu55OaNprum3vXmTpE5Qvhq-N9niws93tCqXTmvcfr2oKDiqSwD49D36aA93TwYiPawoSQkVU06ajbznIrtna4N9NjdhkRjIhlJt4Lr9yzL-zF80LUxIgY4Jso5PgNjpN4cqjIGJo_KMwrB9r7T_jMw5vjuB_2EPfV6XFzzjYtssPTaSszSkui73QaDiA4pQ_ptHybCcbl7CHaNe3KgyGbg5LYBQ54iBBtTVYpI_CHdoNt2DZ0CKy6ebFGRg"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                <div className="absolute bottom-4 left-4 bg-surface-crisp/95 px-3 py-1 rounded-full text-primary font-label-sm text-[11px] font-bold">
                  Economic Agency
                </div>
              </div>
              <div className="p-7 flex flex-col flex-1 justify-between space-y-5">
                <div className="space-y-2">
                  <h3 className="font-headline-sm text-headline-sm text-primary group-hover:text-secondary transition-colors font-bold">
                    Livelihoods & Market Guilds (M1–M8)
                  </h3>
                  <p className="font-body-sm text-[12px] text-secondary font-semibold" dir="rtl">
                    بازاریابي، کارآفریني او اقتصادي ځواکمنتیا
                  </p>
                  <p className="font-body-sm text-on-surface-variant leading-relaxed text-[13px] pt-1">
                    Fostering independent female micro-enterprises, secure financial channels, cross-border
                    artisan e-commerce, and cooperative food sovereignty clusters.
                  </p>
                </div>
                <div className="pt-4 flex items-center justify-between border-t border-muted-border/60">
                  <span className="font-label-sm text-[12px] text-teal-accent font-semibold">
                    8 Operational Models
                  </span>
                  <button
                    onClick={() => onSelectProgram('economic-empowerment')}
                    className="text-primary hover:text-secondary font-label-sm text-label-sm font-bold flex items-center gap-1 cursor-pointer"
                    type="button"
                  >
                    <span>Details</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_right_alt</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* NEW INTERACTIVE BENEFICIARY QUOTE SPOTLIGHT CAROUSEL */}
      <section className="w-full py-16 bg-surface-container-low border-b border-muted-border">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-surface-crisp rounded-3xl p-8 sm:p-12 shadow-sm border border-muted-border relative">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs uppercase tracking-widest text-secondary font-bold flex items-center gap-1.5">
                <span className="material-symbols-outlined text-lg">format_quote</span>
                <span>Voices of Autonomous Resilience</span>
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevQuote}
                  className="w-8 h-8 rounded-full border border-muted-border bg-surface hover:bg-surface-container flex items-center justify-center text-primary transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">arrow_back</span>
                </button>
                <span className="text-xs font-mono font-semibold text-outline">
                  {quoteIndex + 1} / {BENEFICIARY_QUOTES.length}
                </span>
                <button
                  type="button"
                  onClick={handleNextQuote}
                  className="w-8 h-8 rounded-full border border-muted-border bg-surface hover:bg-surface-container flex items-center justify-center text-primary transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>

            <motion.div
              key={quoteIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <p className="font-serif italic text-lg sm:text-2xl text-primary font-medium leading-relaxed">
                &ldquo;{currentQuote.quote}&rdquo;
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-4 border-t border-muted-border gap-4">
                <div>
                  <h4 className="font-headline-sm text-base font-bold text-primary">
                    {currentQuote.author}
                  </h4>
                  <p className="text-xs text-outline">
                    {currentQuote.province} Province • {currentQuote.program} ({currentQuote.year})
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyQuote}
                    className="px-3.5 py-1.5 rounded-full border border-muted-border text-xs font-semibold text-primary hover:bg-surface-container transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">content_copy</span>
                    <span>Copy Quote</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('stories')}
                    className="px-4 py-1.5 rounded-full bg-primary hover:bg-secondary text-white text-xs font-bold transition-colors inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Read Full Stories</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* RECENT DISPATCHES & FIELD NEWS */}
      <section className="w-full py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div className="space-y-3">
              <span className="font-label-sm text-label-sm tracking-widest text-secondary uppercase font-semibold">
                Verified Dispatches
              </span>
              <h2 className="font-headline-lg text-headline-lg text-primary">
                Latest News & Human Rights Briefs
              </h2>
            </div>
            <button
              onClick={() => onNavigate('news-events')}
              className="inline-flex items-center gap-2 text-primary hover:text-secondary font-label-md text-label-md font-bold self-start md:self-auto transition-colors cursor-pointer"
              type="button"
            >
              <span>Read All Updates</span>
              <span className="material-symbols-outlined text-[18px]">east</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {NEWS_STORIES.map((story) => (
              <motion.article
                whileHover={{ y: -5 }}
                key={story.id}
                className="bg-surface-crisp rounded-3xl p-7 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between border border-muted-border"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-surface-container text-primary font-label-sm text-[11px] font-bold">
                      {story.category}
                    </span>
                    <time className="font-body-sm text-[12px] text-outline">{story.date}</time>
                  </div>
                  <h3
                    onClick={() => onSelectNews(story)}
                    className="font-headline-sm text-headline-sm text-primary hover:text-secondary transition-colors cursor-pointer font-bold leading-snug"
                  >
                    {story.title}
                  </h3>
                  <p className="font-body-sm text-on-surface-variant text-[13px] leading-relaxed">
                    {story.summary}
                  </p>
                </div>
                <div className="pt-6">
                  <button
                    onClick={() => onSelectNews(story)}
                    className="text-secondary hover:text-primary font-label-sm text-label-sm font-semibold flex items-center gap-1.5 cursor-pointer"
                    type="button"
                  >
                    <span>Read Statement</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* SOLIDARITY CALL-TO-ACTION BANNER (RICH DEEP PURPLE WITH PLUME MOTIF) */}
      <section className="w-full pb-20 pt-6 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="relative bg-gradient-to-r from-primary via-primary-container to-secondary rounded-3xl overflow-hidden p-10 lg:p-16 text-on-primary shadow-2xl">
            {/* Feather Plume & Leaf Decorative SVG Background */}
            <div className="absolute right-0 bottom-0 opacity-15 pointer-events-none translate-x-12 translate-y-12">
              <svg fill="currentColor" height="420" viewBox="0 0 200 200" width="420">
                <path d="M190 10C100 10 30 80 30 170C30 176 34 180 40 180C46 180 50 176 50 170C50 105 105 50 170 50C176 50 180 46 180 40C180 34 176 30 170 30C177 30 183 24 183 17C183 13 187 10 190 10Z" />
              </svg>
            </div>

            <div className="relative z-10 max-w-2xl space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-crisp/20 backdrop-blur-md text-mint-soft font-label-sm text-label-sm font-bold tracking-wider uppercase border border-white/20">
                <span className="material-symbols-outlined text-[16px]">all_inclusive</span>
                <span>Join the Global Alliance</span>
              </span>
              <h2 className="font-headline-lg text-headline-lg text-surface-crisp leading-tight">
                Together, We Rise.
                <br />
                Together, We Safeguard the Future.
              </h2>
              <p className="font-label-md text-surface-variant font-medium text-[16px]" dir="rtl">
                یوځای، موږ بریا ته رسیږو. په ګډه، موږ د سبا روښانه راتلونکی جوړوو.
              </p>
              <p className="font-body-md text-surface-variant/90 text-[15px] leading-relaxed">
                Stand in active solidarity with Afghan female educators, students, and human rights
                defenders. Your contribution provides protected bandwidth, educational stipends, and
                emergency mutual assistance.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={() => onNavigate('donate')}
                  className="bg-teal-accent hover:bg-mint-soft hover:text-tertiary text-on-primary font-label-md text-label-md px-8 py-4 rounded-full shadow-lg transition-all duration-300 font-bold flex items-center gap-2 cursor-pointer hover:scale-105 active:scale-95"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[20px]">volunteer_activism</span>
                  <span>Make a Contribution</span>
                </button>
                <button
                  onClick={() => onOpenPartner()}
                  className="bg-surface-crisp/15 hover:bg-surface-crisp/25 text-surface font-label-md text-label-md px-7 py-4 rounded-full backdrop-blur-md transition-all duration-200 font-semibold flex items-center gap-2 cursor-pointer border border-white/20"
                  type="button"
                >
                  <span>Volunteer & Partner</span>
                  <span className="material-symbols-outlined text-[18px]">handshake</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
