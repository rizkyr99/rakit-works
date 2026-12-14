export { COPY, type Copy, type Lang } from './pageCopy';
import type { Lang } from './pageCopy';

/* ------------------------------------------------------------------ */
/* Case studies                                                        */
/* ------------------------------------------------------------------ */

type CaseText = {
  cardTag: string;
  cardTime: string;
  cardDesc: string;
  title: string;
  summary: string;
  metrics: { value: string; label: string }[];
  bullets: string[];
};

export type CaseStudy = {
  tag: string;
  image: { src: string; alt: string; width: number; height: number; kind: 'ui' | 'photo' };
  /** Optional public link to the running product. */
  liveUrl?: string;
  en: CaseText;
  id: CaseText;
};

export const DASHBOARD_IMAGE = {
  src: '/images/work/toko-utama-dashboard.webp',
  alt: 'Toko Utama and ATK SUKNI 2 custom dashboard built by Rakit Works',
  width: 1440,
  height: 900,
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    tag: 'RETAIL · PROJECT',
    image: { ...DASHBOARD_IMAGE, kind: 'ui' },
    en: {
      cardTag: 'RETAIL · STOCK & CASHIER',
      cardTime: '2 STORES',
      cardDesc: 'A stock and cashier dashboard for two stationery stores, in one place.',
      title: 'Toko Utama & ATK SUKNI 2',
      summary:
        'Two stationery stores used to count stock by hand at the end of each week. We built one dashboard for both: it shows what is running low, what the stock is worth, and lets the owner move between stores in a click.',
      metrics: [
        { value: '2 stores', label: 'One dashboard' },
        { value: '1 click', label: 'To switch store' },
        { value: 'Live', label: 'Low-stock alerts' },
      ],
      bullets: [
        'Switch between Toko Utama, ATK SUKNI 2, or see all stores together',
        'Low-stock alerts that show how far each item is below its minimum',
        'Stock value at cost next to its selling value, always up to date',
      ],
    },
    id: {
      cardTag: 'RITEL · STOK & KASIR',
      cardTime: '2 TOKO',
      cardDesc: 'Dasbor stok dan kasir untuk dua toko ATK, dalam satu tempat.',
      title: 'Toko Utama & ATK SUKNI 2',
      summary:
        'Dua toko ATK sebelumnya menghitung stok secara manual setiap akhir pekan. Kami membuat satu dasbor untuk keduanya: terlihat barang yang menipis, nilai stok, dan pemilik bisa pindah toko dengan sekali klik.',
      metrics: [
        { value: '2 toko', label: 'Satu dasbor' },
        { value: '1 klik', label: 'Pindah toko' },
        { value: 'Langsung', label: 'Peringatan stok' },
      ],
      bullets: [
        'Pindah antara Toko Utama, ATK SUKNI 2, atau lihat semua toko sekaligus',
        'Peringatan stok menipis lengkap dengan selisih dari batas minimum',
        'Nilai stok modal berdampingan dengan nilai jualnya, selalu terbaru',
      ],
    },
  },
  {
    tag: 'FINANCE · IN-HOUSE PRODUCT',
    image: {
      src: '/images/work/kaya.png',
      alt: 'Kaya personal finance app home screen',
      width: 800,
      height: 1785,
      kind: 'ui',
    },
    en: {
      cardTag: 'FINANCE · ANDROID',
      cardTime: 'IN-HOUSE',
      cardDesc: 'Personal finance app that tracks every rupiah in and out, with a 50/30/20 budget and a friendly coach, Kiki.',
      title: 'Kaya App',
      summary:
        'Kaya is our own Android app for tracking personal money. Every entry is saved on the phone first, so recording works without a connection, then syncs in the background. Budgets follow the 50/30/20 rule, and Kiki, a friendly coach, keeps people going with streaks, missions and a monthly report.',
      metrics: [
        { value: 'Offline', label: 'Records without internet' },
        { value: '50/30/20', label: 'Budget method' },
        { value: '33', label: 'Missions to earn' },
      ],
      bullets: [
        'Works offline: entries are saved on the phone and synced later, never twice',
        'Wallets, transfers, debts and investments together in one Aset view',
        'Streaks, missions and levels, plus a monthly report from Kiki',
      ],
    },
    id: {
      cardTag: 'KEUANGAN · ANDROID',
      cardTime: 'PRODUK SENDIRI',
      cardDesc: 'Aplikasi keuangan pribadi untuk mencatat setiap rupiah masuk dan keluar, dengan budget 50/30/20 dan Kiki, pendamping yang ramah.',
      title: 'Kaya App',
      summary:
        'Kaya adalah aplikasi Android buatan kami sendiri untuk mencatat keuangan pribadi. Setiap catatan disimpan di HP dulu, jadi tetap bisa mencatat tanpa internet, lalu disinkronkan di latar belakang. Budget mengikuti aturan 50/30/20, dan Kiki menjaga semangat lewat streak, misi, dan laporan bulanan.',
      metrics: [
        { value: 'Offline', label: 'Catat tanpa internet' },
        { value: '50/30/20', label: 'Metode budget' },
        { value: '33', label: 'Misi untuk diraih' },
      ],
      bullets: [
        'Bisa offline: catatan disimpan di HP lalu disinkronkan, tanpa dobel',
        'Dompet, transfer, utang, dan investasi dalam satu tampilan Aset',
        'Streak, misi, dan level, plus laporan bulanan dari Kiki',
      ],
    },
  },
];

/* ------------------------------------------------------------------ */
/* Team                                                                */
/* ------------------------------------------------------------------ */

type L<T = string> = Record<Lang, T>;

export type TeamProfile = {
  avatar: string;
  icon: 'avatar' | 'terminal' | 'store';
  /** Real portrait; `position` is a CSS object-position built from the Sanity hotspot. */
  photo?: { src: string; alt: string; position: string };
  tab: L;
  badge: L;
  name: L;
  /** Short role on the card. */
  cardRole: L;
  /** Longer role in the profile modal. */
  role: L;
  cardBio: L;
  tags: L<string[]>;
  loc: L;
  links?: { label: string; url: string }[];
  about: L;
  focus: L<string[]>;
  work: L<string[]>;
  principle: L;
};

export const TEAM_PROFILES: TeamProfile[] = [
  {
    avatar: 'RR',
    icon: 'avatar',
    tab: { en: 'Rizky', id: 'Rizky' },
    badge: { en: 'ENGINEERING', id: 'ENGINEERING' },
    name: { en: 'Rizky Ramadhan', id: 'Rizky Ramadhan' },
    cardRole: { en: 'Co-Founder · Software Engineer', id: 'Co-Founder · Software Engineer' },
    role: { en: 'Co-Founder · Software Engineer', id: 'Co-Founder · Software Engineer' },
    cardBio: {
      en: 'Full-stack engineer at an enterprise mining company, building modules for its large company super app, like coal sales and rail distribution.',
      id: 'Full-stack engineer di perusahaan tambang skala enterprise, membangun modul untuk super app perusahaan, seperti penjualan batu bara dan distribusi kereta.',
    },
    tags: {
      en: ['Enterprise Apps', 'System Integration', 'Web & Mobile'],
      id: ['Aplikasi Enterprise', 'Integrasi Sistem', 'Web & Mobile'],
    },
    loc: { en: 'South Sumatra, Indonesia · EN / ID', id: 'Sumatera Selatan, Indonesia · EN / ID' },
    links: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/rizkyrama99' },
      { label: 'ramarizdev.my.id', url: 'https://ramarizdev.my.id' },
    ],
    about: {
      en: 'Full-stack engineer at an enterprise mining company. He builds modules for its company super app, including a coal sales module for buyers and a distribution module connected to the rail operator. At Rakit Works he brings that experience to web and mobile apps for growing businesses.',
      id: 'Full-stack engineer di perusahaan tambang skala enterprise. Ia membangun modul untuk super app perusahaan, termasuk modul penjualan batu bara untuk pembeli dan modul distribusi yang terhubung dengan operator kereta. Di Rakit Works, pengalaman itu ia bawa ke aplikasi web dan mobile untuk bisnis yang sedang tumbuh.',
    },
    focus: {
      en: ['Large business systems', 'Integrations with partner systems', 'Web and mobile apps'],
      id: ['Sistem bisnis skala besar', 'Integrasi dengan sistem mitra', 'Aplikasi web dan mobile'],
    },
    work: {
      en: ['Toko Utama & ATK SUKNI 2 dashboard', 'Rakit Works website & CMS'],
      id: ['Dasbor Toko Utama & ATK SUKNI 2', 'Website & CMS Rakit Works'],
    },
    principle: {
      en: 'Put something real in the client’s hands early, then improve it from how people actually use it.',
      id: 'Berikan sistem nyata ke klien sejak awal, lalu sempurnakan dari cara orang benar-benar memakainya.',
    },
  },
  {
    avatar: 'IO',
    icon: 'avatar',
    tab: { en: 'Ichvandi', id: 'Ichvandi' },
    badge: { en: 'ENGINEERING', id: 'ENGINEERING' },
    name: { en: 'Ichvandi Octa Maulana', id: 'Ichvandi Octa Maulana' },
    cardRole: { en: 'Co-Founder · Software Engineer', id: 'Co-Founder · Software Engineer' },
    role: { en: 'Co-Founder · Software Engineer', id: 'Co-Founder · Software Engineer' },
    cardBio: {
      en: 'Senior Android engineer at a large investing app used by millions. Builds web and mobile apps that feel easy and stay stable.',
      id: 'Senior Android engineer di aplikasi investasi besar yang dipakai jutaan orang. Membangun aplikasi web dan mobile yang mudah dipakai dan tetap stabil.',
    },
    tags: {
      en: ['Customer Apps', 'Easy to Use', 'Reliability'],
      id: ['Aplikasi Pelanggan', 'Mudah Dipakai', 'Keandalan'],
    },
    loc: { en: 'Indonesia · EN / ID', id: 'Indonesia · EN / ID' },
    about: {
      en: 'Senior Android engineer at a large investing app used by millions. He brings that experience to Rakit Works: web and mobile apps that feel easy for customers and stay stable as the business grows.',
      id: 'Senior Android engineer di aplikasi investasi besar yang dipakai jutaan orang. Pengalaman itu ia bawa ke Rakit Works: aplikasi web dan mobile yang mudah dipakai pelanggan dan tetap stabil saat bisnis tumbuh.',
    },
    focus: {
      en: ['Customer-facing mobile apps', 'Web apps', 'App speed and stability'],
      id: ['Aplikasi mobile untuk pelanggan', 'Aplikasi web', 'Kecepatan dan stabilitas aplikasi'],
    },
    work: {
      en: ['Rakit Works web and mobile builds'],
      id: ['Pengembangan web dan mobile Rakit Works'],
    },
    principle: {
      en: 'A good app is one customers can use without thinking, even on a busy day.',
      id: 'Aplikasi yang baik bisa dipakai pelanggan tanpa berpikir, bahkan di hari tersibuk.',
    },
  },
  {
    avatar: 'MJ',
    icon: 'avatar',
    tab: { en: 'Jodi', id: 'Jodi' },
    badge: { en: 'OPERATIONS', id: 'OPERASIONAL' },
    name: { en: 'Muhammad Jodi Ramadhan', id: 'Muhammad Jodi Ramadhan' },
    cardRole: { en: 'Co-Founder · Business & Operations', id: 'Co-Founder · Bisnis & Operasional' },
    role: { en: 'Co-Founder · Business & Operations', id: 'Co-Founder · Bisnis & Operasional' },
    cardBio: {
      en: 'An active business owner. Makes sure every project makes sense for your team, your daily work, and your money.',
      id: 'Pelaku usaha aktif. Memastikan setiap proyek masuk akal untuk tim, alur kerja harian, dan keuangan Anda.',
    },
    tags: {
      en: ['Business Strategy', 'Operations', 'Client Needs'],
      id: ['Strategi Bisnis', 'Operasional', 'Kebutuhan Klien'],
    },
    loc: { en: 'Indonesia · Business Owner', id: 'Indonesia · Pelaku Usaha' },
    about: {
      en: 'An active business owner who knows what daily operations feel like. He makes sure every project makes practical sense for your team, your workflow and your bottom line, from the first call to launch.',
      id: 'Pelaku usaha aktif yang paham rasanya menjalankan operasional harian. Ia memastikan setiap proyek praktis bagi tim, alur kerja, dan keuangan Anda, dari diskusi pertama sampai rilis.',
    },
    focus: {
      en: ['Business strategy', 'Operations and workflows', 'Client needs and onboarding'],
      id: ['Strategi bisnis', 'Operasional dan alur kerja', 'Kebutuhan klien dan pendampingan'],
    },
    work: {
      en: ['Client discovery and project scoping', 'Workflow checks before launch'],
      id: ['Diskusi kebutuhan dan lingkup proyek', 'Pengecekan alur kerja sebelum rilis'],
    },
    principle: {
      en: 'If a new staff member can’t learn the screen in five minutes, it is too complicated.',
      id: 'Jika staf baru tidak bisa memahami layar dalam lima menit, berarti terlalu rumit.',
    },
  },
];

export const BOOKING_SLOTS = ['09:30 WIB', '11:00 WIB', '14:00 WIB', '16:00 WIB'];
