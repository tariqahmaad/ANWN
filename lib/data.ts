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
  category: 'leadership' | 'economic' | 'education' | 'policy' | 'marketing';
  categoryLabel: string;
  badge: string;
  stats: string;
  statsIcon: string;
  description: string;
  location: string;
  image: string;
  details: {
    curriculum: string[];
    cohorts: string;
    impactSummary: string;
  };
}

export interface NewsItem {
  id: string;
  category: string;
  date: string;
  title: string;
  summary: string;
  fullText: string;
  readTime: string;
}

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
    bio: 'Civil rights advocate with 14+ years directing provincial development programs and international civic dialogue.',
    email: 'h.ahmadi@anwn.af',
    credentials: ['M.A. Public Administration, Kabul University', 'Fellow, International Human Rights Consortium 2019', 'UN Women Civil Society Advisory Group 2021-2023'],
  },
  {
    id: 'dr-zarghona-rasouli',
    name: 'Dr. Zarghona Rasouli',
    title: 'Director of Education',
    role: 'Education Wing',
    wing: 'Education Wing',
    location: 'Balkh & North',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBizXGAeKpBimEw3O7PPYaeKZhy70W-ETtfOH0b_N3RfsB-1Gb_uP0Eg10_Os-JQPX9B5QaODvVkXXtyXwb1MwsccexxSHSQJ0yzj90C-Y8BXFy9Q149Ko0GEaK-uZkUDKaeMVxnwcXtuwci9vkLH29IJXF_ZK_FYpVJ6X-CS7ZcTOkgmdsNc_t0wUChy1ZCA4Qa8BNAIMCYee5AlHD9xIxYy5OwIW4LPRHZxst3pj-qELYB6nvRuZJ',
    bio: "Former university dean spearheading decentralized digital literacy curriculum and underground girls' secondary learning hubs.",
    email: 'z.rasouli@anwn.af',
    credentials: ['Ph.D. Education Curricula, Tehran University', 'Former Dean of Education, Balkh University', 'Co-Founder of clandestine digital schooling initiative with 2,400 students'],
  },
  {
    id: 'fatima-samadi',
    name: 'Fatima Samadi, LL.M.',
    title: 'Head of International Advocacy',
    role: 'Global Advocacy',
    wing: 'Global Advocacy',
    location: 'Geneva & Kabul',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCqMcXIHeyntkxjnyQJC2mMqisO8AFQ51Rj3yKu_3Ab2qspSAEoHTn4xHsCaCrUGVslT-QHYtKjgIIrRquyPAGiFZVvU5yr71jS3SZlW9N0bsvUgN9kuTEXQVEMg30Ulrw7KUTWAq-Yky2wpu_3k8RLjwGTGWnB9UYJ5elyWUJvYZ9xMVkoOnADkDXMSRqLkRFFIoWIavs-JAuxl4kdOMGp39l8KKicr14Z7n-Bace3gBRRmzM6yDjm',
    bio: 'International human rights jurist representing Afghan civil society before the UN Human Rights Council and European bodies.',
    email: 'f.samadi@anwn.af',
    credentials: ['LL.M. International Law, Geneva Academy', 'Admitted to Afghan Independent Bar Association', 'Special Consultant on CEDAW and Gender Apartheid treaties'],
  },
  {
    id: 'nasrin-stanikzai',
    name: 'Nasrin Stanikzai',
    title: 'Provincial Operations Coordinator',
    role: 'Field Logistics',
    wing: 'Field Logistics',
    location: 'Herat & South',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDKllSRQDE8dfYc62xqodSJgjc5YDckvAbPuh_QRx1jCUs5sOm_6HdX3K7Bc4s8CFGlX2MCuiljlMnYAs-SfoBDCsHL1DVaIG7wNiU13xGpJ_LEr2vn2Ee8fvDjh8RKvb7f6fY2E5YPFk5RgB-hnl2YzZ4-zYtig-6SG-BEMU02eNcoc7Ek4drtVVdJqCJS2e5Kehfb8pHz2Nxgx6SsWJ0LcRfqpRd9StTshm2WRFzKiY_a4RqKj0r5',
    bio: 'Logistics specialist managing secure mutual-aid distribution, remote teacher stipends, and medical emergency relief in 34 provinces.',
    email: 'n.stanikzai@anwn.af',
    credentials: ['B.Sc. Civil Engineering & Supply Chain Management', 'Lead coordinator of discreet overland humanitarian convoys', 'Emergency disaster response veteran in western provinces'],
  },
];

export const PROGRAMS_DATA: Program[] = [
  {
    id: 'women-in-leadership',
    title: 'Women in Leadership',
    titleDari: 'رهبری، مدیریت و حاکمیت مدنی زنان',
    category: 'leadership',
    categoryLabel: 'Civic Governance',
    badge: 'Cohort V Active',
    stats: '1,200+ Fellows',
    statsIcon: 'verified_user',
    description:
      'Building confident leaders and equipping women to take active roles in strategic decision-making, institutional negotiation, and public policy advocacy.',
    location: 'Kabul & Regional Hubs',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBQNrKlORb1qpje4NGAEZwI83DVRTLewcZmPrjog66znXQOSPEZdsI1Zytk2fPZq00UVHuA8ko5wHEUih3_7Evqy8WFGfiSmmm-tJllEj2DKByMQMCwDR0NCA4BMg0xouBEwCv3l7akozOZwx4yLIPomN3YeKGFijL33QaEVqenXrdVB36Ef8dsbGLzCgAOmDxm6N97kLrbI5Rc6EZcVnHMbdBPqwlhY2CwU1PUHK93nP4PthMYSZ9q',
    details: {
      curriculum: [
        'Institutional Governance & Civic Law',
        'Consensus Building in Conflict Zones',
        'International Human Rights Frameworks',
        'Strategic Communications & Public Diplomacy',
      ],
      cohorts: 'Bi-annual 6-month intensive fellowship with mentorship pairings',
      impactSummary: '1,200+ graduated fellows currently operating autonomous civic pods across all 34 provinces.',
    },
  },
  {
    id: 'training-capacity-building',
    title: 'Training & Capacity Building',
    titleDari: 'ارتقای ظرفیت، تکنالوژی و سواد دیجیتل',
    category: 'education',
    categoryLabel: 'Digital Skills & Literacy',
    badge: 'Modular Cohort',
    stats: '4,800+ Trained',
    statsIcon: 'school',
    description:
      'Providing skills development, resilient remote education pathways, vocational mentorship, and micro-grant opportunities for emerging female specialists.',
    location: 'Online & Distributed',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA3Jn4ECdROibavFHMavhvbgJBcsrtIf4XfiB6VHDonfPM00zsGZU-KvEfuDPugUuZpbCGrHFOPFeKq19Z6O3nBi50DABuKBJ14n7AeFOhW-SQTwdrLGMUewsW4iWzN4kpYNcZfCgrhSylnLKOLbKDKXU-LM4zb3No-_8IVcXl9Pw8E-KuZz2pVfwfVewpOk2icEECg5Br9pzqOAMfAWxmn5DYFJJ4lxMJDD1yZpunnomS6Y9Edl3NF',
    details: {
      curriculum: [
        'Full-Stack Web Development & Python',
        'Encrypted Remote Data Processing & GIS',
        'Health Informatics & Telemedicine Assistance',
        'English for Academic and Professional Careers',
      ],
      cohorts: 'Continuous rolling 12-week virtual classes with local peer tutoring hubs',
      impactSummary: 'Over 4,800 young women certified with international accredited micro-credentials.',
    },
  },
  {
    id: 'advocacy-policy',
    title: 'Advocacy & Policy',
    titleDari: 'دادخواهی، حقوق بین‌الملل و سیاست‌گذاری',
    category: 'policy',
    categoryLabel: 'Human Rights Defense',
    badge: 'International Forum',
    stats: '85+ Submissions',
    statsIcon: 'article',
    description:
      'Advocating for fundamental rights, influencing policies for gender equity, and coordinating with diplomatic delegations on humanitarian protections.',
    location: 'UN & Civil Mandates',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBqDNaXIIH6i53Qpu2S_Mehbs2fadxF6RT5az-4xxyi2c0jLjzYH1uY5NhppaIfc7BqXncXDIDlVcgsULE9fSo8LPe0jKKcYIla_8iT-mrAmOIL2mgdhPGuRnLokVeguB6jLwSYIWML1bE2Eb7hoYi8O21evcG_UHfPmh8mTFoeSWM0JOQUZVp56HP2mF4mPJN_R5gzWVsOH28acSRcNFnMNRELXdFJbGMjWK1fKlu4U6PeA2p_1B42',
    details: {
      curriculum: [
        'Dossier Preparation for UN Special Procedures',
        'Legal Documentation of Gender Apartheid',
        'Civil Defense for Imprisoned Educators',
        'Universal Periodic Review Stakeholder Reports',
      ],
      cohorts: 'Permanent legal standing council and emergency response rapid team',
      impactSummary: '85+ formal legal submissions accepted by UN committees, CEDAW, and the ICC.',
    },
  },
  {
    id: 'economic-empowerment',
    title: 'Economic Empowerment & Job Creation',
    titleDari: 'د مېرمنو لپاره اشتغالزايي او لاسي صنایع',
    category: 'economic',
    categoryLabel: 'د مېرمنو لپاره اشتغالزايي',
    badge: 'Enterprise Network',
    stats: '4,200+ Jobs',
    statsIcon: 'work',
    description:
      'Supporting women to build sustainable self-reliance and economic independence through cooperative guilds, craft hubs, and digital freelance income.',
    location: 'Provincial Guilds',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuADS5H9_dwlw7cCqF-HPgW00mcA7L6RYbyBUihXJ6H9LsJWdT5FvK59ITvo9ry5Xq1lea51Vy_GveRwT4LpWkdAo95FZgW8fD_rsXKzIXNAs3R0uRwgQqVb8dy7bvi5DCCkkt5GntBCU0f5h1oC4vA8UZesXPD3MkyJQu7sbTcIn7avIegFjrj_v2jOXErECiGGXhTNopGqLMOxJNqtgJ5ELLPN9Kz09yeeOX1Y2if5Whqh9bkh7H9r',
    details: {
      curriculum: [
        'Cooperative Guild Management & Fair Wages',
        'Silk, Wool & Cotton Traditional Loom Preservation',
        'Saffron & Dried Fruit Processing Standardization',
        'Cross-Border Digital Payment Infrastructure',
      ],
      cohorts: '36 artisan guilds active with revolving zero-interest solidarity credit funds',
      impactSummary: 'Over 4,200 steady home-based jobs sustaining families across 18 rural provinces.',
    },
  },
  {
    id: 'business-marketing-access',
    title: 'Business Marketing & Access',
    titleDari: 'بازاریابي د سوداګرۍ لپاره',
    category: 'marketing',
    categoryLabel: 'بازاریابي د سوداګرۍ لپاره',
    badge: 'Export Catalogs',
    stats: '1,800+ Market Links',
    statsIcon: 'travel_explore',
    description:
      'Facilitating domestic and cross-border trade linkages, e-commerce catalog inclusion, packaging innovation, and buyer matchmaking for women entrepreneurs.',
    location: 'Regional & Global Trade',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDAwuGYSyuz8NZznL6pyAL-CW3HEMm7CT4MvkhEnZ79IuekOCQlT2kawbpmhWFl3ZpGE0aoKiyWhX2bg2xONy5mzUlDfY4BI3DRTSspwg5qgiTz9GQJMWLHkd4bwzAxZ5ZELcoHj1mJM5_dEV0R8jpnYrTO1ZPRN9f_p7N-6X6hi6vp-Dgb4JhvBY_CZT-KOXHVTS4quvq_kPjKNJ3NNHReZih42q7QuP6q6vKs0MjbvUvNnYQq2YS8',
    details: {
      curriculum: [
        'Export Compliance & Phyto-Sanitary Standards',
        'High-End Product Photography & Cataloging',
        'Global Fair Trade Certification Channels',
        'Direct-to-Consumer International Freight',
      ],
      cohorts: 'Year-round export showcase exhibitions with diaspora distributor networks',
      impactSummary: 'Over $1.4M in cumulative exports generated for Afghan craftswomen since 2022.',
    },
  },
  {
    id: 'research-publications',
    title: 'Research & Publications',
    titleDari: 'څېړنې، علمي ارشیف او خپرونې',
    category: 'policy',
    categoryLabel: 'Empirical Research',
    badge: 'Independent Data',
    stats: '42 Publications',
    statsIcon: 'verified',
    description:
      'Conducting rigorous ground research and sharing validated knowledge to inform national policy dialogues, humanitarian metrics, and civic archives.',
    location: 'Quarterly Dossiers',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBkyqyf27AbjoRr8mmE69lmopVysIdxBMcYOubA_G8tF_cL-IU3zvBZBog7TP4nybn0r0ENfUtr50DtR8v_2EXlpIBMo7imVUtoOCYz4lQKF9QlximDXiBeK-Hw6jjAuL7lYAmsmRI8xhI7EeoB0z3gdPu7S3ZnlJXGMOdlW1DP_s62d6cOn2tAtq2EOYyV5fHwdvB01nd3MsX_bDJxou3hdrc-Nh3GHyz-I57ZZ6IsFSxI1Ap7WRXT',
    details: {
      curriculum: [
        'Anonymized Provincial Household Surveys',
        'Tracking Educational Exclusion Trends',
        'Socioeconomic Impact of Prohibitory Decrees',
        'Oral History Archives of Afghan Women Leaders',
      ],
      cohorts: 'Quarterly policy briefs distributed to 140+ diplomatic and academic partners',
      impactSummary: '42 published peer-reviewed whitepapers referenced in UN Security Council briefings.',
    },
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
  },
  {
    id: 'graduation-450-fellows',
    category: 'Field Milestone',
    date: 'Nov 12, 2024',
    title: 'Graduation of 450 Virtual Fellows in Health Informatics',
    summary:
      'Celebrating our eighth cohort of young women across Herat and Kabul completing rigorous healthcare data certification programs.',
    fullText:
      'In a secure encrypted ceremony connecting over twenty provincial hubs, 450 Afghan women successfully completed their nine-month specialization in Health Data Analysis and Remote Clinical Informatics. Graduates will now assist decentralized medical networks providing telemedicine consults to mothers and young children in underserved rural valleys.',
    readTime: '4 min read',
  },
  {
    id: 'winter-emergency-aid',
    category: 'Solidarity Action',
    date: 'Dec 04, 2024',
    title: 'Launch of the Winter Emergency Food & Heating Mutual Aid',
    summary:
      'Coordinated provincial logistics providing discrete fuel vouchers and staple foodstuffs to female-headed households in high-altitude communities.',
    fullText:
      'As freezing temperatures grip the central highlands and northeastern valleys, ANWN mobilized $120,000 in direct emergency solidarity grants. Working through discreet local elders and women cooperative heads, coal heating vouchers, flour sacks, and cooking oil packages have been transferred to over 1,800 families with zero intermediary deduction.',
    readTime: '5 min read',
  },
];

export const TRANSLATIONS = {
  en: {
    langName: 'English',
    callUs: '+93 700 123 456',
    emailUs: 'info@anwn.af',
    brandName: 'ANWN',
    brandTagline: 'افغانستان اومن نیشنل نیتورک',
    navHome: 'Home',
    navAbout: 'About Us',
    navPrograms: 'Programs',
    navNews: 'News & Events',
    navResources: 'Resources',
    navGallery: 'Gallery',
    navContact: 'Contact',
    donateBtn: 'Donate Now',
    verifiedNgo: 'Registered Non-Governmental Entity',
    estdBadge: 'Estd. Kabul 2016',
    heroTagline: 'EST. 2016 • SOVEREIGN ADVOCACY',
    heroDariTag: 'افغانستان اومن نیشنل نیتورک',
    heroTitle: 'Empowering Women, Building a Stronger Afghanistan',
    heroSubtitleDari: 'همبستگی، توانمندی، پیشرفت — از طریق رهبری، آموزش پایدار و مشارکت دادخواهانه در تمام ۳۴ ولایت کشور.',
    heroDescription:
      'ANWN works indefatigably to advance constitutional rights, grassroots leadership, and economic agency across Afghanistan through community hubs, protective civil guilds, and provincial educational outreach.',
    exploreMandate: 'Explore Our Mandate',
    joinCoalition: 'Join Coalition',
    statProvinces: '34 Provinces',
    statProvincesSub: 'Grassroots Presence',
    statWomen: '15,000+',
    statWomenSub: 'Women Supported',
  },
  fa: {
    langName: 'دری',
    callUs: '+93 700 123 456',
    emailUs: 'info@anwn.af',
    brandName: 'ANWN',
    brandTagline: 'افغانستان اومن نیشنل نیتورک',
    navHome: 'صفحه اصلی',
    navAbout: 'درباره ما',
    navPrograms: 'برنامه‌ها',
    navNews: 'اخبار و رویدادها',
    navResources: 'منابع و اسناد',
    navGallery: 'گالری',
    navContact: 'تماس با ما',
    donateBtn: 'کمک و همبستگی',
    verifiedNgo: 'نهاد مستقل و ثبت‌شده جامعه مدنی',
    estdBadge: 'تأسیس: کابل ۱۳۹۵ / 2016',
    heroTagline: 'تأسیس ۲۰۱۶ • دادخواهی مستقل و حاکمیت ملی',
    heroDariTag: 'افغانستان اومن نیشنل نیتورک',
    heroTitle: 'توانمندسازی زنان، ساختن افغانستانی پایدار و مقتدر',
    heroSubtitleDari: 'همبستگی، توانمندی، پیشرفت — از طریق رهبری، آموزش پایدار و مشارکت دادخواهانه در تمام ۳۴ ولایت کشور.',
    heroDescription:
      'شبکه ملی زنان افغانستان به گونه خستگی‌ناپذیر در راستای پاسداری از حقوق اساسی، رهبری نسل جوان، و توانمندسازی اقتصادی زنان در سراسر ۳۴ ولایت افغانستان فعالیت می‌کند.',
    exploreMandate: 'بررسی اهداف و اصول',
    joinCoalition: 'پیوستن به ائتلاف',
    statProvinces: '۳۴ ولایت',
    statProvincesSub: 'حضور همه‌شمول در جامعه',
    statWomen: '۱۵,۰۰۰+',
    statWomenSub: 'بانوی مستفید شده',
  },
  ps: {
    langName: 'پښتو',
    callUs: '+93 700 123 456',
    emailUs: 'info@anwn.af',
    brandName: 'ANWN',
    brandTagline: 'افغانستان اومن نیشنل نیتورک',
    navHome: 'کورپاڼه',
    navAbout: 'زموږ په اړه',
    navPrograms: 'پروګرامونه',
    navNews: 'خبرونه او پېښې',
    navResources: 'سرچینې او اسناد',
    navGallery: 'انځورونه',
    navContact: 'اړیکه',
    donateBtn: 'مرسته وکړئ',
    verifiedNgo: 'ثبت شوی مدني او خپلواک بنسټ',
    estdBadge: 'تاسیس: کابل ۱۳۹۵ / 2016',
    heroTagline: 'تاسیس ۲۰۱۶ • سوکالي او خپلواکه دادخواهي',
    heroDariTag: 'افغانستان اومن نیشنل نیتورک',
    heroTitle: 'د ښځو ځواکمنتیا، د یوه سوکاله او پیاوړي افغانستان جوړول',
    heroSubtitleDari: 'یوځای، موږ بریا ته رسیږو. په ګډه، موږ د سبا روښانه راتلونکی جوړوو.',
    heroDescription:
      'افغانستان اومن نیشنل نیتورک د هېواد په ۳۴ ولایتونو کې د بنسټیزو حقونو، زده‌کړو، او د خپلو لاسي صنایعو او کاري وړتیاوو د لوړولو لپاره بې‌سارې هڅې کوي.',
    exploreMandate: 'زموږ موخې وګورئ',
    joinCoalition: 'له موږ سره یوځای شئ',
    statProvinces: '۳۴ ولایتونه',
    statProvincesSub: 'ولایتي شتون او ملاتړ',
    statWomen: '۱۵,۰۰۰+',
    statWomenSub: 'ملاتړ شوې میرمنې',
  },
};
