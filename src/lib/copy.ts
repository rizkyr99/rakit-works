export type Lang = 'en' | 'id';

/* ------------------------------------------------------------------ */
/* Page copy                                                           */
/* ------------------------------------------------------------------ */

const en = {
  nav: {
    services: 'Services',
    work: 'Work',
    process: 'Process',
    team: 'Team',
    book: 'Book a Call',
    cta: 'Start a project',
    menu: 'Toggle menu',
  },
  hero: {
    title: 'Tech, brand, and ops for growing businesses.',
    sub: 'Engineers and a business owner. We ship custom software and help shape your brand, marketing, and daily workflows.',
    ctaPrimary: 'Book a 20-min call',
    ctaSecondary: 'View real builds',
  },
  featured: {
    tag: 'Featured Client Project',
    name: 'Toko Utama & ATK SUKNI 2',
    sub: 'Multi-branch inventory and cashier system. Shipped in 3 weeks.',
    btn: 'Inspect full UI',
  },
  estimator: {
    eyebrow: 'Scope Your Project',
    title: 'How can our studio help?',
    q1: 'What do you need help with?',
    types: { software: 'Software & Web Apps', brand: 'Brand, Web & Marketing', ops: 'Business & Ops Support' },
    q2: 'Current stage',
    scales: { s1: '1 Location', s2: '2–5 Locations', s3: 'Team Ops' },
    outLabel: 'Recommended Plan',
    cta: 'Discuss this plan on a call →',
  },
  services: {
    eyebrow: 'How We Help',
    title: 'Engineering first, with practical brand and business support.',
    items: [
      {
        label: '01 · SOFTWARE',
        title: 'Custom Software & Web Apps',
        desc: 'Web POS counters, multi-branch inventory, QR member check-ins, and internal tools that run smoothly on any laptop or tablet.',
        meta: 'Working trial: 2–4 weeks',
      },
      {
        label: '02 · BRAND & GROWTH',
        title: 'Brand, Websites & Marketing',
        desc: 'Clean visual identity, studio-grade websites, and practical digital marketing foundations so customers trust your business.',
        meta: 'Launch ready: 1–2 weeks',
      },
      {
        label: '03 · BUSINESS & OPS',
        title: 'Business & Ops Consulting',
        desc: 'Hands-on workflow cleanup, supplier PO tracking, and cashflow structure grounded in real retail store ownership.',
        meta: 'Per phase or ongoing',
      },
    ],
  },
  work: {
    eyebrow: 'Selected Work',
    title: 'Recent client work.',
    readCase: 'Read case study',
    visitLive: 'Visit live site',
    modalHint: 'Need something similar for your team?',
  },
  process: {
    eyebrow: 'How We Work',
    title: 'No long decks. Tested on your floor.',
    sub: 'One of our three founders runs physical retail stores, so we skip long slide decks and focus on what actually helps during busy hours.',
    steps: [
      {
        title: 'Understand the workflow',
        desc: 'We look at how your staff handle sales, stock, or check-ins and fix the biggest slowdown first.',
      },
      {
        title: 'Working system in 2–4 weeks',
        desc: 'Runs on your existing laptop or tablet so your team can test it on daily transactions.',
      },
      {
        title: 'Refine, train, and hand over',
        desc: 'We trim extra steps based on staff feedback and hand over a system you own with no recurring lock-in.',
      },
    ],
    imageAlt: 'Rakit Works studio workbench with laptop and thermal printer',
    stats: [
      { value: '3', label: 'Founders' },
      { value: '2–4 wks', label: 'To working pilot' },
      { value: 'EN / ID', label: 'EN / ID support' },
    ],
  },
  team: {
    eyebrow: 'The Team',
    title: 'Meet the three founders.',
    sub: 'You work directly with the people designing, building, and testing your software.',
    definition: 'Indonesian: to assemble from components; a wooden raft lashed together to move as one.',
    etymology: 'Etymology',
    viewProfile: 'View full profile',
    focusLabel: 'Focus Areas',
    workLabel: 'Recent Studio Work',
    principleLabel: 'Working principle',
    close: 'Close profile',
  },
  booking: {
    eyebrow: 'Work With Us',
    title: 'Book a 20-minute call.',
    sub: 'Tell us what is slowing down your software, brand, or daily operations. We will reply with a clear 2-week plan.',
    hostName: 'Rakit Works Studio',
    hostSub: '2 Engineers + 1 Business Owner',
    cardTitle: 'Intro Call',
    cardDesc: 'A 20-minute chat directly with our founders to map out a clear 2-week plan.',
    duration: '20m',
    channel: 'Google Meet / WhatsApp',
    timezone: 'Asia/Jakarta (WIB)',
    pickDay: 'Pick a day',
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    weekdays: ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'],
    namePlaceholder: 'Your name',
    contactPlaceholder: 'Email or WhatsApp',
    confirm: 'Confirm Slot',
    sending: 'Sending…',
    copy: 'Copy',
    copied: 'Copied',
    booked: (name: string, day: string, slot: string) =>
      `Thanks, ${name}. We got your request for ${day} at ${slot} and will confirm by email or WhatsApp.`,
    errorFields: 'Please add your name and a valid email or WhatsApp number.',
    errorServer: 'Could not send right now. Please email us directly.',
  },
  footer: {
    note: 'Tech, brand & business studio · Indonesia',
  },
  modal: {
    close: 'Close',
  },
};

export type Copy = typeof en;

const id: Copy = {
  nav: {
    services: 'Layanan',
    work: 'Karya',
    process: 'Proses',
    team: 'Tim',
    book: 'Jadwalkan Diskusi',
    cta: 'Mulai proyek',
    menu: 'Buka menu',
  },
  hero: {
    title: 'Teknologi, brand, dan operasional untuk bisnis.',
    sub: 'Dijalankan oleh engineer dan pemilik bisnis. Kami membangun software kustom sekaligus membantu branding, marketing, dan alur kerja harian.',
    ctaPrimary: 'Diskusi 20 menit',
    ctaSecondary: 'Lihat hasil kerja',
  },
  featured: {
    tag: 'Proyek Klien Unggulan',
    name: 'Toko Utama & ATK SUKNI 2',
    sub: 'Sistem kasir dan inventaris multi-cabang. Rilis dalam 3 minggu.',
    btn: 'Lihat tampilan penuh',
  },
  estimator: {
    eyebrow: 'Petakan Kebutuhan',
    title: 'Bagaimana studio kami bisa membantu?',
    q1: 'Fokus yang dibutuhkan?',
    types: { software: 'Software & Aplikasi Web', brand: 'Brand, Website & Marketing', ops: 'Konsultasi Bisnis & Ops' },
    q2: 'Skala saat ini',
    scales: { s1: '1 Cabang', s2: '2–5 Cabang', s3: 'Skala Tim' },
    outLabel: 'Rekomendasi Kolaborasi',
    cta: 'Bahas rencana ini →',
  },
  services: {
    eyebrow: 'Layanan Studio',
    title: 'Kuat di teknologi, siap membantu brand dan operasional bisnis.',
    items: [
      {
        label: '01 · SOFTWARE',
        title: 'Software & Aplikasi Web Kustom',
        desc: 'Kasir web, stok multi-cabang, absensi QR member, dan sistem internal yang cepat di laptop maupun tablet.',
        meta: 'Uji coba: 2–4 minggu',
      },
      {
        label: '02 · BRAND & GROWTH',
        title: 'Brand, Website & Marketing',
        desc: 'Identitas visual yang rapi, website profesional, dan fondasi pemasaran digital agar bisnis Anda tampil lebih meyakinkan.',
        meta: 'Rilis awal: 1–2 minggu',
      },
      {
        label: '03 · BUSINESS & OPS',
        title: 'Konsultasi Bisnis & Operasional',
        desc: 'Pembenahan alur kerja toko, tracking PO supplier, dan struktur arus kas berdasarkan pengalaman mengelola ritel nyata.',
        meta: 'Per tahap atau pendampingan',
      },
    ],
  },
  work: {
    eyebrow: 'Karya Pilihan',
    title: 'Proyek klien terbaru.',
    readCase: 'Baca studi kasus',
    visitLive: 'Kunjungi situs',
    modalHint: 'Butuh sistem serupa untuk tim Anda?',
  },
  process: {
    eyebrow: 'Cara Kami Bekerja',
    title: 'Tanpa teori panjang. Langsung uji di lapangan.',
    sub: 'Salah satu co-founder kami menjalankan toko ritel fisik, jadi kami langsung fokus pada hal yang benar-benar membantu saat jam ramai.',
    steps: [
      {
        title: 'Pahami alur kerja',
        desc: 'Kami melihat cara staf menangani kasir, stok, atau check-in, lalu membereskan hambatan terbesar terlebih dahulu.',
      },
      {
        title: 'Sistem siap uji dalam 2–4 minggu',
        desc: 'Langsung berjalan di laptop atau tablet yang sudah ada agar tim Anda bisa mencobanya pada transaksi harian.',
      },
      {
        title: 'Sempurnakan, latih, dan serahkan',
        desc: 'Kami rapikan alur dari masukan staf dan menyerahkan sistem yang sepenuhnya milik Anda tanpa biaya langganan mengikat.',
      },
    ],
    imageAlt: 'Meja kerja studio Rakit Works dengan laptop dan printer termal',
    stats: [
      { value: '3', label: 'Co-Founder' },
      { value: '2–4 mgg', label: 'Hingga pilot aktif' },
      { value: 'EN / ID', label: 'Tersedia EN / ID' },
    ],
  },
  team: {
    eyebrow: 'Tim Kami',
    title: 'Tim di balik Rakit Works.',
    sub: 'Anda berdiskusi langsung dengan tim yang merancang, membangun, dan menguji sistem Anda.',
    definition: 'Bahasa Indonesia: menyusun dari komponen terpisah; perahu kayu yang diikat menyatu agar melaju bersama.',
    etymology: 'Etimologi',
    viewProfile: 'Lihat profil lengkap',
    focusLabel: 'Fokus Utama',
    workLabel: 'Kontribusi Proyek',
    principleLabel: 'Prinsip kerja',
    close: 'Tutup profil',
  },
  booking: {
    eyebrow: 'Mulai Diskusi',
    title: 'Jadwalkan diskusi 20 menit.',
    sub: 'Ceritakan kendala software, branding, atau operasional tim Anda. Kami siapkan rencana kerja 2 minggu yang jelas.',
    hostName: 'Rakit Works Studio',
    hostSub: '2 Engineer + 1 Pemilik Bisnis',
    cardTitle: 'Diskusi Awal',
    cardDesc: 'Obrolan 20 menit langsung bersama co-founder kami untuk memetakan langkah 2 minggu ke depan.',
    duration: '20 mnt',
    channel: 'Google Meet / WhatsApp',
    timezone: 'Asia/Jakarta (WIB)',
    pickDay: 'Pilih tanggal',
    prevMonth: 'Bulan sebelumnya',
    nextMonth: 'Bulan berikutnya',
    weekdays: ['MIN', 'SEN', 'SEL', 'RAB', 'KAM', 'JUM', 'SAB'],
    namePlaceholder: 'Nama Anda',
    contactPlaceholder: 'Email atau WhatsApp',
    confirm: 'Konfirmasi Jadwal',
    sending: 'Mengirim…',
    copy: 'Salin',
    copied: 'Tersalin',
    booked: (name: string, day: string, slot: string) =>
      `Terima kasih, ${name}. Permintaan untuk ${day} pukul ${slot} sudah kami terima dan akan dikonfirmasi via email atau WhatsApp.`,
    errorFields: 'Mohon isi nama dan email atau nomor WhatsApp yang valid.',
    errorServer: 'Gagal mengirim saat ini. Silakan email kami langsung.',
  },
  footer: {
    note: 'Studio teknologi, brand & bisnis · Indonesia',
  },
  modal: {
    close: 'Tutup',
  },
};

export const COPY: Record<Lang, Copy> = { en, id };

/* ------------------------------------------------------------------ */
/* Estimator                                                           */
/* ------------------------------------------------------------------ */

export type EstType = 'software' | 'brand' | 'ops';
export type EstScale = 's1' | 's2' | 's3';

type Plan = { time: string; summary: string };

export const EST_OUTPUTS: Record<EstType, Record<Lang, Record<EstScale, Plan>>> = {
  software: {
    en: {
      s1: { time: '2 weeks', summary: 'Focused web app or POS pilot tested directly at your counter or front desk before scaling.' },
      s2: { time: '3 weeks', summary: 'Multi-branch dashboard (like Toko Utama & ATK SUKNI 2) with branch switching and live inventory alerts.' },
      s3: { time: '3–4 weeks', summary: 'Custom Next.js operational system with role permissions, supplier PO flow, and reporting.' },
    },
    id: {
      s1: { time: '2 minggu', summary: 'Pilot aplikasi web atau kasir terfokus yang langsung diuji di meja operasional sebelum diperluas.' },
      s2: { time: '3 minggu', summary: 'Dasbor multi-cabang (seperti Toko Utama & ATK SUKNI 2) dengan pindah cabang dan notifikasi stok.' },
      s3: { time: '3–4 minggu', summary: 'Sistem operasional Next.js kustom dengan izin peran, alur PO supplier, dan laporan lengkap.' },
    },
  },
  brand: {
    en: {
      s1: { time: '1–2 weeks', summary: 'Clean visual identity, logo mark, and a fast bilingual website so your business looks credible online.' },
      s2: { time: '2 weeks', summary: 'Website refresh plus practical launch assets, Google Maps/search presence, and campaign landing pages.' },
      s3: { time: '2–3 weeks', summary: 'Full brand, website, and digital marketing foundation paired with simple lead capture.' },
    },
    id: {
      s1: { time: '1–2 minggu', summary: 'Identitas visual yang rapi, logo, dan website cepat EN / ID agar bisnis Anda tampil lebih meyakinkan.' },
      s2: { time: '2 minggu', summary: 'Pembaruan website beserta materi peluncuran, profil bisnis online, dan halaman promosi.' },
      s3: { time: '2–3 minggu', summary: 'Paket brand, website, dan fondasi marketing digital lengkap dengan alur penerimaan prospek.' },
    },
  },
  ops: {
    en: {
      s1: { time: '1–2 weeks', summary: 'Practical workflow audit to untangle manual stock counts, daily cashflow, or staff handoffs.' },
      s2: { time: '2–3 weeks', summary: 'Standardized SOPs, supplier tracking, and lightweight digital tools across multiple branches.' },
      s3: { time: 'Ongoing', summary: 'Hands-on tech and business partner support from both our engineers and retail store operator.' },
    },
    id: {
      s1: { time: '1–2 minggu', summary: 'Audit alur kerja praktis untuk merapikan hitung stok manual, arus kas harian, dan serah terima staf.' },
      s2: { time: '2–3 minggu', summary: 'Standardisasi SOP, tracking supplier, dan alat kerja ringan untuk beberapa cabang sekaligus.' },
      s3: { time: 'Berkelanjutan', summary: 'Pendampingan teknologi dan bisnis langsung bersama engineer serta praktisi toko ritel kami.' },
    },
  },
};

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
    tag: 'RETAIL · CLIENT CASE STUDY',
    image: { ...DASHBOARD_IMAGE, kind: 'ui' },
    en: {
      cardTag: 'RETAIL · POS',
      cardTime: '3 WEEKS',
      cardDesc: 'Multi-branch dashboard replacing manual weekly stock counts across two stationery stores.',
      title: 'Toko Utama & ATK SUKNI 2',
      summary:
        'Two stationery branches were reconciling stock manually at the end of each week. Our studio built a unified Next.js dashboard that tracks real-time modal valuation, flags negative stock variance immediately, and lets the owner switch branches in one click.',
      metrics: [
        { value: '3 wks', label: 'Pilot delivery' },
        { value: '2 stores', label: 'Unified view' },
        { value: 'Rp 10.22M', label: 'Tracked est. profit' },
      ],
      bullets: [
        'Single-click branch switcher (Toko Utama, ATK SUKNI 2, Semua Toko)',
        'Automated low-stock alerts flagging exact threshold variance (e.g. Cutter Kecil Joyko -10 pcs)',
        'Real-time inventory valuation comparing Rp 20.09M modal vs. Rp 30.32M revenue potential',
      ],
    },
    id: {
      cardTag: 'RITEL · KASIR',
      cardTime: '3 MINGGU',
      cardDesc: 'Dasbor multi-cabang pengganti hitung stok manual mingguan di dua toko ATK.',
      title: 'Toko Utama & ATK SUKNI 2',
      summary:
        'Dua cabang ATK sebelumnya merekonsiliasi stok secara manual tiap akhir pekan. Studio kami membangun dasbor Next.js terpadu yang memantau nilai modal secara langsung, menandai selisih stok minus seketika, dan memudahkan pindah cabang.',
      metrics: [
        { value: '3 mgg', label: 'Rilis pilot' },
        { value: '2 toko', label: 'Tampilan terpadu' },
        { value: 'Rp 10,22 Jt', label: 'Estimasi profit' },
      ],
      bullets: [
        'Pindah cabang sekali klik (Toko Utama, ATK SUKNI 2, Semua Toko)',
        'Peringatan stok menipis otomatis lengkap dengan selisih batas minimum',
        'Valuasi stok langsung membandingkan modal Rp 20,09 Jt vs. potensi Rp 30,32 Jt',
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
  {
    tag: 'INTERNAL OPS · STUDIO KIT',
    image: {
      src: '/images/work/founder-ops.jpg',
      alt: 'Founder desk and operations workspace',
      width: 1200,
      height: 900,
      kind: 'photo',
    },
    en: {
      cardTag: 'INTERNAL · OPS',
      cardTime: '1–2 WEEKS',
      cardDesc: 'Weekly cashflow, supplier purchase order board, and simple checklists for small teams.',
      title: 'Founder Ops Workspace',
      summary:
        'Born from our own 3-founder operating rhythm and adapted for local business owners who want weekly cashflow clarity and supplier PO tracking without enterprise ERP overhead.',
      metrics: [
        { value: '1–2 wks', label: 'Custom setup' },
        { value: '4 views', label: 'Core modules' },
        { value: 'EN / ID', label: 'Bilingual UI' },
      ],
      bullets: [
        'Weekly cashflow and 30-day purchasing overview',
        'Supplier purchase order tracker from draft to received',
        'Simple permission structure built for non-technical staff',
      ],
    },
    id: {
      cardTag: 'INTERNAL · OPS',
      cardTime: '1–2 MINGGU',
      cardDesc: 'Ringkasan kas mingguan, daftar PO supplier, dan checklist kerja sederhana untuk tim kecil.',
      title: 'Founder Ops Workspace',
      summary:
        'Lahir dari ritme kerja tim 3 co-founder kami dan diadaptasi bagi pemilik UMKM yang membutuhkan visibilitas kas mingguan serta tracking PO supplier tanpa kerumitan ERP.',
      metrics: [
        { value: '1–2 mgg', label: 'Setup kustom' },
        { value: '4 modul', label: 'Tampilan inti' },
        { value: 'EN / ID', label: 'UI EN / ID' },
      ],
      bullets: [
        'Ringkasan arus kas mingguan dan belanja 30 hari',
        'Tracking PO supplier dari draf hingga barang diterima',
        'Struktur izin sederhana bagi staf non-teknis',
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
      en: ['Business Systems', 'Integrations', 'Web & Mobile'],
      id: ['Sistem Bisnis', 'Integrasi', 'Web & Mobile'],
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
