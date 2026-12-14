/* ------------------------------------------------------------------ */
/* Page copy (ID / EN). Tone: calm, honest, show the work, invite once. */
/* ------------------------------------------------------------------ */

export type Lang = 'en' | 'id';

const en = {
  nav: {
    services: 'Services',
    work: 'Work',
    process: 'Process',
    team: 'Team',
    book: 'Contact',
    cta: 'Let’s talk',
    menu: 'Toggle menu',
  },
  hero: {
    title: 'Building the tools, brand and habits a business grows on.',
    sub: 'From the app your staff use every day to the brand your customers remember.',
    ctaPrimary: 'See our work',
    ctaSecondary: 'Say hello',
  },
  featured: {
    tag: 'Featured project',
    name: 'Toko Utama & ATK SUKNI 2',
    sub: 'A stock and cashier dashboard for two stationery stores.',
    btn: 'View project',
  },
  offer: {
    eyebrow: 'What we work on',
    title: 'A few things we do well.',
    items: [
      { title: 'Apps for daily work', desc: 'Web and mobile apps for selling, stock and routine tasks.' },
      { title: 'Brand and websites', desc: 'A clear identity, and a site that says what you do.' },
      { title: 'Tidier operations', desc: 'Workflows, supplier orders and cashflow, sorted out.' },
    ],
    note: 'Not sure where to start? We’re happy to just listen.',
    cta: 'Tell us about it →',
  },
  services: {
    eyebrow: 'Services',
    title: 'What we do.',
    items: [
      {
        label: '01 · SOFTWARE',
        title: 'Apps & internal tools',
        desc: 'Web and mobile apps for selling, stock, and the work your team repeats every day.',
        meta: 'For shops, offices and growing teams',
      },
      {
        label: '02 · BRAND',
        title: 'Brand & websites',
        desc: 'A clear identity and a website that explains what you do and helps people reach you.',
        meta: 'For businesses ready to look the part',
      },
      {
        label: '03 · OPERATIONS',
        title: 'Business & operations',
        desc: 'Help sorting out workflows, supplier orders and cashflow, from people who run a business too.',
        meta: 'Per phase or ongoing',
      },
    ],
  },
  work: {
    eyebrow: 'Work',
    title: 'Selected work.',
    sub: 'Some for clients, some our own.',
    readCase: 'Read more',
    visitLive: 'Visit live site',
  },
  process: {
    eyebrow: 'Process',
    title: 'How we work.',
    sub: 'We start by understanding how your team works today, then build in small steps you can see and try early.',
    steps: [
      { title: 'Listen', desc: 'We learn how your work runs today, and what gets in the way.' },
      { title: 'Build', desc: 'In small steps, so you can see it and try it as it grows.' },
      { title: 'Hand over', desc: 'With training for your team, and code that is yours to keep.' },
    ],
    imageAlt: 'Rakit Works studio workbench with laptop and thermal printer',
    stats: [
      { value: '3', label: 'Founders' },
      { value: 'Web & Mobile', label: 'Apps we build' },
      { value: 'ID / EN', label: 'Languages' },
    ],
  },
  team: {
    eyebrow: 'Team',
    title: 'The people behind Rakit Works.',
    sub: 'You’ll talk to the same people who build your work.',
    definition: 'Indonesian: to assemble from components; a wooden raft lashed together to move as one.',
    viewProfile: 'View full profile',
    focusLabel: 'Focus Areas',
    workLabel: 'Recent Work',
    principleLabel: 'Working principle',
    close: 'Close profile',
  },
  booking: {
    eyebrow: 'Contact',
    title: 'Have something in mind?',
    sub: 'Tell us a little about it. No pitch, no pressure: we’ll reply within a day or two with honest thoughts.',
    hostName: 'Rakit Works Studio',
    hostSub: '2 Engineers + 1 Business Owner',
    cardTitle: 'A short chat',
    cardDesc: 'About 20 minutes, over Google Meet or WhatsApp. Pick a time that suits you.',
    duration: '20m',
    channel: 'Google Meet / WhatsApp',
    timezone: 'Asia/Jakarta (WIB)',
    pickDay: 'Pick a day',
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    weekdays: ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'],
    namePlaceholder: 'Your name',
    contactPlaceholder: 'Email or WhatsApp',
    confirm: 'Send',
    sending: 'Sending…',
    orEmail: 'Or just email us →',
    copy: 'Copy',
    copied: 'Copied',
    booked: (name: string, day: string, slot: string) =>
      `Thanks, ${name}. We got your note for ${day} at ${slot} and will get back to you by email or WhatsApp.`,
    errorFields: 'Please add your name and a valid email or WhatsApp number.',
    errorServer: 'Could not send right now. Please email us directly.',
  },
  footer: {
    note: 'Tech, brand and operations · Indonesia',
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
    book: 'Kontak',
    cta: 'Ngobrol yuk',
    menu: 'Buka menu',
  },
  hero: {
    title: 'Merakit alat, brand, dan cara kerja untuk bisnis yang tumbuh.',
    sub: 'Dari aplikasi yang dipakai tim setiap hari, sampai brand yang diingat pelanggan.',
    ctaPrimary: 'Lihat karya kami',
    ctaSecondary: 'Sapa kami',
  },
  featured: {
    tag: 'Proyek pilihan',
    name: 'Toko Utama & ATK SUKNI 2',
    sub: 'Dasbor stok dan kasir untuk dua toko ATK.',
    btn: 'Lihat proyek',
  },
  offer: {
    eyebrow: 'Yang kami kerjakan',
    title: 'Beberapa hal yang kami kuasai.',
    items: [
      { title: 'Aplikasi untuk kerja harian', desc: 'Aplikasi web dan mobile untuk penjualan, stok, dan tugas rutin.' },
      { title: 'Brand dan website', desc: 'Identitas yang jelas, dan website yang menjelaskan usaha Anda.' },
      { title: 'Operasional yang lebih rapi', desc: 'Alur kerja, pesanan supplier, dan arus kas yang tertata.' },
    ],
    note: 'Belum tahu mulai dari mana? Kami senang mendengarkan dulu.',
    cta: 'Ceritakan kebutuhan Anda →',
  },
  services: {
    eyebrow: 'Layanan',
    title: 'Yang kami kerjakan.',
    items: [
      {
        label: '01 · SOFTWARE',
        title: 'Aplikasi & sistem internal',
        desc: 'Aplikasi web dan mobile untuk penjualan, stok, dan pekerjaan yang diulang tim setiap hari.',
        meta: 'Untuk toko, kantor, dan tim yang sedang tumbuh',
      },
      {
        label: '02 · BRAND',
        title: 'Brand & website',
        desc: 'Identitas yang jelas dan website yang menjelaskan usaha Anda serta memudahkan orang menghubungi.',
        meta: 'Untuk bisnis yang ingin tampil lebih rapi',
      },
      {
        label: '03 · OPERASIONAL',
        title: 'Bisnis & operasional',
        desc: 'Bantuan merapikan alur kerja, pesanan supplier, dan arus kas, dari orang yang juga menjalankan usaha.',
        meta: 'Per tahap atau berkelanjutan',
      },
    ],
  },
  work: {
    eyebrow: 'Karya',
    title: 'Karya pilihan.',
    sub: 'Sebagian untuk klien, sebagian milik kami sendiri.',
    readCase: 'Selengkapnya',
    visitLive: 'Kunjungi situs',
  },
  process: {
    eyebrow: 'Proses',
    title: 'Cara kami bekerja.',
    sub: 'Kami mulai dengan memahami cara tim Anda bekerja hari ini, lalu membangun sedikit demi sedikit agar bisa dilihat dan dicoba sejak awal.',
    steps: [
      { title: 'Dengarkan', desc: 'Kami pelajari cara kerja Anda hari ini, dan apa yang menghambat.' },
      { title: 'Bangun', desc: 'Bertahap, agar bisa dilihat dan dicoba selama dibuat.' },
      { title: 'Serahkan', desc: 'Dengan pelatihan untuk tim Anda, dan kode yang sepenuhnya milik Anda.' },
    ],
    imageAlt: 'Meja kerja studio Rakit Works dengan laptop dan printer termal',
    stats: [
      { value: '3', label: 'Co-Founder' },
      { value: 'Web & Mobile', label: 'Aplikasi yang kami buat' },
      { value: 'ID / EN', label: 'Bahasa' },
    ],
  },
  team: {
    eyebrow: 'Tim',
    title: 'Orang di balik Rakit Works.',
    sub: 'Anda akan berbicara dengan orang yang sama yang mengerjakannya.',
    definition: 'Bahasa Indonesia: menyusun dari komponen terpisah; perahu kayu yang diikat menyatu agar melaju bersama.',
    viewProfile: 'Lihat profil lengkap',
    focusLabel: 'Fokus Utama',
    workLabel: 'Karya Terbaru',
    principleLabel: 'Prinsip kerja',
    close: 'Tutup profil',
  },
  booking: {
    eyebrow: 'Kontak',
    title: 'Ada yang ingin dibahas?',
    sub: 'Ceritakan sedikit. Tanpa jualan, tanpa tekanan: kami balas dalam satu atau dua hari dengan pendapat yang jujur.',
    hostName: 'Rakit Works Studio',
    hostSub: '2 Engineer + 1 Pemilik Usaha',
    cardTitle: 'Obrolan singkat',
    cardDesc: 'Sekitar 20 menit, lewat Google Meet atau WhatsApp. Pilih waktu yang nyaman untuk Anda.',
    duration: '20 mnt',
    channel: 'Google Meet / WhatsApp',
    timezone: 'Asia/Jakarta (WIB)',
    pickDay: 'Pilih tanggal',
    prevMonth: 'Bulan sebelumnya',
    nextMonth: 'Bulan berikutnya',
    weekdays: ['MIN', 'SEN', 'SEL', 'RAB', 'KAM', 'JUM', 'SAB'],
    namePlaceholder: 'Nama Anda',
    contactPlaceholder: 'Email atau WhatsApp',
    confirm: 'Kirim',
    sending: 'Mengirim…',
    orEmail: 'Atau email kami saja →',
    copy: 'Salin',
    copied: 'Tersalin',
    booked: (name: string, day: string, slot: string) =>
      `Terima kasih, ${name}. Pesan Anda untuk ${day} pukul ${slot} sudah kami terima, dan akan kami balas via email atau WhatsApp.`,
    errorFields: 'Mohon isi nama dan email atau nomor WhatsApp yang valid.',
    errorServer: 'Gagal mengirim saat ini. Silakan email kami langsung.',
  },
  footer: {
    note: 'Teknologi, brand, dan operasional · Indonesia',
  },
  modal: {
    close: 'Tutup',
  },
};

export const COPY: Record<Lang, Copy> = { en, id };
