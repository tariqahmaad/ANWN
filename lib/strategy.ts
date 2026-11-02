/**
 * ANWN Core Strategic Directives — single source of truth.
 * Covers: (1) Hybrid Training Delivery, (2) Our Goal narrative,
 * (3) Security & Privacy Overview, (4) Donor Value Alignment.
 */

export type Locale = 'en' | 'fa' | 'ps';

/* ------------------------------------------------------------------ */
/* 1. HYBRID TRAINING DELIVERY ARCHITECTURE (34 Provinces)             */
/* ------------------------------------------------------------------ */

export interface DeliveryCriterion {
  icon: string;
  title: string;
  detail: string;
}

export interface DeliveryMode {
  id: 'online' | 'in-person';
  label: string;
  labelDari: string;
  tagline: string;
  taglineDari: string;
  audience: string;
  threshold: string;
  channels: string[];
  offerings: string[];
  criteria: DeliveryCriterion[];
  models: string;
  safetyNote: string;
}

export const HYBRID_DELIVERY_MODES: DeliveryMode[] = [
  {
    id: 'online',
    label: 'Online Delivery',
    labelDari: 'آموزش آنلاین و مجازی',
    tagline: 'Virtual skill-building for connected urban participants',
    taglineDari: 'مهارت‌آموزی مجازی برای اشتراک‌کنندگان شهری دارای انترنت',
    audience: 'Urban and peri-urban women & girls with an active computer or smartphone and internet access (even intermittent).',
    threshold: 'Eligibility: ≥2G connectivity at least 3 days/week + personal or shared device + Level-2 digital-safety clearance.',
    channels: [
      'Telegram-based cohorts + low-bandwidth voice-note lessons',
      'Live discrete Jitsi / virtual workshop rooms',
      'Download-when-live task bundles + offline USB / printed workbooks',
      'Encrypted homework submission + peer review circles',
    ],
    offerings: [
      'Virtual skill-building cohorts (freelancing, design, translation, virtual assistance)',
      '4-Level Digital Literacy Ladder (L1–L4)',
      'Professional workshops: CV clinics, client communication, micro-BPO simulations',
      'Online tutoring collectives & educator stipend tracks',
    ],
    criteria: [
      { icon: 'devices', title: 'Device + connectivity', detail: 'Active computer or smartphone with internet — intermittent 2G+ accepted via async-first design.' },
      { icon: 'school', title: 'Content fit', detail: 'Digital literacy, professional workshops, remote-work readiness (M1, M4, M5, M7).' },
      { icon: 'group', title: 'Participant profile', detail: 'Urban learners, students, former civil servants able to join virtual rooms discreetly.' },
      { icon: 'shield', title: 'Safety routing', detail: 'Pseudonyms, E2E-encrypted channels, quick-exit habits; high-risk tutoring runs discreet-only.' },
    ],
    models: 'Primary Track 2 models: M1 · M4 · M5 · M7',
    safetyNote: 'Online exposure managed via pseudonyms, aliases, and encrypted channels. High-risk content (M5 tutoring) requires discreet-delivery protocol.',
  },
  {
    id: 'in-person',
    label: 'In-Person Delivery',
    labelDari: 'آموزش حضوری و میدانی',
    tagline: 'Localized field workshops for remote, offline communities',
    taglineDari: 'کارگاه‌های میدانی برای مناطق دورافتاده بدون انترنت',
    audience: 'Women in remote, low-connectivity or blackout areas lacking reliable internet or facing strict mobility limits.',
    threshold: 'Eligibility: <2G / blackout zone OR no personal device + endorsement by village shura / women guild for a safe venue.',
    channels: [
      'Rotating private homes & courtyard rooms by street',
      'Village elder shura–endorsed cooperative hubs',
      'Printed offline workbooks + Kiwix / solar learning kits',
      'Starter toolkits delivered by discreet logistics partners',
    ],
    offerings: [
      'Localized field workshops led by community-level trainers',
      'Offline resources: printed curricula, hygiene & costing guides, design templates',
      'Home production cooperatives (tailoring, food processing, school uniforms)',
      'Handicraft apprenticeships (M6) + rural agro-enterprise kits (M8)',
    ],
    criteria: [
      { icon: 'wifi_off', title: 'No-connectivity first', detail: 'Fully offline-capable: zero cloud dependency; coordination by verbal shura + paper ledgers.' },
      { icon: 'groups', title: 'Content fit', detail: 'Hands-on trades, cooperative governance, agro-husbandry (M3, M6, M8 + M2 collection).' },
      { icon: 'location_on', title: 'Participant profile', detail: 'Rural & high-restriction districts; mothers, artisans, farm households.' },
      { icon: 'verified_user', title: 'Safety routing', detail: 'Safest offline profiles — community-protected, culturally traditional practice cover.' },
    ],
    models: 'Primary Track 2 models: M2 (collection) · M3 · M6 · M8',
    safetyNote: 'Safest delivery class. No digital footprint by default; producers aggregated anonymously under the ANWN brand.',
  },
];

export interface RoutingRule {
  signal: string;
  online: string;
  inPerson: string;
}

export const HYBRID_ROUTING_MATRIX: RoutingRule[] = [
  { signal: 'Connectivity ≥ 2G, 3+ days/week', online: 'Enroll directly', inPerson: 'Optional workbook supplement' },
  { signal: 'Connectivity < 2G / blackout', online: 'USB + audio-only catch-up when live', inPerson: 'Default route — full offline track' },
  { signal: 'Has computer / smartphone', online: 'Full virtual classroom', inPerson: 'Shared solar-kit station if available' },
  { signal: 'No personal device', online: 'Not eligible until kit issued', inPerson: 'Eligible — paper + toolkit track' },
  { signal: 'Needs income in < 3 months', online: 'M4 micro-work / M5 tutoring', inPerson: 'M3 cooperative / M6 piece-rate' },
  { signal: 'High surveillance / containment', online: 'Discreet E2E-only + pseudonym', inPerson: 'Preferred — rotating homes, verbal coordination' },
];

export const HYBRID_PROVINCE_COVERAGE = {
  total: 34,
  onlineHubs: 'Kabul, Herat, Balkh, Nangarhar + diaspora virtual rooms',
  offlinePods: '362 safe learning pods & cooperative cells across 5 geographic zones',
  principle: 'Every province is served by at least one route — urban learners online, remote learners offline — with printed/USB bridges so no cohort is stranded by a shutdown.',
};

/* ------------------------------------------------------------------ */
/* 2. CORE MISSION & "OUR GOAL" ARCHITECTURE                           */
/* ------------------------------------------------------------------ */

export const OUR_GOAL_COPY: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    whyTitle: string;
    whyBody: string;
    heroBanner: string;
    heroSub: string;
    pitchBullets: string[];
    pillars: { icon: string; label: string; detail: string }[];
  }
> = {
  en: {
    eyebrow: 'Our Goal — Why We Started',
    title: 'Her skill. Her income. Her future — in all 34 provinces.',
    whyTitle: 'Why did we start this initiative?',
    whyBody:
      'Because when Afghan women are denied classrooms, incomes, and public voice, entire communities lose their future. ANWN exists to restore what was taken: practical skills, sustainable income, and collective dignity — advancing women\u2019s socioeconomic standing, deepening their capabilities, and building self-reliance that no decree can revoke. Woman by woman, province by province.',
    heroBanner: 'Empowering Women, Building a Stronger Afghanistan.',
    heroSub: 'Solidarity · Capability · Self-Reliance — practical training, home livelihoods, and a collective voice across all 34 provinces.',
    pitchBullets: [
      'Socioeconomic advancement: direct income into women\u2019s hands via 8 vetted livelihood models (M1–M8), with 98% household retention.',
      'Capability enhancement: a 4-level digital ladder + field guilds that turn barred students into earners in 1–6 months.',
      'Sustainable self-reliance: cooperatives, toolkits, and diaspora buyer pipelines — not one-off aid, but durable earning power.',
    ],
    pillars: [
      { icon: 'payments', label: 'Economic self-reliance', detail: '$380K+ into female-led households; wages paid directly via mobile rails.' },
      { icon: 'school', label: 'Capability, not charity', detail: '4,800+ women certified; 42% now earning remote income.' },
      { icon: 'diversity_1', label: 'Collective dignity', detail: '1,200+ civic fellows leading autonomous pods in every province.' },
    ],
  },
  fa: {
    eyebrow: 'هدف ما — چرا آغاز کردیم',
    title: 'مهارت او. درآمد او. آینده او — در هر ۳۴ ولایت کشور.',
    whyTitle: 'چرا این ابتکار را آغاز کردیم؟',
    whyBody:
      'زیرا وقتی زنان افغان از آموزش، درآمد و صدای اجتماعی محروم می‌شوند، آیندهٔ کل جامعه به خطر می‌افتد. شبکهٔ ملی زنان افغانستان برای بازگرداندن آنچه گرفته شده است می‌کوشد: مهارت‌های عملی، ارتقای جایگاه اجتماعی–اقتصادی زنان، توانمندسازی پایدار و خودکفایی که هیچ فرمانی نتواند آن را پس بگیرد — زن به زن، ولایت به ولایت.',
    heroBanner: 'توانمندسازی زنان، ساختن افغانستانی قوی‌تر.',
    heroSub: 'همبستگی · توانمندی · خودکفایی — آموزش عملی، اشتغال خانگی و صدای جمعی در هر ۳۴ ولایت.',
    pitchBullets: [
      'پیشرفت اجتماعی–اقتصادی: درآمد مستقیم به دست زنان از طریق ۸ مدل معیشتی (M1–M8) با ۹۸٪ ماندگاری در خانواده.',
      'ارتقای توانمندی: نردبان چهارسطحی دیجیتال و اصناف میدانی که دانشجویان محروم را در ۱ تا ۶ ماه به درآمد می‌رساند.',
      'خودکفایی پایدار: تعاونی‌ها، بسته‌های ابزاری و بازار دیاسپورا — نه کمک مقطعی، بلکه قدرت درآمدزایی ماندگار.',
    ],
    pillars: [
      { icon: 'payments', label: 'خودکفایی اقتصادی', detail: 'بیش از ۳۸۰ هزار دالر به خانواده‌های زن‌سرپرست؛ پرداخت مستقیم موبایلی.' },
      { icon: 'school', label: 'توانمندی، نه صدقه', detail: 'بیش از ۴٬۸۰۰ زن گواهی گرفتند؛ ۴۲٪ اکنون درآمد آنلاین دارند.' },
      { icon: 'diversity_1', label: 'کرامت جمعی', detail: 'بیش از ۱٬۲۰۰ فعال مدنی در هسته‌های مستقل هر ولایت.' },
    ],
  },
  ps: {
    eyebrow: 'زموږ هدف — ولې مو پیل کړ',
    title: 'د هغې مهارت. د هغې عاید. د هغې راتلونکی — په ټولو ۳۴ ولایتونو کې.',
    whyTitle: 'ولې موږ دا نوښت پیل کړ؟',
    whyBody:
      'ځکه چې کله افغان ښځې له زده‌کړې، عاید او ټولنیز غږ څخه بې‌برخې شي، د ټولې ټولنې راتلونکی له خطر سره مخ کېږي. د افغانستان د ښځو ملي شبکه د هغه څه د بېرته ترلاسه کولو لپاره کار کوي چې اخیستل شوي دي: عملي مهارتونه، د ښځو ټولنیز–اقتصادي پرمختګ، وړتیاوې او داسې ځان‌بسیاینه چې هېڅ فرمان یې نشي اخیستی — ښځه په ښځه، ولایت په ولایت.',
    heroBanner: 'د ښځو پیاوړتیا، د پیاوړي افغانستان جوړول.',
    heroSub: 'همږغي · وړتیا · ځان‌بسیاینه — عملي روزنه، کورني کاروبارونه او ګډ غږ په ټولو ۳۴ ولایتونو کې.',
    pitchBullets: [
      'ټولنیز–اقتصادي پرمختګ: د ۸ معیشتي ماډلونو (M1–M8) له لارې مستقیم عاید د ښځو لاس ته، ۹۸٪ په کورنیو کې پاتې کېږي.',
      'د وړتیا لوړول: څلور پوړیزه ډیجیټل زینه او میداني اصناف چې بې‌برخې زده‌کوونکې په ۱–۶ میاشتو کې عاید ته رسوي.',
      'پایداره ځان‌بسیاینه: تعاوني‌ګانې، د وسایلو کڅوړې او د دیاسپورا بازارونه — نه یو ځل مرسته، بلکې تلپاتې عایدځواک.',
    ],
    pillars: [
      { icon: 'payments', label: 'اقتصادي ځان‌بسیاینه', detail: '۳۸۰ زره ډالرو څخه زیات ښځو په مشرۍ کورنیو ته؛ مستقیم موبایل تادیات.' },
      { icon: 'school', label: 'وړتیا، نه خیرات', detail: '۴٬۸۰۰+ ښځو سندونه ترلاسه کړل؛ ۴۲٪ اوس آنلاین عاید لري.' },
      { icon: 'diversity_1', label: 'ټولنیز عزت', detail: '۱٬۲۰۰+ مدني فعالانې په هر ولایت کې په خپلواکو ګروپونو کې.' },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* 3. TRUST & DIGITAL SECURITY DISCLOSURE (donor-facing)               */
/* ------------------------------------------------------------------ */

export interface SecurityProtocol {
  icon: string;
  title: string;
  detail: string;
}

export const SECURITY_PROTOCOLS: SecurityProtocol[] = [
  {
    icon: 'lock',
    title: 'TLS transport encryption + encrypted at rest',
    detail: 'All web, donation-pledge, and intake traffic runs over TLS 1.2+ (HTTPS). Stored records are encrypted at rest (AES-256) on servers located outside high-risk jurisdictions.',
  },
  {
    icon: 'key',
    title: 'Role-based data access controls',
    detail: 'Least-privilege access: only named case handlers see identifiable records. Dual-custody ledgers and multi-signature escrow govern every disbursement — no single actor can move funds or export contacts.',
  },
  {
    icon: 'visibility_off',
    title: 'Identity protection by design',
    detail: 'Pseudonyms by default, province-level location only, no biometrics or tracking cookies. EXIF/GPS stripped on upload; faces and landmarks anonymized unless explicit consent covers identification.',
  },
  {
    icon: 'delete_forever',
    title: 'Minimization + right to erasure',
    detail: 'We collect only the minimum operational data needed for aid and learning. Any participant or cooperative can request immediate cryptographic shredding of their logs; consent withdrawal triggers takedown within 24 hours.',
  },
  {
    icon: 'verified_user',
    title: 'Sensitive-data handling standards',
    detail: 'Encrypted intake, two-person review before any story publishes, OFAC humanitarian screening via our 501(c)(3) fiscal sponsor, and independent annual audit. Zero-knowledge, zero-profiling posture across lists and analytics.',
  },
  {
    icon: 'dns',
    title: 'Hardened web infrastructure',
    detail: 'Hardened headers, re-encoded image pipeline, low-bandwidth 2G-friendly pages, and segregated pledge vs. beneficiary systems so donor browsing never touches participant identity stores.',
  },
];

export const SECURITY_DONOR_ASSURANCES = [
  'Participant identities, contact records, and case files are segregated from the public website and donor systems.',
  'No donor, vendor, or analytics tool receives identifiable beneficiary data — reporting uses aggregated, anonymized counts with source + year.',
  'Pledge and wire data is handled under 501(c)(3) fiscal-sponsor escrow with tax-receipt audit trails.',
  'Full policy text is available as a signed PDF for due-diligence files (see Resources → Security & Privacy Overview).',
];

/* ------------------------------------------------------------------ */
/* 4. DONOR VALUE ALIGNMENT & CALL-TO-ACTION                           */
/* ------------------------------------------------------------------ */

export interface ImpactMetric {
  /** Stable key — views must select by id, never by the display value. */
  id:
    | 'women-reached'
    | 'certificates'
    | 'micro-grants'
    | 'direct-capital'
    | 'legal-dossiers'
    | 'learning-pods';
  icon: string;
  value: string;
  label: string;
  sub: string;
}

export const DONOR_IMPACT_METRICS: ImpactMetric[] = [
  { id: 'women-reached', icon: 'diversity_1', value: '15,000+', label: 'Women & girls reached', sub: 'Across all 34 provinces · source: ANWN 2024 Annual Report' },
  { id: 'certificates', icon: 'school', value: '4,800+', label: 'Digital certificates', sub: '42% now earning remote income (M1/M4/M7)' },
  { id: 'micro-grants', icon: 'payments', value: '890+', label: 'Micro-grants & toolkits', sub: '$380K+ direct household injection · 98% retention' },
  { id: 'direct-capital', icon: 'verified', value: '89.2%', label: 'Direct program capital', sub: 'Independently audited · FY 2023–24' },
  { id: 'legal-dossiers', icon: 'gavel', value: '14', label: 'Legal dossiers cited', sub: 'UN Human Rights Council reports · 2024' },
  { id: 'learning-pods', icon: 'location_on', value: '362', label: 'Learning pods & cells', sub: 'Online cohorts + offline cooperative hubs' },
];

/** Single lookup so no surface re-types a figure or matches on display text. */
export function impactMetric(id: ImpactMetric['id']): ImpactMetric {
  const found = DONOR_IMPACT_METRICS.find((metric) => metric.id === id);
  if (!found) throw new Error(`Unknown impact metric: ${id}`);
  return found;
}

export interface AllocationSlice {
  label: string;
  percent: number;
  detail: string;
}

export const DONOR_ALLOCATION: AllocationSlice[] = [
  { label: 'Remote & underground education', percent: 42, detail: '$482K · digital classrooms, stipends, solar kits' },
  { label: 'Cooperatives & mutual aid', percent: 28, detail: '$321K · toolkits, winter aid, artisan guilds' },
  { label: 'Legal advocacy & treaties', percent: 18, detail: '$206K · dossiers, defense, UN liaison' },
  { label: 'Wellness & operations integrity', percent: 12, detail: '$137K · psychosocial sanctuaries + audit' },
];

export interface PartnershipTier {
  id: string;
  name: string;
  range: string;
  icon: string;
  description: string;
  benefits: string[];
  cta: string;
  featured?: boolean;
}

export const PARTNERSHIP_TIERS: PartnershipTier[] = [
  {
    id: 'ally',
    name: 'Solidarity Ally',
    range: '$25 – $249',
    icon: 'favorite',
    description: 'Fuel seats, solar kits, and offline caches for home learners.',
    benefits: ['Impact receipt + pledge slip', 'Quarterly field dispatch', 'Name (optional) on solidarity wall'],
    cta: 'Give as an Ally',
  },
  {
    id: 'pod',
    name: 'Learning Pod Sponsor',
    range: '$250 – $999',
    icon: 'school',
    description: 'Stand up an underground study pod: router, books, stationery.',
    benefits: ['Pod dedication + photo-free report', 'Direct cohort cost breakdown', 'Diaspora mentor briefing invite'],
    cta: 'Sponsor a Pod',
  },
  {
    id: 'builder',
    name: 'Cooperative Builder',
    range: '$1,000 – $4,499',
    icon: 'groups',
    description: 'Capitalize a 5–10 woman cooperative (M3/M6/M8) with toolkits.',
    benefits: ['Co-op formation dossier', 'Piece-rate & revenue tracking', 'Artisan product first-access'],
    cta: 'Build a Cooperative',
    featured: true,
  },
  {
    id: 'cohort',
    name: 'Cohort Co-Sponsor',
    range: '$4,500 – $9,999',
    icon: 'work',
    description: 'Co-sponsor a full 25-woman Track 2 cohort (any M1–M8 model).',
    benefits: ['Signed cohort agreement', 'Audited disbursement ledger', 'B2B subcontract pipeline option'],
    cta: 'Co-Sponsor a Cohort',
    featured: true,
  },
  {
    id: 'strategic',
    name: 'Strategic Alliance',
    range: '$10,000+ · Institutional',
    icon: 'handshake',
    description: 'Multi-cohort, research, or B2B employment partnership with governance reporting.',
    benefits: ['MoU + OFAC-compliant escrow', 'Annual audit annex + UN citation pack', 'Executive + diplomatic briefings'],
    cta: 'Propose an Alliance',
  },
];

export const DONOR_CTA_BAND = {
  title: 'Your capital becomes her capacity.',
  sub: 'Every pledge is escrowed, audited, and traceable to a cohort, cooperative, or classroom — with zero intermediary dissipation.',
  primaryCta: 'Pledge a Cohort',
  secondaryCta: 'Become a Partner',
};
