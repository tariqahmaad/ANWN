export interface Leader {
  id: string;
  name: string;
  title: string;
  role: string;
  wing: string;
  location: string;
  image: string;
  bio: string;
  email: string;
  credentials: string[];
}

export interface Program {
  id: string;
  title: string;
  titleDari: string;
  category: 'leadership' | 'economic' | 'education' | 'policy' | 'livelihood';
  categoryLabel: string;
  badge: string;
  stats: string;
  statsIcon: string;
  description: string;
  location: string;
  image: string;
  modelCode?: string; // M1 to M8 for Track 2
  connectivityNeed?: 'High' | 'Medium' | 'Low' | 'Very Low (Offline)';
  safetyProfile?: 'Safest (Offline)' | 'Medium' | 'High Risk (Discreet)';
  incomeTimeline?: string;
  capitalPerCohort?: string;
  details: {
    curriculum: string[];
    cohorts: string;
    impactSummary: string;
    objectives?: string[];
    activities?: string[];
  };
}

export interface NewsItem {
  id: string;
  category: 'News' | 'Events' | 'Press Releases' | 'Policy Dossier';
  date: string;
  title: string;
  summary: string;
  fullText: string;
  readTime: string;
  location?: string;
  author?: string;
}

export interface Story {
  id: string;
  title: string;
  personName: string;
  province: string;
  photo?: string;
  excerpt: string;
  body: string;
  pullQuote: string;
  programId: string;
  consentOnFile: boolean;
  isAnonymized: boolean;
  date: string;
  category: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  category: 'report' | 'publication' | 'research' | 'policy';
  categoryLabel: string;
  description: string;
  format: 'PDF';
  fileSize: string;
  pages: number;
  publishedDate: string;
  author: string;
}

/**
 * A readable document body for the document preview dialogs. Prototype previews
 * only — the signed source files are released by the client at launch.
 */
export interface AnwnDocument {
  title: string;
  category: string;
  date: string;
  author: string;
  pages: string;
  content: string[];
  downloadable?: boolean;
}

export interface Partner {
  id: string;
  name: string;
  tier: 'Key Strategic Ally' | 'Program Partner' | 'Humanitarian Donor' | 'Diaspora Network';
  description: string;
  location: string;
  scope: string;
  logoText: string;
}

export interface LivelihoodModel {
  code: string;
  title: string;
  titleDari: string;
  sector: string;
  incomeTimeline: string;
  capitalCohort: string;
  connectivity: string;
  safetyProfile: string;
  description: string;
  skills: string[];
  paymentSolution: string;
  deliveryMethod: string;
}

/**
 * Shared placeholder image (open client item O5 — real consented photography is
 * not in the prototype). Used wherever a program, story or archival entry has no
 * distinct licensed image.
 */
export const PLACEHOLDER_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuARbH8p3-GJpQECaMz7MgMnFzHRjvEtQe6Jlz-vmgLU5uE4j7_bTy40lH7faPuwpRXB21zGkEpgKsvfiRSUSSkkGTJTlXGO1TC3wI4JLQulgVze2Q8PK04SI6iyd6dvwdZLrnmudz5jdp8v8w1XkGgXtCu8qxSb8vntqG8fQIfjEGeCCZ1v4jAs9Zptj7K3GnP8ceRAYug0D07FrILk4yO288ka92V-OtpJzuKmsOtDi8o_hqOnjiDL';

export const LEADERSHIP_TEAM: Leader[] = [
  {
    id: 'hawwa-ahmadi',
    name: 'Hawwa Ahmadi',
    title: 'Executive Director',
    role: 'Governing Council',
    wing: 'Governing Council',
    location: 'Kabul HQ',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuARbH8p3-GJpQECaMz7MgMnFzHRjvEtQe6Jlz-vmgLU5uE4j7_bTy40lH7faPuwpRXB21zGkEpgKsvfiRSUSSkkGTJTlXGO1TC3wI4JLQulgVze2Q8PK04SI6iyd6dvwdZLrnmudz5jdp8v8w1XkGgXtCu8qxSb8vntqG8fQIfjEGeCCZ1v4jAs9Zptj7K3GnP8ceRAYug0D07FrILk4yO288ka92V-OtpJzuKmsOtDi8o_hqOnjiDL',
    bio: 'Civil rights advocate with 14+ years directing provincial development programs, educational resilience initiatives, and international civic dialogue.',
    email: 'info@anwn.af',
    credentials: ['M.A. Public Administration, Kabul University', 'Fellow, International Human Rights Consortium', 'UN Women Civil Society Advisory Consultative'],
  },
  {
    id: 'dr-zarghona-rasouli',
    name: 'Dr. Zarghona Rasouli',
    title: 'Director of Education & Livelihood Initiatives',
    role: 'Education & Capacity',
    wing: 'Education Wing',
    location: 'Balkh & North',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBizXGAeKpBimEw3O7PPYaeKZhy70W-ETtfOH0b_N3RfsB-1Gb_uP0Eg10_Os-JQPX9B5QaODvVkXXtyXwb1MwsccexxSHSQJ0yzj90C-Y8BXFy9Q149Ko0GEaK-uZkUDKaeMVxnwcXtuwci9vkLH29IJXF_ZK_FYpVJ6X-CS7ZcTOkgmdsNc_t0wUChy1ZCA4Qa8BNAIMCYee5AlHD9xIxYy5OwIW4LPRHZxst3pj-qELYB6nvRuZJ',
    bio: "Former university faculty spearheading decentralized digital literacy curricula, online tutoring collectives, and underground secondary girls' learning hubs.",
    email: 'info@anwn.af',
    credentials: ['Ph.D. Education Curricula', 'Former Dean of Education Faculty', 'Co-Founder of clandestine digital schooling initiative with 2,400+ students'],
  },
  {
    id: 'fatima-samadi',
    name: 'Fatima Samadi, LL.M.',
    title: 'Head of International Advocacy & Legal Defense',
    role: 'Global Advocacy',
    wing: 'Legal & Rights Wing',
    location: 'International Liaison & Kabul',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCqMcXIHeyntkxjnyQJC2mMqisO8AFQ51Rj3yKu_3Ab2qspSAEoHTn4xHsCaCrUGVslT-QHYtKjgIIrRquyPAGiFZVvU5yr71jS3SZlW9N0bsvUgN9kuTEXQVEMg30Ulrw7KUTWAq-Yky2wpu_3k8RLjwGTGWnB9UYJ5elyWUJvYZ9xMVkoOnADkDXMSRqLkRFFIoWIavs-JAuxl4kdOMGp39l8KKicr14Z7n-Bace3gBRRmzM6yDjm',
    bio: 'International human rights jurist presenting evidence dossiers before UN treaty bodies, advocating for recognition of gender apartheid as a crime against humanity.',
    email: 'info@anwn.af',
    credentials: ['LL.M. International Law, Geneva Academy', 'Admitted to Afghan Independent Bar Association', 'Special Consultant on CEDAW and Rights Conventions'],
  },
  {
    id: 'nasrin-stanikzai',
    name: 'Nasrin Stanikzai',
    title: 'Provincial Operations Coordinator',
    role: 'Field Logistics',
    wing: 'Field Logistics',
    location: 'Herat & Western Hub',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDKllSRQDE8dfYc62xqodSJgjc5YDckvAbPuh_QRx1jCUs5sOm_6HdX3K7Bc4s8CFGlX2MCuiljlMnYAs-SfoBDCsHL1DVaIG7wNiU13xGpJ_LEr2vn2Ee8fvDjh8RKvb7f6fY2E5YPFk5RgB-hnl2YzZ4-zYtig-6SG-BEMU02eNcoc7Ek4drtVVdJqCJS2e5Kehfb8pHz2Nxgx6SsWJ0LcRfqpRd9StTshm2WRFzKiY_a4RqKj0r5',
    bio: 'Operations specialist managing discreet mutual-aid distribution, remote teacher stipends, and artisanal handicraft cooperative supply chains across western provinces.',
    email: 'info@anwn.af',
    credentials: ['B.Sc. Civil Engineering & Supply Logistics', 'Lead Coordinator for Discreet Mutual Aid Convoys', 'Micro-Finance & Cooperative Enterprise Specialist'],
  },
];

export const LIVELIHOOD_MODELS: LivelihoodModel[] = [
  {
    code: 'M1',
    title: 'Home-Based Freelancing & Digital Services',
    titleDari: 'فریلنسینگ و خدمات دیجیتل از خانه',
    sector: 'Digital / Remote',
    incomeTimeline: '2–4 months',
    capitalCohort: '$5,000–$7,500',
    connectivity: 'High (Intermittent OK)',
    safetyProfile: 'Medium (Online exposure manageable via pseudonyms)',
    description:
      'Equips educated Afghan women with remote skills in Dari/Pashto-English translation, graphic design (Canva to Figma), diaspora social media management, virtual assistance, and copywriting.',
    skills: ['Translation & Transcription', 'Graphic Design & Branding', 'Virtual Assistance', 'Copywriting & Content'],
    paymentSolution: 'Direct B2B contracts with diaspora/NGO clients paying via partner/sponsor rails or compliant mobile wallets (HesabPay).',
    deliveryMethod: 'Telegram-based cohorts + low-bandwidth audio lessons + printed offline workbooks.',
  },
  {
    code: 'M2',
    title: 'E-Commerce of Women-Made Products',
    titleDari: 'تجارت الکترونیک و فروش محصولات زنان',
    sector: 'Digital + Local Production',
    incomeTimeline: '3–6 months',
    capitalCohort: '$7,000–$10,000',
    connectivity: 'Medium',
    safetyProfile: 'Medium (Producers kept anonymous, aggregated under ANWN brand)',
    description:
      'Aggregates high-quality home goods, saffron, dried fruits, and textiles from rural and urban cooperatives for diaspora sale via overseas partner fulfillment hubs.',
    skills: ['Product Standardization', 'Packaging & Quality Control', 'Inventory Management', 'Order Coordination'],
    paymentSolution: 'Diaspora customers purchase through international sponsor portal; net earnings remitted to artisans directly.',
    deliveryMethod: 'Cooperative collection hubs in provincial capitals with discreet logistics partner delivery.',
  },
  {
    code: 'M3',
    title: 'Home-Based Production Cooperatives',
    titleDari: 'تعاونی‌های تولیدی خانگی (امن‌ترین مدل)',
    sector: 'Localized Micro-Enterprise',
    incomeTimeline: '2–5 months',
    capitalCohort: '$6,000–$9,000',
    connectivity: 'Very Low (Fully Offline)',
    safetyProfile: 'Safest — Fully Offline & Community Protected',
    description:
      '5 to 10 women form a neighborhood production pod for tailoring, garment repair, food processing (jams, dried fruit, tomato paste), or school uniform sewing.',
    skills: ['Garment Construction', 'Commercial Food Hygiene', 'Bulk Costing', 'Cooperative Governance'],
    paymentSolution: 'Cash upon local bulk delivery or local merchant trade agreements.',
    deliveryMethod: 'Private homes rotating by street; starter toolkits (sewing machines, cutting tables, hygiene jars) provided.',
  },
  {
    code: 'M4',
    title: 'Digital Micro-Work & AI Data Services',
    titleDari: 'کارهای ریز دیجیتال و برچسب‌گذاری داده‌ها',
    sector: 'Digital / Remote',
    incomeTimeline: '1–3 months',
    capitalCohort: '$4,000–$6,000',
    connectivity: 'High',
    safetyProfile: 'Medium',
    description:
      'Provides immediate entry-level remote income through image labeling, audio transcription in Persian/Pashto, sentiment analysis, and dataset annotation via ethical partner subcontracts.',
    skills: ['Audio Transcription', 'Bounding Box Annotation', 'Text Categorization', 'Data Cleaning'],
    paymentSolution: 'Subcontract task payments pooled and disbursed through partner banking rails.',
    deliveryMethod: 'Smartphone and low-cost tablet workflows with task bundles downloaded when connection is live.',
  },
  {
    code: 'M5',
    title: 'Online Tutoring & Educational Content Creation',
    titleDari: 'تدریس آنلاین و تولید محتوای آموزشی',
    sector: 'Digital / Education',
    incomeTimeline: '1–2 months',
    capitalCohort: '$4,500–$6,500',
    connectivity: 'Medium–High',
    safetyProfile: 'High Risk — Discreet Delivery Mandatory',
    description:
      'Former university professors and secondary schoolteachers earn stipends by teaching girls barred from secondary education and creating downloadable curriculum packs.',
    skills: ['Curriculum Digitization', 'Audio Lesson Recording', 'STEM Homework Coaching', 'Encrypted Student Engagement'],
    paymentSolution: 'Community-funded educator stipends sponsored by diaspora giving circles.',
    deliveryMethod: 'Telegram voice notes, private encrypted channels, and pre-recorded offline USB drives.',
  },
  {
    code: 'M6',
    title: 'Handicraft Skills-to-Market',
    titleDari: 'صنایع دستی و هنر اصیل زنانه',
    sector: 'Localized + Export',
    incomeTimeline: '3–6 months',
    capitalCohort: '$5,500–$8,000',
    connectivity: 'Very Low',
    safetyProfile: 'Safest — Traditional Cultural Practice',
    description:
      'Design uplift, color standardization, and ethical pricing for handwoven carpets, traditional embroidery (Khamak), and natural mineral jewelry.',
    skills: ['Khamak Needlework', 'Natural Wool Dyeing', 'Finishing & Pressing', 'Heritage Storytelling'],
    paymentSolution: 'Advance material deposits + fixed piece-rate payments upon guild inspection.',
    deliveryMethod: 'Village master-artisan apprenticeships paired with modern design templates.',
  },
  {
    code: 'M7',
    title: 'Diaspora Micro-BPO & Customer Support',
    titleDari: 'برون‌سپاری خدمات اداری به کسب‌وکارهای دیاسپورا',
    sector: 'Digital / Remote',
    incomeTimeline: '2–4 months',
    capitalCohort: '$5,000–$7,500',
    connectivity: 'High',
    safetyProfile: 'Medium',
    description:
      'Trains young women in Dari/Pashto customer support, calendar booking, bookkeeping assistance, and data entry for diaspora-owned businesses in the US, Europe, and UAE.',
    skills: ['Customer Communication', 'Spreadsheet Auditing', 'Schedule Coordination', 'CRM Operations'],
    paymentSolution: '3 to 6-month commercial retainer agreements managed through fiscal sponsor escrow.',
    deliveryMethod: 'Virtual cohort classes with mock call and inbox simulations.',
  },
  {
    code: 'M8',
    title: 'Rural Agricultural Micro-Enterprise',
    titleDari: 'کشاورزی خانگی، زنبورداری و باغچه‌های سبز',
    sector: 'Localized Rural',
    incomeTimeline: '4–9 months',
    capitalCohort: '$6,500–$9,500',
    connectivity: 'Very Low (Offline)',
    safetyProfile: 'Safest — Rural Homestead Production',
    description:
      'Equips rural women with kitchen greenhouses, poultry flocks, beekeeping hives, and solar food dryers to generate immediate nutritional and cash autonomy.',
    skills: ['Poultry Husbandry', 'High-Altitude Greenhouse Care', 'Beekeeping & Honey Extraction', 'Solar Crop Drying'],
    paymentSolution: 'Direct local market and cooperative distributor sales.',
    deliveryMethod: 'Physical agronomy starter kits + veterinary support delivered in collaboration with village elder shuras.',
  },
];

export const PROGRAMS_DATA: Program[] = [
  {
    id: 'women-in-leadership',
    title: "Women's Leadership & Civic Governance",
    titleDari: 'رهبری، مدیریت و حاکمیت مدنی زنان',
    category: 'leadership',
    categoryLabel: 'Civic Governance',
    badge: 'Cohort V Active',
    stats: '1,200+ Fellows',
    statsIcon: 'verified_user',
    description:
      'Building confident leaders and equipping women to take active roles in strategic decision-making, institutional negotiation, and public policy advocacy across all 34 provinces.',
    location: 'Kabul HQ & Regional Centers',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBQNrKlORb1qpje4NGAEZwI83DVRTLewcZmPrjog66znXQOSPEZdsI1Zytk2fPZq00UVHuA8ko5wHEUih3_7Evqy8WFGfiSmmm-tJllEj2DKByMQMCwDR0NCA4BMg0xouBEwCv3l7akozOZwx4yLIPomN3YeKGFijL33QaEVqenXrdVB36Ef8dsbGLzCgAOmDxm6N97kLrbI5Rc6EZcVnHMbdBPqwlhY2CwU1PUHK93nP4PthMYSZ9q',
    details: {
      curriculum: [
        'Institutional Governance & Civic Law',
        'Consensus Building in Conflict Zones',
        'International Human Rights Treaties (CEDAW)',
        'Strategic Communications & Public Negotiation',
      ],
      cohorts: 'Bi-annual 6-month intensive fellowship with 1:1 diaspora mentorship pairings',
      impactSummary: '1,200+ graduated fellows currently operating autonomous civic pods across all 34 provinces.',
      objectives: [
        'Empower 250 emerging female leaders annually with executive negotiation skills',
        'Establish independent mutual-aid consultation circles in high-restriction districts',
        'Build durable legal advocacy documentation tracking women’s rights regressions',
      ],
      activities: [
        'Monthly virtual masterclasses with international constitutional scholars',
        'Weekly provincial policy pod deliberations on local civic welfare',
        'Publication of annual policy monitoring digests submitted to UN bodies',
      ],
    },
  },
  {
    id: 'training-capacity-building',
    title: 'Training & Digital Capacity Building',
    titleDari: 'ارتقای ظرفیت، تکنالوژی و سواد دیجیتل',
    category: 'education',
    categoryLabel: 'Digital Skills & Literacy',
    badge: '4-Level Ladder',
    stats: '4,800+ Trained',
    statsIcon: 'school',
    description:
      'The 4-level digital literacy ladder: from smartphone security and online safety to remote freelancing workflows, code fundamentals, and micro-work readiness.',
    location: 'Online & Distributed Community Hubs',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA3Jn4ECdROibavFHMavhvbgJBcsrtIf4XfiB6VHDonfPM00zsGZU-KvEfuDPugUuZpbCGrHFOPFeKq19Z6O3nBi50DABuKBJ14n7AeFOhW-SQTwdrLGMUewsW4iWzN4kpYNcZfCgrhSylnLKOLbKDKXU-LM4zb3No-_8IVcXl9Pw8E-KuZz2pVfwfVewpOk2icEECg5Br9pzqOAMfAWxmn5DYFJJ4lxMJDD1yZpunnomS6Y9Edl3NF',
    details: {
      curriculum: [
        'Level 1: Smartphone, Passwords & Data Economy',
        'Level 2: Online Safety, Encryption & Quick-Exit Habits',
        'Level 3: Office Tools, Spreadsheets & Content Creation',
        'Level 4: Freelancing Workflows & Client Communication',
      ],
      cohorts: 'Continuous 4-week modular blocks designed to withstand sudden internet disruptions',
      impactSummary: '4,800+ women completed full digital literacy certificates; 42% now earning remote income.',
      objectives: [
        'Bridge the severe digital divide created by female educational bans',
        'Train every participant in rigorous digital security and surveillance countermeasures',
        'Provide portable digital micro-grant hardware to low-income participants',
      ],
      activities: [
        'Telegram voice-note lesson broadcasts paired with printable offline exercise books',
        'Encrypted homework submissions and peer code review circles',
        'Virtual graduation ceremonies celebrating portfolio milestones',
      ],
    },
  },
  {
    id: 'economic-empowerment',
    title: 'Economic Empowerment & Home Livelihoods',
    titleDari: 'توانمندسازی اقتصادی و اشتغال‌زایی خانگی',
    category: 'economic',
    categoryLabel: 'Sustainable Livelihoods',
    badge: 'M1–M8 Portfolio',
    stats: '890+ Micro-Grants',
    statsIcon: 'payments',
    description:
      'Actioning Track 2 livelihood models: seed capital toolkits, cooperative creation, craft design uplift, and secure mobile money rails to ensure direct income autonomy.',
    location: 'Central Highlands, Herat, Balkh, Nangarhar',
    image: PLACEHOLDER_IMAGE,
    details: {
      curriculum: [
        'Cooperative Micro-Enterprise Structuring',
        'Cash-Flow Budgeting & Direct Mobile Wallets',
        'Quality Assurance for Domestic & Export Goods',
        'Sanctions-Compliant Payment Rails & Trade',
      ],
      cohorts: 'Quarterly funding cycles matching validated buyer pipelines with trained women cohorts',
      impactSummary: '$380,000+ directly injected into female-led household economies with 98% retention.',
      objectives: [
        'Ensure income reaches women directly without intermediary family capture',
        'Scale home-based production cells resilient against physical mobility restrictions',
        'Brokering long-term purchase agreements with international diaspora buyers',
      ],
      activities: [
        'Distribution of starter toolkits (sewing, food packaging, agro-inputs)',
        'Weekly price benchmarking and cooperative inventory audits',
        'Facilitation of compliant mobile money payments via HesabPay',
      ],
    },
  },
  {
    id: 'advocacy-policy',
    title: 'Advocacy & Constitutional Rights Defense',
    titleDari: 'دادخواهی، حقوق اساسی و مصونیت اجتماعی',
    category: 'policy',
    categoryLabel: 'Human Rights',
    badge: 'Legal Defense',
    stats: '14 Legal Briefs',
    statsIcon: 'balance',
    description:
      'Documenting systemic rights regressions, delivering evidence dossiers to international treaty mechanisms, and funding legal representation for detained or vulnerable women.',
    location: 'National & UN Geneva / New York Liaison',
    image: PLACEHOLDER_IMAGE,
    details: {
      curriculum: [
        'CEDAW & Universal Periodic Review Documentation',
        'Secure Digital Evidence Archiving (Open Source Intelligence)',
        'Legal Defense Protocols for Civil Society Arbitrary Detentions',
        'Discreet Solidarity Networks for Threatened Scholars',
      ],
      cohorts: 'Continuous rapid-response litigation and international policy submission track',
      impactSummary: '14 comprehensive legal dossiers cited in UN Human Rights Council official reports.',
      objectives: [
        'Provide confidential emergency legal counsel to women facing arbitrary proscriptions',
        'Ensure the ongoing situation of Afghan women remains at the pinnacle of international diplomacy',
        'Establish unalterable cryptographic archives of current constitutional reversals',
      ],
      activities: [
        'Encrypted legal intake for female human rights defenders and their families',
        'Direct consultations with Special Rapporteurs and European foreign ministries',
        'Bi-weekly civil society coordination summits across diaspora and in-country delegates',
      ],
    },
  },
  {
    id: 'community-development',
    title: 'Community Resilience & Mutual Aid',
    titleDari: 'توسعه اجتماعی، همبستگی و همیاری محلی',
    category: 'livelihood',
    categoryLabel: 'Grassroots Relief',
    badge: 'Provincial Reach',
    stats: '34 Provinces',
    statsIcon: 'diversity_1',
    description:
      'Grassroots mutual-aid distribution delivering coal heating vouchers, nutrition staples, hygiene kits, and emergency shelter subsidies through respected local community elders and women guilds.',
    location: 'All 34 Provinces',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA3Jn4ECdROibavFHMavhvbgJBcsrtIf4XfiB6VHDonfPM00zsGZU-KvEfuDPugUuZpbCGrHFOPFeKq19Z6O3nBi50DABuKBJ14n7AeFOhW-SQTwdrLGMUewsW4iWzN4kpYNcZfCgrhSylnLKOLbKDKXU-LM4zb3No-_8IVcXl9Pw8E-KuZz2pVfwfVewpOk2icEECg5Br9pzqOAMfAWxmn5DYFJJ4lxMJDD1yZpunnomS6Y9Edl3NF',
    details: {
      curriculum: [
        'Discreet Mutual-Aid Allocation Protocols',
        'Emergency Household Vulnerability Scoring',
        'Conflict De-escalation with Community Stakeholders',
        'Provincial Supply Logistics Under Adverse Conditions',
      ],
      cohorts: 'Emergency seasonal deployments with permanent provincial monitoring pods',
      impactSummary: '18,500+ vulnerable families supported with dignified, zero-pity mutual aid.',
      objectives: [
        'Prevent starvation and cold-weather casualties among female-headed households',
        'Sustain local community networks without attracting hostile attention',
        'Preserve the health and safety of women educators operating home-based schools',
      ],
      activities: [
        'Direct procurement and local distribution of firewood and wheat flour',
        'Provision of private healthcare transport stipends for expectant mothers',
        'Winterization support for clandestine study circles across mountain passes',
      ],
    },
  },
  {
    id: 'research-publications',
    title: 'Research, Documentation & Publications',
    titleDari: 'تحقیقات، نشرات و اسناد دادخواهی',
    category: 'policy',
    categoryLabel: 'Evidence & Data',
    badge: '42 Reports',
    stats: '140+ Citations',
    statsIcon: 'menu_book',
    description:
      'Rigorous socioeconomic and demographic research tracking the impact of educational exclusion, women-led market data, and oral history archives preserving the memory of Afghan women pioneers.',
    location: 'Distributed Research Pods & Kabul',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBQNrKlORb1qpje4NGAEZwI83DVRTLewcZmPrjog66znXQOSPEZdsI1Zytk2fPZq00UVHuA8ko5wHEUih3_7Evqy8WFGfiSmmm-tJllEj2DKByMQMCwDR0NCA4BMg0xouBEwCv3l7akozOZwx4yLIPomN3YeKGFijL33QaEVqenXrdVB36Ef8dsbGLzCgAOmDxm6N97kLrbI5Rc6EZcVnHMbdBPqwlhY2CwU1PUHK93nP4PthMYSZ9q',
    details: {
      curriculum: [
        'Anonymized Provincial Household Surveys',
        'Tracking Educational Exclusion Trends',
        'Socioeconomic Impact of Prohibitory Decrees',
        'Oral History Archives of Afghan Women Leaders',
      ],
      cohorts: 'Quarterly policy briefs distributed to 140+ diplomatic and academic partners',
      impactSummary: '42 published peer-reviewed whitepapers referenced in UN Security Council briefings.',
      objectives: [
        'Maintain evidence-based empirical reality counteracting misinformation',
        'Document the economic loss of female workforce exclusion for national recovery',
        'Provide actionable blueprints for international humanitarian assistance delivery',
      ],
      activities: [
        'Cross-provincial survey interviews conducted under rigorous confidentiality protocols',
        'Econometric modeling of lost GDP due to tertiary education bans',
        'Publishing bilingual quarterly digests for researchers and journalists worldwide',
      ],
    },
  },
];

export const SUCCESS_STORIES: Story[] = [
  {
    id: 'fatima-bamyan',
    title: 'From Barred University Student to Autonomous Community Leader',
    personName: 'Fatima (Pseudonym)',
    province: 'Bamyan Province',
    photo:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuARbH8p3-GJpQECaMz7MgMnFzHRjvEtQe6Jlz-vmgLU5uE4j7_bTy40lH7faPuwpRXB21zGkEpgKsvfiRSUSSkkGTJTlXGO1TC3wI4JLQulgVze2Q8PK04SI6iyd6dvwdZLrnmudz5jdp8v8w1XkGgXtCu8qxSb8vntqG8fQIfjEGeCCZ1v4jAs9Zptj7K3GnP8ceRAYug0D07FrILk4yO288ka92V-OtpJzuKmsOtDi8o_hqOnjiDL',
    excerpt:
      'When her computer science department was sealed, Fatima converted her home into an encrypted digital learning node, guiding 35 younger girls through computational thinking.',
    pullQuote:
      '“They may lock the physical doors of the lecture hall, but they cannot erase the logic we have mastered. Knowledge has left the building and entered our homes.”',
    body:
      'In late 2022, Fatima was three semesters away from graduating with high honors in software engineering from Bamyan University. Within forty-eight hours of the university ban, rather than capitulating to despair, she linked up with ANWN’s decentralized educational network. Through Level 2 online security protocols, she established an underground computer lab utilizing three solar-charged laptops and encrypted offline learning modules. Today, her circle of 35 girls learns Python and web development. Her cohort represents the resilience that cannot be legislated out of existence.',
    programId: 'women-in-leadership',
    consentOnFile: true,
    isAnonymized: true,
    date: 'September 2024',
    category: 'Leadership & Education',
  },
  {
    id: 'zarifa-herat',
    title: 'Building a Cooperative Guild, Securing Sovereign Livelihoods',
    personName: 'Zarifa (Pseudonym)',
    province: 'Herat Province',
    photo: PLACEHOLDER_IMAGE,
    excerpt:
      'Through Track 2 Model M3, Zarifa united 12 former civil servants and teachers into a commercial tailoring cooperative, producing uniforms and exporting traditional embroidery.',
    pullQuote:
      '“When an Afghan woman generates her own income, her family has food, her sisters have dignity, and her voice can never be extinguished.”',
    body:
      'Following the cessation of municipal employment for women, Zarifa organized eleven neighboring women in western Herat. With an initial seed toolkit grant of $2,500 from ANWN, the group purchased commercial grade sewing machines and bulk cotton fabric. Operating quietly from interconnected courtyard rooms, the guild now produces hospital scrub sets and exquisite traditional Khamak needlework. Zarifa distributes wages directly via encrypted mobile accounts, ensuring each mother maintains direct sovereignty over her earnings.',
    programId: 'economic-empowerment',
    consentOnFile: true,
    isAnonymized: true,
    date: 'August 2024',
    category: 'Economic Autonomy',
  },
  {
    id: 'shukria-faryab',
    title: 'Defending Rights in the Central Valleys',
    personName: 'Shukria (Pseudonym)',
    province: 'Faryab Province',
    photo:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCqMcXIHeyntkxjnyQJC2mMqisO8AFQ51Rj3yKu_3Ab2qspSAEoHTn4xHsCaCrUGVslT-QHYtKjgIIrRquyPAGiFZVvU5yr71jS3SZlW9N0bsvUgN9kuTEXQVEMg30Ulrw7KUTWAq-Yky2wpu_3k8RLjwGTGWnB9UYJ5elyWUJvYZ9xMVkoOnADkDXMSRqLkRFFIoWIavs-JAuxl4kdOMGp39l8KKicr14Z7n-Bace3gBRRmzM6yDjm',
    excerpt:
      'Operating as an independent paralegal, Shukria mediates domestic disputes, preserves inheritance rights for widows, and coordinates emergency food vouchers.',
    pullQuote:
      '“Justice is not a luxury for peaceful times; it is the oxygen that keeps our communities standing in the darkest storm.”',
    body:
      'Having practiced in family courts for a decade prior to the institutional dissolutions, Shukria continues her vital legal defense underground. Supported by ANWN’s human rights protection stipends, she provides confidential paralegal counsel to women facing land expropriation and forced marriages. Her courageous documentation of provincial conditions feeds into our verified submissions to UN human rights rapporteurs.',
    programId: 'advocacy-policy',
    consentOnFile: true,
    isAnonymized: true,
    date: 'October 2024',
    category: 'Human Rights',
  },
];

export const NEWS_STORIES: NewsItem[] = [
  {
    id: 'submission-un-special-rapporteur',
    category: 'Policy Dossier',
    date: 'Oct 28, 2024',
    title: 'Submission to the UN Special Rapporteur on Gender Apartheid',
    summary:
      'Our legal council delivers comprehensive testimony on systemic educational denials and arbitrary civic proscriptions targeting female workers.',
    fullText:
      'On October 28, 2024, the Afghanistan National Women’s Network officially submitted an exhaustive 84-page legal dossier to the United Nations Special Rapporteur on the situation of human rights in Afghanistan. The submission details verbatim testimonies from 340 female educators across 22 provinces, analyzing the cumulative economic and psychological fallout of decrees prohibiting secondary and university education.',
    readTime: '6 min read',
    author: 'Legal Advocacy Council',
  },
  {
    id: 'graduation-450-fellows',
    category: 'Events',
    date: 'Nov 12, 2024',
    title: 'Graduation of 450 Virtual Fellows in Health Informatics & Data Skills',
    summary:
      'Celebrating our eighth cohort of young women across Herat and Kabul completing rigorous healthcare data certification programs.',
    fullText:
      'In a secure encrypted ceremony connecting over twenty provincial hubs, 450 Afghan women successfully completed their nine-month specialization in Health Data Analysis and Remote Clinical Informatics. Graduates will now assist decentralized medical networks providing telemedicine consults to mothers and young children in underserved rural valleys.',
    readTime: '4 min read',
    location: 'Virtual Encrypted Portal',
  },
  {
    id: 'winter-emergency-aid',
    category: 'News',
    date: 'Dec 04, 2024',
    title: 'Launch of the Winter Emergency Food & Heating Mutual Aid Initiative',
    summary:
      'Coordinated provincial logistics providing discreet fuel vouchers and staple foodstuffs to female-headed households in high-altitude communities.',
    fullText:
      'As freezing temperatures grip the central highlands and northeastern valleys, ANWN mobilized $120,000 in direct emergency solidarity grants. Working through discreet local elders and women cooperative heads, coal heating vouchers, flour sacks, and cooking oil packages have been transferred to over 1,800 families with zero intermediary deduction.',
    readTime: '5 min read',
    author: 'Field Logistics Secretariat',
  },
  {
    id: 'annual-report-2024-released',
    category: 'Press Releases',
    date: 'Jan 15, 2025',
    title: 'ANWN Annual Comprehensive Report 2024 Now Available',
    summary:
      'Full audit of 34-province operational milestones, independent financial scrutiny, and quantitative impact assessments published for international allies.',
    fullText:
      'ANWN publishes its audited 2024 Annual Institutional Report. Covering our transition to resilient decentralized networks, Track 2 home livelihood pilots, and independent financial verification confirming that 89.2% of all fiscal resources directly reached field programs.',
    readTime: '8 min read',
    author: 'Executive Secretariat',
  },
];

/**
 * Dispatches ordered newest-first. `NEWS_STORIES` is authored in publication
 * order, which is not chronological — every "latest dispatch" surface must use
 * this derived list instead of indexing the source array.
 */
export const NEWS_STORIES_LATEST_FIRST: NewsItem[] = [...NEWS_STORIES].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
);

export const LATEST_NEWS: NewsItem = NEWS_STORIES_LATEST_FIRST[0];

export const RESOURCES_DATA: ResourceItem[] = [
  {
    id: 'annual-report-2024',
    title: 'ANWN Annual Institutional Audit & Impact Report 2024',
    category: 'report',
    categoryLabel: 'Annual Audit',
    description: 'Independent financial examination, provincial cohort results, and organizational governance verification.',
    format: 'PDF',
    fileSize: '4.2 MB',
    pages: 58,
    publishedDate: 'January 2025',
    author: 'Executive Council & External Auditors',
  },
  {
    id: 'policy-brief-education-apartheid',
    title: 'Policy Brief: The Cost of Educational Exclusion on Afghan Macroeconomics',
    category: 'policy',
    categoryLabel: 'Policy Brief',
    description: 'Econometric analysis demonstrating the estimated $1.4B annual economic loss resulting from female educational proscription.',
    format: 'PDF',
    fileSize: '1.8 MB',
    pages: 24,
    publishedDate: 'November 2024',
    author: 'ANWN Research & Economics Pod',
  },
  {
    id: 'track2-livelihoods-framework',
    title: 'Track 2: Sustainable Home-Based Employment Models M1–M8 Framework',
    category: 'publication',
    categoryLabel: 'Operations Blueprint',
    description: 'Operational guidelines for remote freelancing, offline cooperatives, and sanctions-compliant mobile money remittances.',
    format: 'PDF',
    fileSize: '3.1 MB',
    pages: 36,
    publishedDate: 'October 2024',
    author: 'Livelihood Initiatives Directorate',
  },
  {
    id: 'cedaw-shadow-report-2024',
    title: 'Submission to UN CEDAW: Systemic Deprivation of Bodily & Civic Autonomy',
    category: 'research',
    categoryLabel: 'UN Treaty Submission',
    description: 'Evidence dossier documenting arbitrary detentions, workplace closures, and movement restrictions across 22 provinces.',
    format: 'PDF',
    fileSize: '5.6 MB',
    pages: 82,
    publishedDate: 'August 2024',
    author: 'International Legal Advocacy Council',
  },
];

/**
 * Readable bodies for the document preview dialog. Keys must match the document
 * ids used by `RESOURCES_DATA` and the Footer disclosure links.
 */
export const DOCUMENTS: Record<string, AnwnDocument> = {
  charter: {
    title: 'Afghanistan National Women’s Network Annual Charter & Constitution',
    category: 'Constitutional Charter',
    date: 'Adopted Kabul 2016 • Revised 2024',
    author: 'ANWN Consultative Assembly & Governing Council',
    pages: '48 Pages • Adopted 2016 · Revised 2024',
    content: [
      'Preamble: We, the women of Afghanistan across all 34 provinces, bound by our shared history, cultural dignity, and unyielding belief in universal human rights, establish this sovereign coalition.',
      'Article I: Independence & Non-Partisanship. ANWN operates without partisan alignment, answering solely to the welfare, physical safety, and sovereign education of Afghan women and girls.',
      'Article II: Provincial Hub Decentralization. In response to restrictive central fiats, governance authority is distributed horizontally across northern, central, western, and southern councils.',
      'Article III: Educational Access Imperative. Every member network commits to sustaining clandestine, digital, and domestic learning pods equipped with verified curricula and protected communications.',
    ],
  },
  'audit-2023': {
    title: '2023–2024 Independent External Fiscal Audit Dossier',
    category: 'Financial Governance',
    date: 'Fiscal Year Ending Q1 2024',
    author: 'Consortium of Independent Humanitarian Auditors',
    pages: '32 Pages • Dual-Custody Reconciliation',
    content: [
      'Executive Audit Opinion: Unqualified Clean Audit. The auditors confirm that 89.2% of total funds received were directly disbursed to grassroots beneficiaries and clandestine education networks.',
      'Breakdown of Expenditure: 42% ($482,000) Underground & Remote Digital Education; 28% ($321,000) Artisan Cooperatives & Emergency Solidarity; 18% ($206,000) Legal Advocacy & Treaties; 12% ($137,000) Psychosocial Wellness Sanctuaries.',
      'Dual-Custody Verification: All transactions were audited using dual-custody local ledger verification and multi-signature cold storage transfers.',
    ],
  },
  'un-submission': {
    title: 'Submission to the UN Special Rapporteur on Gender Apartheid',
    category: 'Human Rights Legal Submission',
    date: 'Geneva & Kabul • October 2024',
    author: 'ANWN Legal Advocacy Directorate',
    pages: '84 Pages • Docket HR-2024-AFG-08',
    content: [
      'Legal Characterization: The systematic institutional erasure of women from public secondary education, university campuses, and formal employment satisfies the customary criteria of gender apartheid.',
      'Direct Field Affidavits: Documentation of 340 sworn statements from female educators across 22 provinces, detailing localized resistance pods and underground schooling networks.',
      'Actionable Recommendations: Calling for targeted diplomatic accountability, unconditional protection for clandestine teachers, and direct unfreezing of humanitarian education grants to grassroots civil society.',
    ],
  },
  'curriculum-guide': {
    title: 'Underground & Decentralized Digital Literacy Blueprint',
    category: 'Educational Framework',
    date: 'Kabul • May 2024',
    author: 'ANWN Educational Directorate',
    pages: '64 Pages • 4-Level Ladder · Offline Deployment',
    content: [
      'Curriculum Architecture: Four ascending levels — smartphone security and data economy; online safety, encryption and quick-exit habits; office tools and content creation; freelancing workflows and client communication.',
      'Offline Deployment: Printed workbooks, solar e-readers, cached lesson bundles, and encrypted local-area classrooms designed for blackout and low-connectivity districts.',
      'Safeguarding: Pseudonymous enrolment, province-level records only, two-person review before any learner story is published, and no identifiable imagery without written consent.',
    ],
  },
  'campaign-kit': {
    title: 'Solidarity Field Campaign Toolkit & Advocacy Guidelines',
    category: 'Public Advocacy Kit',
    date: '2024–2025 Edition',
    author: 'ANWN Communications & Diaspora Solidarity Bureau',
    pages: '16 Pages • Media Assets & Press Briefs Included',
    content: [
      'Strategic Narrative: Centering Afghan women not as passive victims, but as sovereign, dignified protagonists leading an unprecedented clandestine educational resistance.',
      'Media Guidelines: Do not share photographs showing recognizable faces of educators or students inside Afghanistan. Always anonymize background architectural landmarks.',
      'How to Organize a Solidarity Salon: Step-by-step facilitation guide for hosting university screenings, community fundraisers, and civic letter-writing circles.',
    ],
  },
  'secure-reporting': {
    title: 'ANWN Secure Whistleblower & Human Rights Intake Guidelines',
    category: 'Safety & Data Security',
    date: 'Operational Security Directive 2024',
    author: 'ANWN Technical & Legal Oversight Group',
    pages: '8 Pages • Encrypted Protocol Guide',
    content: [
      'Confidential Reporting Protocol: All reports submitted to our intake portal are stored on zero-knowledge encrypted servers located outside high-risk jurisdictions.',
      'Digital Hygiene: Ensure metadata (EXIF data, geolocation, device serial numbers) is stripped from photographic or documentary evidence before transmission.',
      'Emergency Extraction: In cases of imminent reprisal, protocol Alpha-7 initiates discreet temporary relocation assistance through safe network nodes.',
    ],
  },
  'data-governance': {
    title: 'ANWN Data Governance & Beneficiary Privacy Charter',
    category: 'Data Protection & Ethics',
    date: 'Annual Policy 2024',
    author: 'ANWN Institutional Ethics Board',
    pages: '12 Pages • Zero Profiling Compliance',
    content: [
      'Zero Profiling Mandate: ANWN collects only the minimal operational data required for aid distribution. We never collect, retain, or monetize biometrics, facial data, or personal tracking cookies.',
      'Right to Erasure: Any individual or cooperative engaged in our programs may request immediate cryptographic shredding of their project logs at any time.',
    ],
  },
  'security-privacy-overview': {
    title: 'ANWN Security & Privacy Overview — Donor Due-Diligence Disclosure',
    category: 'Trust & Digital Security',
    date: 'Donor Disclosure • Revised 2024',
    author: 'ANWN Technical & Legal Oversight Group',
    pages: '6 Sections • Auditor-Reviewed',
    downloadable: false,
    content: [
      'Purpose & Scope: This disclosure assures prospective international donors how ANWN protects participant identities, contact records, and web infrastructure. Beneficiary identity stores are segregated from the public website and donor systems; reporting uses aggregated, anonymized counts with source and year.',
      'Transport & Storage Encryption: All web, pledge, and intake traffic runs over TLS 1.2+ (HTTPS). Stored records are encrypted at rest (AES-256) on servers located outside high-risk jurisdictions. Images are re-encoded on upload with EXIF/GPS metadata stripped.',
      'Role-Based Access Controls: Least-privilege access — only named case handlers see identifiable records. Dual-custody ledgers and multi-signature escrow govern every disbursement, so no single actor can move funds or export contacts. Pledge and wire data is handled under 501(c)(3) fiscal-sponsor escrow with OFAC humanitarian screening.',
      'Identity Protection by Design: Pseudonyms by default, province-level location only, no biometrics or tracking cookies, and zero-profiling analytics. Faces and landmarks are anonymized unless explicit consent covers identification; every story passes two-person review before publication.',
      'Minimization & Right to Erasure: We collect only the minimum operational data needed for aid and learning. Any participant or cooperative may request immediate cryptographic shredding of their logs, and consent withdrawal triggers takedown within 24 hours.',
      'Hardened Web Infrastructure: Hardened security headers, segregated pledge vs. beneficiary systems, low-bandwidth 2G-friendly pages, and an independent annual audit (89.2% direct program capital, FY 2023–24). The full signed disclosure is released at launch and is not downloadable from this prototype.',
    ],
  },
  accessibility: {
    title: 'ANWN Digital Accessibility & Linguistic Inclusivity Standards',
    category: 'Accessibility Policy',
    date: 'Web Standards Compliance 2024',
    author: 'Digital Inclusivity Taskforce',
    pages: '6 Pages • WCAG 2.1 AA target',
    content: [
      'Multilingual Equity: Bi-directional typography support across English, Dari (دری), and Pashto (پښتو), with dedicated Arabic-script line metrics and screen-reader language switching.',
      'Low-Bandwidth Optimization: Pages are engineered to load over degraded 2G mobile connectivity and intermittent electrical power grids.',
    ],
  },
  'annual-report-2024': {
    title: 'ANWN Annual Institutional Audit & Impact Report 2024',
    category: 'Annual Audit',
    date: 'January 2025',
    author: 'Executive Council & External Auditors',
    pages: '58 Pages • PDF · 4.2 MB',
    content: [
      'Purpose & Scope: This dossier is the network’s annual institutional record — the independent financial examination, the provincial cohort results, and the organizational governance verification that the archive entry describes.',
      'What This Dossier Covers: The examination strand is produced independently of the executive; the cohort strand reports on provincial programme results; the governance strand documents how the organization verified its own structures. This preview describes those strands without reproducing their figures or their conclusions.',
      'How It Was Produced: The report is attributed to the Executive Council & External Auditors named above; no other authoring body is claimed here.',
      'Prototype Preview: The full signed text is released at launch. This preview is not the complete document.',
    ],
  },
  'policy-brief-education-apartheid': {
    title: 'Policy Brief: The Cost of Educational Exclusion on Afghan Macroeconomics',
    category: 'Policy Brief',
    date: 'November 2024',
    author: 'ANWN Research & Economics Pod',
    pages: '24 Pages • PDF · 1.8 MB',
    content: [
      'Purpose & Scope: This policy brief sets out the econometric analysis described in the archive entry — the estimated macroeconomic cost of excluding women and girls from education.',
      'What This Dossier Covers: It frames the analytical question, sets out the reasoning that follows from it, and translates that reasoning into the policy implications the brief advances. No figure from the analysis is reproduced in this preview.',
      'How It Was Produced: The brief is attributed to the ANWN Research & Economics Pod named above; the preview adds no methodology beyond that attribution.',
      'Prototype Preview: The full signed text is released at launch. This preview is not the complete document.',
    ],
  },
  'track2-livelihoods-framework': {
    title: 'Track 2: Sustainable Home-Based Employment Models M1–M8 Framework',
    category: 'Operations Blueprint',
    date: 'October 2024',
    author: 'Livelihood Initiatives Directorate',
    pages: '36 Pages • PDF · 3.1 MB',
    content: [
      'Purpose & Scope: This blueprint documents the Track 2 sustainable home-based employment framework described in the archive entry: remote freelancing, offline cooperatives, and sanctions-compliant mobile money remittances.',
      'What This Dossier Covers: For each model in the M1–M8 framework it lays out the operational guidance a delivery team would follow — the employment model itself and the payment route it relies on, in the terms the archive entry uses.',
      'How It Was Produced: The framework is attributed to the Livelihood Initiatives Directorate named above; the preview adds no further authorship claim.',
      'Prototype Preview: The full signed text is released at launch. This preview is not the complete document.',
    ],
  },
  'cedaw-shadow-report-2024': {
    title: 'Submission to UN CEDAW: Systemic Deprivation of Bodily & Civic Autonomy',
    category: 'UN Treaty Submission',
    date: 'August 2024',
    author: 'International Legal Advocacy Council',
    pages: '82 Pages • PDF · 5.6 MB',
    content: [
      'Purpose & Scope: This submission to UN CEDAW carries the evidence dossier described in the archive entry on the systemic deprivation of bodily and civic autonomy.',
      'What This Dossier Covers: It organizes the documented experience of arbitrary detentions, workplace closures, and movement restrictions into the thematic record the archive entry names. This preview does not reproduce its testimonies or its findings.',
      'How It Was Produced: The submission is attributed to the International Legal Advocacy Council named above; the preview adds no methodology beyond that attribution.',
      'Prototype Preview: The full signed text is released at launch. This preview is not the complete document.',
    ],
  },
};

export const PARTNERS_DATA: Partner[] = [
  {
    id: 'un-women',
    name: 'UN Women (Civil Society Consultative)',
    tier: 'Key Strategic Ally',
    description: 'Consultative partner on grassroots civic protection, international monitoring, and female civil society consultations.',
    location: 'Geneva / New York',
    scope: 'Civic Dialogue & Global Policy Submissions',
    logoText: 'UN WOMEN',
  },
  {
    id: 'aweha',
    name: 'Afghan Women Educational Alliance (501c3 Sponsor)',
    tier: 'Key Strategic Ally',
    description: 'Registered US 501(c)(3) fiscal sponsor facilitating OFAC-compliant grants, tax-deductible donor receipts, and escrow handling.',
    location: 'Washington, DC / Europe',
    scope: 'Fiscal Sponsorship & Sanctions Screening',
    logoText: 'AWEHA ALLIANCE',
  },
  {
    id: 'care-afghanistan',
    name: 'CARE Humanitarian Network',
    tier: 'Program Partner',
    description: 'Logistical coordination for discrete mutual aid shipments, winter warmth vouchers, and rural community elder dialogues.',
    location: 'Kabul & Provincial Hubs',
    scope: 'Humanitarian & Mutual Aid Delivery',
    logoText: 'CARE NETWORK',
  },
  {
    id: 'diaspora-bpo-guild',
    name: 'Afghan Diaspora Business & Tech Council',
    tier: 'Diaspora Network',
    description: 'Private diaspora consortium providing B2B remote freelancing contracts, mentor pairings, and technology hardware grants.',
    location: 'London / Frankfurt / Toronto',
    scope: 'Track 2 Remote Contracts & Employment',
    logoText: 'DIASPORA TECH',
  },
  {
    id: 'global-fund-women',
    name: 'International Coalition for Women Human Rights Defenders',
    tier: 'Humanitarian Donor',
    description: 'Emergency relocation stipends, safehouse logistics, and rapid-response legal defense funds for threatened activists.',
    location: 'Oslo / The Hague',
    scope: 'Emergency Relief & Rights Defense',
    logoText: 'WHRD COALITION',
  },
];

export const TRANSLATIONS = {
  en: {
    langName: 'English',
    callUs: '+93 700 123 456',
    emailUs: 'info@anwn.af',
    brandName: 'ANWN',
    brandTagline: 'شبکه ملی زنان افغانستان',
    brandSubTitle: 'Afghanistan National Women’s Network',
    navHome: 'Home',
    navAbout: 'About Us',
    navPrograms: 'Programs',
    navNews: 'News & Events',
    navStories: 'Stories',
    navResources: 'Resources',
    navGallery: 'Gallery',
    navPartners: 'Partners',
    navContact: 'Contact',
    donateBtn: 'Donate Now',
    verifiedNgo: 'Independent Non-Governmental Civic Entity',
    estdBadge: 'Estd. Kabul 2016',
    heroTagline: 'EST. 2016 • CONSTITUTIONAL SOVEREIGNTY',
    heroDariTag: 'افغانستان اومن نیشنل نیتورک',
    heroTitle: 'Empowering Women, Building a Stronger Afghanistan',
    heroSubtitleDari: 'همبستگی، توانمندی، پیشرفت — از طریق رهبری، آموزش پایدار و اشتغال‌زایی در تمام ۳۴ ولایت کشور.',
    heroDescription:
      'ANWN is the sovereign national network where Afghan women find solidarity, practical livelihood skills, and a collective constitutional voice — building resilient community futures through educational hubs, craft cooperatives, and international legal advocacy.',
    exploreMandate: 'Explore Our Mandate',
    heroImageAlt: 'Four women leaders standing together',
    joinCoalition: 'Donate Now',
    partnerCta: 'Partner With Us',
    statProvinces: '34 Provinces',
    statProvincesSub: 'Verified Provincial Reach',
    statWomen: '15,000+',
    statWomenSub: 'Women & Girls Reached',
    statDirectAid: '89.2%',
    statDirectAidSub: 'Direct Program Capital',
    statAdvocates: '1,200+',
    statAdvocatesSub: 'Civic Guild Fellows',
    skipToContent: 'Skip to main content',
    menuLabel: 'Open navigation menu',
    navLabel: 'Primary navigation',
    navigationMenu: 'Navigation menu',
    closeMenu: 'Close navigation menu',
    searchLabel: 'Search',
    searchPlaceholder: 'Search programs, resources, stories…',
    languageSelection: 'Language selection',
    changeLanguage: 'Change language',
    currentPage: 'Current',
    callLabel: 'Call ANWN',
    emailLabel: 'Email ANWN',
    details: 'Details',
    explore: 'Explore',
    readMore: 'Read more',
    footerInitiatives: 'Initiatives',
    footerOrganization: 'Organization',
    footerDispatch: 'Solidarity Dispatch',
    footerAbout:
      'Advancing civic advocacy, constitutional rights, educational access, and grassroots leadership across provincial networks. Dignified, independent, and dedicated to sovereign equity.',
    newsletterPlaceholder: 'Enter institutional or personal email',
    newsletterSubmit: 'Subscribe to Solidarity Dispatch',
    newsletterNote: 'Low-volume dispatch archive. No tracking scripts.',
    newsletterSuccess: 'Subscription recorded in this browser (prototype). No email is sent.',
    footerSecurity: 'Security & Privacy Overview',
    footerReporting: 'Secure Reporting',
    footerGovernance: 'Data Governance',
    footerAccessibility: 'Accessibility Standards',
    copyright: '© {year} Afghanistan National Women’s Network (ANWN). All civic rights reserved.',
    translationNoticeTitle: 'This page is not fully translated yet',
    translationNoticeBody:
      'The sections below currently show English content while the translation is being prepared.',
    translationDismiss: 'Dismiss',
    initiativeAdvocacy: 'Legal Advocacy',
    initiativeEducation: 'Safe Education Hubs',
    initiativeLivelihoods: 'Livelihoods & Guilds',
    initiativeEmergency: 'Emergency Solidarity',
    initiativeDossiers: 'Human Rights Dossiers',
    orgMandate: 'Our Mandate',
    orgStories: 'Success Stories',
    orgPartners: 'Partners & Donors',
    orgCouncil: 'Governing Council',
    subWhoWeAre: 'Who We Are',
    subJourney: 'Our Journey (2016–2024)',
    subSuccessStories: 'Success Stories',
    subAllPrograms: 'All Civic Initiatives',
    subLeadership: 'Women in Leadership Fellowship',
    subDigitalLadder: '4-Level Digital Literacy Ladder',
    subLivelihoods: 'Track 2: Livelihood Models (M1–M8)',
    subAllNews: 'All Dispatches & News',
    subMilestones: 'Field Milestones & Events',
    subDossiers: 'Policy Dossiers',
    badgeVerified: 'Verified',
    badgeDoc10: 'Livelihood Models',
  },
  fa: {
    langName: 'دری',
    callUs: '+93 700 123 456',
    emailUs: 'info@anwn.af',
    brandName: 'شبکه ملی زنان افغانستان',
    brandTagline: 'شبکه ملی زنان افغانستان',
    brandSubTitle: 'شبکه ملی زنان افغانستان (ANWN)',
    navHome: 'صفحه اصلی',
    navAbout: 'درباره ما',
    navPrograms: 'برنامه‌ها',
    navNews: 'اخبار و رویدادها',
    navStories: 'داستان‌های موفقیت',
    navResources: 'اسناد و گزارش‌ها',
    navGallery: 'نگارخانه',
    navPartners: 'شرکا و حامیان',
    navContact: 'تماس با ما',
    donateBtn: 'کمک آنلاین',
    verifiedNgo: 'نهاد مستقل و غیردولتی مدنی',
    estdBadge: 'تأسیس: کابل ۱۳۹۵',
    heroTagline: 'تأسیس ۱۳۹۵ • حق‌خواهی و حاکمیت مدنی',
    heroDariTag: 'افغانستان اومن نیشنل نیتورک',
    heroTitle: 'توانمندسازی زنان، ساختن افغانستان قوی‌تر',
    heroSubtitleDari: 'همبستگی · توانمندی · پیشرفت — برنامه‌هایی برای زنان، به دست زنان افغانستان.',
    heroDescription:
      'ما زنان افغانستان را از طریق آموزش، رهبری، نوآوری، حق‌خواهی، اشتغال‌زایی خانگی و توسعه پایدار توانمند می‌سازیم — شبکه‌ای ملی و معتبر که در سراسر افغانستان صدای ایستادگی و امید است.',
    exploreMandate: 'مشاهده برنامه‌ها',
    heroImageAlt: 'چهار زن رهبر در کنار هم',
    joinCoalition: 'کمک آنلاین',
    partnerCta: 'همکاری با ما',
    statProvinces: '۳۴ ولایت',
    statProvincesSub: 'حضور و پوشش سراسری',
    statWomen: 'بیش از ۱۵٬۰۰۰',
    statWomenSub: 'زنان و دختران تحت پوشش',
    statDirectAid: '۸۹٫۲٪',
    statDirectAidSub: 'تخصیص مستقیم به برنامه‌ها',
    statAdvocates: 'بیش از ۱٬۲۰۰',
    statAdvocatesSub: 'رهبران و فعالان محلی',
    skipToContent: 'رفتن به محتوای اصلی',
    menuLabel: 'باز کردن منوی ناوبری',
    navLabel: 'ناوبری اصلی',
    navigationMenu: 'منوی ناوبری',
    closeMenu: 'بستن منوی ناوبری',
    searchLabel: 'جستجو',
    searchPlaceholder: 'جستجوی برنامه‌ها، اسناد و داستان‌ها…',
    languageSelection: 'انتخاب زبان',
    changeLanguage: 'تغییر زبان',
    currentPage: 'صفحه کنونی',
    callLabel: 'تماس با شبکه ملی زنان افغانستان',
    emailLabel: 'ایمیل به شبکه ملی زنان افغانستان',
    details: 'جزئیات',
    explore: 'بررسی',
    readMore: 'بیشتر بخوانید',
    footerInitiatives: 'ابتکارها',
    footerOrganization: 'سازمان',
    footerDispatch: 'پیام همبستگی',
    footerAbout:
      'پیشبرد دادخواهی مدنی، حقوق اساسی، دسترسی به آموزش و رهبری مردمی در سراسر شبکه‌های ولایتی. با کرامت، مستقل و متعهد به عدالت پایدار.',
    newsletterPlaceholder: 'ایمیل نهادی یا شخصی خود را وارد کنید',
    newsletterSubmit: 'عضویت در پیام همبستگی',
    newsletterNote: 'خبرنامه کم‌حجم؛ بدون اسکریپت ردیابی.',
    newsletterSuccess: 'عضویت در همین مرورگر ثبت شد (نمونه اولیه). ایمیلی ارسال نمی‌شود.',
    footerSecurity: 'نمای کلی امنیت و حریم خصوصی',
    footerReporting: 'گزارش‌دهی امن',
    footerGovernance: 'حاکمیت داده‌ها',
    footerAccessibility: 'استانداردهای دسترس‌پذیری',
    copyright: '© {year} شبکه ملی زنان افغانستان (ANWN). تمام حقوق مدنی محفوظ است.',
    translationNoticeTitle: 'این صفحه هنوز به دری ترجمه نشده است',
    translationNoticeBody:
      'بخش‌های زیر فعلاً به انگلیسی نمایش داده می‌شوند تا ترجمه کامل آماده شود. متن انگلیسی به عنوان مرجع باقی می‌ماند.',
    translationDismiss: 'بستن',
    initiativeAdvocacy: 'دادخواهی حقوقی',
    initiativeEducation: 'مراکز آموزش امن',
    initiativeLivelihoods: 'معیشت و اصناف',
    initiativeEmergency: 'همبستگی اضطراری',
    initiativeDossiers: 'اسناد حقوق بشری',
    orgMandate: 'ماندیت ما',
    orgStories: 'داستان‌های موفقیت',
    orgPartners: 'شرکا و حامیان',
    orgCouncil: 'شورای رهبری',
    subWhoWeAre: 'ما کی هستیم',
    subJourney: 'سفر ما (۲۰۱۶–۲۰۲۴)',
    subSuccessStories: 'داستان‌های موفقیت',
    subAllPrograms: 'همه ابتکارهای مدنی',
    subLeadership: 'فیلوشیپ رهبری زنان',
    subDigitalLadder: 'نردبان چهارسطحی سواد دیجیتال',
    subLivelihoods: 'مسیر ۲: مدل‌های معیشتی (M1–M8)',
    subAllNews: 'همه اخبار و گزارش‌ها',
    subMilestones: 'رویدادها و دستاوردهای میدانی',
    subDossiers: 'پرونده‌های سیاستی',
    badgeVerified: 'تأییدشده',
    badgeDoc10: 'مدل‌های معیشتی',
  },
  ps: {
    langName: 'پښتو',
    callUs: '+93 700 123 456',
    emailUs: 'info@anwn.af',
    brandName: 'د افغانستان د ښځو ملي شبکه',
    brandTagline: 'د افغانستان د ښځو ملي شبکه',
    brandSubTitle: 'د افغانستان د ښځو ملي شبکه (ANWN)',
    navHome: 'لومړی مخ',
    navAbout: 'زموږ په اړه',
    navPrograms: 'پروګرامونه',
    navNews: 'خبرونه او پېښې',
    navStories: 'بریالي کیسې',
    navResources: 'سرچینې او راپورونه',
    navGallery: 'انځورونه',
    navPartners: 'ملګري او تمویلونکي',
    navContact: 'اړیکه',
    donateBtn: 'مرسته وکړئ',
    verifiedNgo: 'خپلواک مدني بنسټ',
    estdBadge: 'تاسیس: کابل ۱۳۹۵',
    heroTagline: 'تاسیس ۱۳۹۵ • مدني حق غوښتنه او حاکمیت',
    heroDariTag: 'افغانستان اومن نیشنل نیتورک',
    heroTitle: 'د ښځو پیاوړتیا، د یو پیاوړي افغانستان جوړول',
    heroSubtitleDari: 'همږغې • پیاوړتیا • پرمختګ — د افغان ښځو لخوا د افغان ښځو لپاره.',
    heroDescription:
      'موږ د افغان ښځو د زده‌کړې، مشرتابه، نوښت، د حق غوښتنې او پایداره پراختیا له لارې هغوی پیاوړې کوو — یو باوري ملي بنسټ چې په ټول هیواد کې د ښځو د غږ او ځواکمنتیا ملاتړ کوي.',
    exploreMandate: 'پروګرامونه وګورئ',
    heroImageAlt: 'څلور مشرانې ښځې چې یوځای ولاړې دي',
    joinCoalition: 'مرسته وکړئ',
    partnerCta: 'زموږ سره ملګري شئ',
    statProvinces: '۳۴ ولایتونه',
    statProvincesSub: 'ملي شتون او پوښښ',
    statWomen: 'بیش از ۱۵٬۰۰۰',
    statWomenSub: 'ملاتړ شوې ښځې او نجونې',
    statDirectAid: '۸۹٫۲٪',
    statDirectAidSub: 'مستقیمه مرسته',
    statAdvocates: 'بیش از ۱٬۲۰۰',
    statAdvocatesSub: 'فعالانې او همکارانې',
    skipToContent: 'اصلي منځپانګې ته ورشئ',
    menuLabel: 'د لارښوونې مینو پرانیستل',
    navLabel: 'اصلي لارښوونه',
    navigationMenu: 'د لارښوونې مینو',
    closeMenu: 'د لارښوونې مینو بندول',
    searchLabel: 'لټون',
    searchPlaceholder: 'پروګرامونه، اسناد او کیسې ولټوئ…',
    languageSelection: 'د ژبې ټاکل',
    changeLanguage: 'ژبه بدله کړئ',
    currentPage: 'اوسنی مخ',
    callLabel: 'له افغانستان د ښځو ملي شبکې سره اړیکه',
    emailLabel: 'افغانستان د ښځو ملي شبکې ته بریښنالیک',
    details: 'تفصیلات',
    explore: 'وګورئ',
    readMore: 'نور ولولئ',
    footerInitiatives: 'نوښتونه',
    footerOrganization: 'سازمان',
    footerDispatch: 'د همغږۍ خبرپاڼه',
    footerAbout:
      'د مدني حق غوښتنې، اساسي حقونو، زده‌کړې ته لاسرسي او خلکو مشرتابه پرمخ وړل — په کرامت، خپلواکۍ او پایدار عدالت ته ژمن.',
    newsletterPlaceholder: 'خپل بریښنالیک ولیکئ',
    newsletterSubmit: 'د همغږۍ خبرپاڼې ته ګډون',
    newsletterNote: 'لږ خبرونه، پرته له تعقیبي سکریپټونو.',
    newsletterSuccess: 'ګډون په همدې براوزر کې ثبت شو (نمونه). بریښنالیک نه لېږل کېږي.',
    footerSecurity: 'د امنیت او محرمیت لنډیز',
    footerReporting: 'خوندي راپور ورکول',
    footerGovernance: 'د معلوماتو مدیریت',
    footerAccessibility: 'د لاسرسي معیارونه',
    copyright: '© {year} د افغانستان د ښځو ملي شبکه (ANWN). ټول مدني حقوق خوندي دي.',
    translationNoticeTitle: 'دا مخ لا تر اوسه پښتو ته نه دی ژباړل شوی',
    translationNoticeBody:
      'لاندې برخې اوس مهال په انګلیسي ښودل کېږي تر څو بشپړه ژباړه چمتو شي. انګلیسي متن مرجع دی.',
    translationDismiss: 'بندول',
    initiativeAdvocacy: 'حقوقي حق غوښتنه',
    initiativeEducation: 'خوندي زده‌کړیز مرکزونه',
    initiativeLivelihoods: 'معیشت او اصناف',
    initiativeEmergency: 'بیړنۍ همغږي',
    initiativeDossiers: 'د بشري حقونو اسناد',
    orgMandate: 'زموږ ماموریت',
    orgStories: 'بریالۍ کیسې',
    orgPartners: 'ملګري او تمویلونکي',
    orgCouncil: 'مشرهتي شورا',
    subWhoWeAre: 'موږ څوک یو',
    subJourney: 'زموږ سفر (۲۰۱۶–۲۰۲۴)',
    subSuccessStories: 'بریالۍ کیسې',
    subAllPrograms: 'ټول مدني نوښتونه',
    subLeadership: 'د ښځو مشرتابه فیلوشیپ',
    subDigitalLadder: 'څلور پوړیزه ډیجیټل زده‌کړه',
    subLivelihoods: 'لار ۲: معیشتي ماډلونه (M1–M8)',
    subAllNews: 'ټول خبرونه او راپورونه',
    subMilestones: 'میداني پېښې او لاسته راوړنې',
    subDossiers: 'سیاسي دوسیه‌ګانې',
    badgeVerified: 'تایید شوی',
    badgeDoc10: 'معیشتي ماډلونه',
  },
};
