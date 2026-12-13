'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  Copy,
  Check,
  Layers,
  Grid,
  Wrench,
  Menu,
  X,
  Plus,
  Minus,
  Send,
  User,
} from 'lucide-react';
import type { ProjectItem, SiteSettings, TeamMember } from '@/types/content';

type Lang = 'en' | 'id';

interface Props {
  site: SiteSettings;
  projects: ProjectItem[];
  team: TeamMember[];
}

const STATIC_COPY = {
  en: {
    nav: {
      about: 'About',
      capabilities: 'Capabilities',
      work: 'Work',
      team: 'Team',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'EST. 2026 — STUDIO & WORKSHOP',
      headline: ['ASSEMBLED', 'TO WORK.'],
      primaryCta: 'Start a Project',
      secondaryCta: 'Selected Work',
    },
    philosophy: {
      index: '01 / PHILOSOPHY',
      title: 'WHY RAKIT?',
      etymology:
        'ra·kit [v./n.] — Indonesian: to assemble from components; a wooden raft lashed together to move as one.',
      lead: 'Good software is rarely magic—it is thoughtful assembly grounded in how businesses actually run. Like a raft lashed together to cross rough water, every piece we ship has a clear operational job and zero dead weight.',
      principles: [
        {
          num: '01',
          title: 'Modular Assembly',
          description:
            'Combining the right tools, architecture, and ideas so systems stay composable, maintainable, and ready to scale without full rewrites.',
        },
        {
          num: '02',
          title: 'Hands-On Craft',
          description:
            'Direct execution from raw prototype to production. The engineers and designers you speak with are the exact people writing the code and shaping the interface.',
        },
        {
          num: '03',
          title: 'Built to Function',
          description:
            'Stripping away agency fluff and over-engineered features so every screen serves real workflows, protects operational efficiency, and simply works.',
        },
      ],
    },
    capabilities: {
      index: '02 / CAPABILITIES',
      title: 'WHAT WE BUILD',
      subtitle: 'Technical execution grounded in practical business outcomes.',
      items: [
        {
          code: 'C—01',
          icon: 'layers' as const,
          title: 'Product Engineering',
          description:
            'Full-stack web and mobile applications built with clean, scalable architecture—engineered to handle real daily operations reliably.',
          specs: ['Next.js & React', 'API & Data Modeling', 'Cloud Infrastructure'],
        },
        {
          code: 'C—02',
          icon: 'grid' as const,
          title: 'Interface & Design Systems',
          description:
            'Minimalist, functional UI/UX grounded in typographic clarity and modular systems that cut friction for both customers and internal teams.',
          specs: ['Design Tokens', 'Component Libraries', 'Interaction Specs'],
        },
        {
          code: 'C—03',
          icon: 'wrench' as const,
          title: 'Custom Tools & Prototyping',
          description:
            'Rapid MVPs, internal operational dashboards, and custom workflow integrations built to replace messy spreadsheets and manual bottlenecks.',
          specs: ['4-Week MVPs', 'Internal Dashboards', 'Workflow Automation'],
        },
      ],
    },
    work: {
      index: '03 / SELECTED WORK',
      title: 'BUILT & SHIPPED',
      allFilter: 'All',
      expandHint: 'Inspect Specs',
      collapseHint: 'Close Specs',
      viewCaseStudy: 'View Case Study',
      detail: {
        backBtn: 'Back to Selected Work',
        prevBtn: 'Prev',
        nextBtn: 'Next',
        client: 'CLIENT',
        year: 'YEAR',
        scope: 'SCOPE',
        stack: 'STACK',
        challengeTitle: '01 / THE CHALLENGE',
        approachTitle: '02 / ARCHITECTURE & ASSEMBLY',
        modulesTitle: '03 / SYSTEM MODULES',
        deliverablesTitle: '04 / DELIVERABLES SHIPPED',
        ctaTitle: 'Building something similar?',
        ctaBtn: 'Start a Project',
        nextProjectLabel: 'NEXT CASE STUDY',
      },
      labels: {
        year: 'YEAR',
        scope: 'SCOPE',
        stack: 'STACK',
        outcome: 'OUTCOME',
      },
    },
    team: {
      index: '04 / TEAM',
      title: 'THE WORKSHOP',
      subtitle:
        'Two software engineers and one business operator—combining disciplined engineering with practical commercial insight.',
    },
    contact: {
      index: '05 / INQUIRY',
      headline: "LET'S BUILD.",
      subline:
        'Whether you have a detailed technical spec or just a daily operational bottleneck—tell us what needs to work better.',
      directLabel: 'DIRECT EMAIL',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      socialLabel: 'CHANNELS',
      metaLabel: 'WORKSHOP DETAILS',
      metaRows: [
        { k: 'BASE', v: 'Indonesia (Remote Worldwide)' },
        { k: 'TIMEZONE', v: 'WIB / UTC+7' },
        { k: 'RESPONSE', v: 'Within 24 Business Hours' },
      ],
      form: {
        nameLabel: 'NAME',
        namePlaceholder: 'Your name or organization',
        emailLabel: 'EMAIL',
        emailPlaceholder: 'you@company.com',
        scopeLabel: 'FOCUS AREA',
        scopes: ['Product Engineering', 'Design System', 'Custom Tool / MVP'],
        briefLabel: 'PROJECT BRIEF',
        briefPlaceholder:
          'Tell us what you are building, your timeline, and the core problem to solve...',
        submit: 'Send Inquiry',
        submitting: 'Sending...',
        errorRequired: 'Please complete your name, a valid email, and a short project brief.',
        errorServer: 'Could not send inquiry right now. Please email us directly.',
        successTitle: 'INQUIRY RECEIVED',
        successBody:
          'Thank you. Your brief has been received—we will respond within 24 business hours.',
        resetBtn: 'Send Another Brief',
      },
    },
    footer: {
      copyright: '© 2026 Rakit Works',
      backToTop: 'Top',
    },
    toast: {
      emailCopied: 'Email copied to clipboard',
      inquirySent: 'Project inquiry received',
    },
  },
  id: {
    nav: {
      about: 'Tentang',
      capabilities: 'Kapabilitas',
      work: 'Karya',
      team: 'Tim',
      contact: 'Kontak',
    },
    hero: {
      eyebrow: 'EST. 2026 — STUDIO & BENGKEL DIGITAL',
      headline: ['DIRAKIT', 'UNTUK BEKERJA.'],
      primaryCta: 'Mulai Proyek',
      secondaryCta: 'Karya Pilihan',
    },
    philosophy: {
      index: '01 / FILOSOFI',
      title: 'MENGAPA RAKIT?',
      etymology:
        'ra·kit [v./n.] — menyusun dari komponen terpisah; perahu kayu yang diikat menyatu agar melaju bersama.',
      lead: 'Perangkat lunak yang baik bukan sulap—melainkan perakitan yang teliti dan berpijak pada cara bisnis berjalan. Seperti rakit yang diikat kuat menembus arus, setiap komponen punya peran operasional yang jelas tanpa beban berlebih.',
      principles: [
        {
          num: '01',
          title: 'Perakitan Modular',
          description:
            'Memadukan arsitektur, perkakas, dan gagasan yang tepat agar sistem tetap terstruktur, mudah dirawat, dan siap berkembang tanpa bongkar ulang.',
        },
        {
          num: '02',
          title: 'Eksekusi Langsung',
          description:
            'Dikerjakan langsung dari prototipe mentah hingga produksi. Insinyur dan desainer yang berdiskusi dengan Anda adalah orang yang menulis kodenya.',
        },
        {
          num: '03',
          title: 'Dibuat Berfungsi',
          description:
            'Memangkas basa-basi agensi dan fitur berlebihan agar setiap layar melayani alur kerja nyata, menjaga efisiensi bisnis, dan bekerja andal setiap hari.',
        },
      ],
    },
    capabilities: {
      index: '02 / KAPABILITAS',
      title: 'YANG KAMI BANGUN',
      subtitle: 'Eksekusi teknis yang berpijak pada dampak bisnis nyata.',
      items: [
        {
          code: 'C—01',
          icon: 'layers' as const,
          title: 'Rekayasa Produk',
          description:
            'Aplikasi web dan seluler full-stack dengan arsitektur bersih dan terukur—dirancang tangguh menopang operasional harian.',
          specs: ['Next.js & React', 'API & Pemodelan Data', 'Infrastruktur Cloud'],
        },
        {
          code: 'C—02',
          icon: 'grid' as const,
          title: 'Antarmuka & Sistem Desain',
          description:
            'UI/UX minimalis dan fungsional berbasis kejelasan tipografi dan sistem modular yang memangkas hambatan bagi pelanggan maupun tim internal.',
          specs: ['Token Desain', 'Pustaka Komponen', 'Spesifikasi Interaksi'],
        },
        {
          code: 'C—03',
          icon: 'wrench' as const,
          title: 'Perkakas Khusus & Prototipe',
          description:
            'Pengembangan MVP cepat, dasbor operasional internal, dan integrasi alur kerja untuk menggantikan spreadsheet rumit dan proses manual.',
          specs: ['MVP 4 Minggu', 'Dasbor Internal', 'Otomasi Alur Kerja'],
        },
      ],
    },
    work: {
      index: '03 / KARYA PILIHAN',
      title: 'DIRAKIT & DILUNCURKAN',
      allFilter: 'Semua',
      expandHint: 'Lihat Spesifikasi',
      collapseHint: 'Tutup Spesifikasi',
      viewCaseStudy: 'Buka Studi Kasus',
      detail: {
        backBtn: 'Kembali ke Karya Pilihan',
        prevBtn: 'Sebelumnya',
        nextBtn: 'Berikutnya',
        client: 'KLIEN',
        year: 'TAHUN',
        scope: 'LINGKUP',
        stack: 'TEKNOLOGI',
        challengeTitle: '01 / TANTANGAN',
        approachTitle: '02 / ARSITEKTUR & PERAKITAN',
        modulesTitle: '03 / MODUL SISTEM',
        deliverablesTitle: '04 / HASIL YANG DISERAHKAN',
        ctaTitle: 'Sedang membangun proyek serupa?',
        ctaBtn: 'Mulai Proyek',
        nextProjectLabel: 'STUDI KASUS BERIKUTNYA',
      },
      labels: {
        year: 'TAHUN',
        scope: 'LINGKUP',
        stack: 'TEKNOLOGI',
        outcome: 'HASIL',
      },
    },
    team: {
      index: '04 / TIM',
      title: 'ORANG DI BALIK RAKIT',
      subtitle:
        'Dua programmer dan satu praktisi bisnis—memadukan rekayasa perangkat lunak yang rapi dengan ketajaman operasional.',
    },
    contact: {
      index: '05 / DISKUSI PROYEK',
      headline: 'MARI MERAKIT.',
      subline:
        'Baik Anda sudah memiliki spesifikasi teknis lengkap maupun sekadar hambatan operasional harian—ceritakan apa yang perlu kami bantu bangun.',
      directLabel: 'EMAIL LANGSUNG',
      copyBtn: 'Salin',
      copiedBtn: 'Tersalin',
      socialLabel: 'KANAL',
      metaLabel: 'DETAIL BENGKEL',
      metaRows: [
        { k: 'BASIS', v: 'Indonesia (Remote Global)' },
        { k: 'ZONA WAKTU', v: 'WIB / UTC+7' },
        { k: 'RESPON', v: 'Dalam 24 Jam Kerja' },
      ],
      form: {
        nameLabel: 'NAMA',
        namePlaceholder: 'Nama Anda atau perusahaan',
        emailLabel: 'EMAIL',
        emailPlaceholder: 'anda@perusahaan.com',
        scopeLabel: 'FOKUS PROYEK',
        scopes: ['Rekayasa Produk', 'Sistem Desain', 'Perkakas Khusus / MVP'],
        briefLabel: 'RINGKASAN PROYEK',
        briefPlaceholder:
          'Ceritakan apa yang sedang dibangun, target waktu, dan masalah utama yang ingin diselesaikan...',
        submit: 'Kirim Ringkasan',
        submitting: 'Mengirim...',
        errorRequired: 'Mohon isi nama, alamat email yang valid, dan ringkasan proyek singkat.',
        errorServer: 'Gagal mengirim ringkasan saat ini. Silakan hubungi kami via email langsung.',
        successTitle: 'RINGKASAN DITERIMA',
        successBody:
          'Terima kasih. Ringkasan proyek Anda telah diterima—kami akan membalas dalam 24 jam kerja.',
        resetBtn: 'Kirim Ringkasan Lain',
      },
    },
    footer: {
      copyright: '© 2026 Rakit Works',
      backToTop: 'Atas',
    },
    toast: {
      emailCopied: 'Email disalin ke papan klip',
      inquirySent: 'Ringkasan proyek diterima',
    },
  },
};

function BrandMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
      <rect x="2" y="3" width="13" height="4" fill="#111111" />
      <rect x="17" y="3" width="5" height="4" fill="#FF4D00" />
      <rect x="2" y="10" width="20" height="4" fill="#111111" />
      <rect x="2" y="17" width="8" height="4" fill="#111111" />
      <rect x="12" y="17" width="10" height="4" fill="#111111" />
    </svg>
  );
}

function CapabilityIcon({ type }: { type: 'layers' | 'grid' | 'wrench' }) {
  const cls = 'w-5 h-5 text-[#111111] group-hover:text-[#FF4D00] transition-colors duration-200';
  if (type === 'layers') return <Layers className={cls} strokeWidth={1.75} />;
  if (type === 'grid') return <Grid className={cls} strokeWidth={1.75} />;
  return <Wrench className={cls} strokeWidth={1.75} />;
}

export default function RakitWorksClient({ site, projects, team }: Props) {
  const [lang, setLang] = useState<Lang>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [expandedProject, setExpandedProject] = useState<string | null>(projects[0]?.slug ?? null);
  const [activeProjectSlug, setActiveProjectSlug] = useState<string | null>(null);

  const [formState, setFormState] = useState({ name: '', email: '', scope: 0, brief: '' });
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedBrief, setSubmittedBrief] = useState<{
    name: string;
    email: string;
    scope: string;
    brief: string;
    timestamp: string;
  } | null>(null);

  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const t = STATIC_COPY[lang];

  const triggerToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(''), 2800);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const sections = ['about', 'capabilities', 'work', 'team', 'contact'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      let current = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) current = id;
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!activeProjectSlug) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProjectSlug(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProjectSlug]);

  const openCaseStudy = (slug: string) => {
    setActiveProjectSlug(slug);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeCaseStudy = (targetSection = 'work') => {
    setActiveProjectSlug(null);
    setTimeout(() => {
      const el = document.getElementById(targetSection);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 60);
  };

  const startProjectFromCaseStudy = (scopeIndex: number | null) => {
    setFormState((prev) => ({ ...prev, scope: scopeIndex ?? 0 }));
    setActiveProjectSlug(null);
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => nameInputRef.current?.focus(), 450);
    }, 60);
  };

  const scrollToSection = (id: string, focusForm = false) => {
    setMobileMenuOpen(false);
    const performScroll = () => {
      if (id === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (focusForm) setTimeout(() => nameInputRef.current?.focus(), 450);
      }
    };
    if (activeProjectSlug) {
      setActiveProjectSlug(null);
      setTimeout(performScroll, 60);
    } else {
      performScroll();
    }
  };

  const handleCopyEmail = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(site.email);
      ok = true;
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = site.email;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        ok = true;
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      triggerToast(`${site.email} — ${t.toast.emailCopied}`);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedBrief = formState.brief.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName || !emailValid || trimmedBrief.length < 6) {
      setFormError(t.contact.form.errorRequired);
      return;
    }

    setFormError('');
    setSubmitting(true);
    const chosenScope = t.contact.form.scopes[formState.scope] || t.contact.form.scopes[0];

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          scope: chosenScope,
          brief: trimmedBrief,
        }),
      });
      if (!res.ok) throw new Error('Request failed');

      setSubmittedBrief({
        name: trimmedName,
        email: trimmedEmail,
        scope: chosenScope,
        brief: trimmedBrief,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
      setFormState({ name: '', email: '', scope: 0, brief: '' });
      triggerToast(t.toast.inquirySent);
    } catch {
      setFormError(t.contact.form.errorServer);
    } finally {
      setSubmitting(false);
    }
  };

  const categories = ['ALL', ...Array.from(new Set(projects.map((p) => p.category)))];
  const visibleProjects =
    selectedCategory === 'ALL' ? projects : projects.filter((p) => p.category === selectedCategory);

  const navItems = [
    { id: 'about', label: t.nav.about },
    { id: 'capabilities', label: t.nav.capabilities },
    { id: 'work', label: t.nav.work },
    { id: 'team', label: t.nav.team },
    { id: 'contact', label: t.nav.contact },
  ];

  const activeProjectIndex = activeProjectSlug
    ? projects.findIndex((p) => p.slug === activeProjectSlug)
    : -1;
  const activeProject = activeProjectIndex >= 0 ? projects[activeProjectIndex] : null;
  const prevProject =
    activeProjectIndex >= 0
      ? projects[(activeProjectIndex - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    activeProjectIndex >= 0 ? projects[(activeProjectIndex + 1) % projects.length] : null;

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111111] selection:bg-[#FF4D00] selection:text-white overflow-x-hidden">
      {/* 1. MINIMAL TOP NAVIGATION */}
      <header className="sticky top-0 z-40 bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-[#E5E5E5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => scrollToSection('top')}
            className="flex items-center gap-3 group text-left focus:outline-none"
            aria-label="Rakit Works Home"
          >
            <BrandMark />
            <span className="font-bold tracking-[-0.03em] text-sm sm:text-base uppercase text-[#111111] group-hover:text-[#FF4D00] transition-colors">
              RAKIT WORKS
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
            {navItems.map((item) => {
              const isActive = activeProject ? item.id === 'work' : activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-medium transition-colors py-1 border-b ${
                    isActive
                      ? 'text-[#111111] border-[#FF4D00]'
                      : 'text-[#525252] border-transparent hover:text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <div className="h-4 w-px bg-[#E5E5E5]" aria-hidden="true" />

            <div className="flex items-center font-mono-tech text-xs border border-[#E5E5E5]">
              {(['en', 'id'] as const).map((code, i) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-2.5 py-1 uppercase transition-colors ${i === 1 ? 'border-l border-[#E5E5E5]' : ''} ${
                    lang === code
                      ? 'bg-[#111111] text-[#FAFAFA] font-medium'
                      : 'bg-transparent text-[#525252] hover:text-[#111111]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </nav>

          <div className="flex md:hidden items-center gap-3">
            <div className="flex items-center font-mono-tech text-xs border border-[#E5E5E5]">
              {(['en', 'id'] as const).map((code, i) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-2 py-1 uppercase ${i === 1 ? 'border-l border-[#E5E5E5]' : ''} ${
                    lang === code ? 'bg-[#111111] text-[#FAFAFA]' : 'text-[#525252]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 border border-[#E5E5E5] text-[#111111]"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E5E5E5] bg-[#FAFAFA]">
            <div className="grid grid-cols-2 divide-x divide-y divide-[#E5E5E5]">
              {navItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="px-5 py-4 text-left flex items-center justify-between hover:bg-[#F2F2F2]"
                >
                  <span className="text-sm font-medium text-[#111111]">{item.label}</span>
                  <span className="font-mono-tech text-[11px] text-[#737373]">0{idx + 1}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>
        {activeProject ? (
          <article aria-label={activeProject.name}>
            <div className="border-b border-[#E5E5E5] bg-[#FAFAFA]">
              <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => closeCaseStudy('work')}
                  className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase text-[#111111] hover:text-[#FF4D00] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t.work.detail.backBtn}</span>
                </button>

                {prevProject && nextProject && (
                  <div className="flex items-center gap-4 font-mono-tech text-xs">
                    <span className="text-[#737373]">
                      {activeProject.order} / 0{projects.length}
                    </span>
                    <div className="flex items-center border border-[#E5E5E5]">
                      <button
                        type="button"
                        onClick={() => openCaseStudy(prevProject.slug)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-[#111111] hover:bg-[#111111] hover:text-[#FAFAFA] transition-colors"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>{t.work.detail.prevBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openCaseStudy(nextProject.slug)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 border-l border-[#E5E5E5] text-[#111111] hover:bg-[#111111] hover:text-[#FAFAFA] transition-colors"
                      >
                        <span>{t.work.detail.nextBtn}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <section className="border-b border-[#E5E5E5]">
              <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-16 pb-10 sm:pb-14">
                <div className="flex flex-wrap items-center gap-3 mb-6 font-mono-tech text-xs uppercase">
                  <span className="text-[#FF4D00]">CASE STUDY {activeProject.order}</span>
                  <span className="text-[#D4D4D4]">/</span>
                  <span className="px-2.5 py-1 border border-[#D4D4D4] text-[#404040]">
                    {activeProject.category}
                  </span>
                  <span className="text-[#737373]">{activeProject.year}</span>
                </div>

                <h1 className="display-contact font-extrabold uppercase text-[#111111] mb-6">
                  {activeProject.name}
                </h1>
                <p className="text-lg sm:text-2xl leading-relaxed text-[#333333] max-w-3xl">
                  {lang === 'en' ? activeProject.summaryEn : activeProject.summaryId}
                </p>
              </div>

              <div className="border-t border-[#E5E5E5]">
                <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E5E5E5]">
                  <div className="px-5 sm:px-8 lg:px-12 py-6">
                    <p className="font-mono-tech text-[11px] uppercase text-[#737373] mb-1.5">{t.work.detail.client}</p>
                    <p className="text-sm font-semibold text-[#111111]">{activeProject.client}</p>
                  </div>
                  <div className="px-5 sm:px-8 lg:px-12 py-6">
                    <p className="font-mono-tech text-[11px] uppercase text-[#737373] mb-1.5">{t.work.detail.year}</p>
                    <p className="font-mono-tech text-sm font-medium text-[#111111]">{activeProject.year}</p>
                  </div>
                  <div className="px-5 sm:px-8 lg:px-12 py-6 sm:border-t lg:border-t-0 border-[#E5E5E5]">
                    <p className="font-mono-tech text-[11px] uppercase text-[#737373] mb-1.5">{t.work.detail.scope}</p>
                    <p className="text-sm text-[#111111]">
                      {lang === 'en' ? activeProject.scopeEn : activeProject.scopeId}
                    </p>
                  </div>
                  <div className="px-5 sm:px-8 lg:px-12 py-6 sm:border-t lg:border-t-0 border-[#E5E5E5]">
                    <p className="font-mono-tech text-[11px] uppercase text-[#737373] mb-1.5">{t.work.detail.stack}</p>
                    <p className="font-mono-tech text-xs leading-relaxed text-[#111111]">{activeProject.stack}</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="border-b border-[#E5E5E5] bg-[#F4F4F4]">
              <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E5E5E5]">
                {activeProject.metrics.map((metric) => (
                  <div key={metric.value + metric.labelEn} className="px-5 sm:px-8 lg:px-12 py-8 sm:py-10">
                    <p className="text-4xl sm:text-5xl font-extrabold tracking-[-0.04em] text-[#111111] mb-2">
                      {metric.value}
                    </p>
                    <p className="font-mono-tech text-xs uppercase tracking-[0.05em] text-[#525252]">
                      {lang === 'en' ? metric.labelEn : metric.labelId}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="border-b border-[#E5E5E5]">
              <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E5E5E5]">
                <div className="lg:col-span-6 px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
                  <p className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[#FF4D00] mb-4">
                    {t.work.detail.challengeTitle}
                  </p>
                  <p className="text-base sm:text-lg leading-relaxed text-[#262626]">
                    {lang === 'en' ? activeProject.challengeEn : activeProject.challengeId}
                  </p>
                </div>
                <div className="lg:col-span-6 px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
                  <p className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[#FF4D00] mb-4">
                    {t.work.detail.approachTitle}
                  </p>
                  <p className="text-base sm:text-lg leading-relaxed text-[#262626]">
                    {lang === 'en' ? activeProject.approachEn : activeProject.approachId}
                  </p>
                </div>
              </div>
            </section>

            <section className="border-b border-[#E5E5E5]">
              <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
                <p className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[#FF4D00] mb-6">
                  {t.work.detail.modulesTitle}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E5E5E5] mb-14">
                  {activeProject.modules.map((mod) => (
                    <div key={mod.code} className="border-r border-b border-[#E5E5E5] p-6 bg-[#FAFAFA] hover:bg-[#F4F4F4] transition-colors">
                      <div className="flex items-center justify-between mb-5">
                        <span className="font-mono-tech text-xs text-[#FF4D00] font-medium">{mod.code}</span>
                        <span className="w-2 h-2 bg-[#111111]" aria-hidden="true" />
                      </div>
                      <h3 className="text-lg font-bold tracking-[-0.02em] text-[#111111] mb-2">
                        {lang === 'en' ? mod.nameEn : mod.nameId}
                      </h3>
                      <p className="text-sm text-[#525252] leading-relaxed">
                        {lang === 'en' ? mod.descEn : mod.descId}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#E5E5E5] pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-4">
                    <p className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[#737373]">
                      {t.work.detail.deliverablesTitle}
                    </p>
                  </div>
                  <div className="lg:col-span-8">
                    <ul className="divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
                      {(lang === 'en' ? activeProject.deliverablesEn : activeProject.deliverablesId).map(
                        (item, idx) => (
                          <li key={item} className="py-4 flex items-start gap-4 text-sm sm:text-base text-[#111111]">
                            <span className="font-mono-tech text-xs text-[#FF4D00] pt-1">0{idx + 1}</span>
                            <span>{item}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {nextProject && (
              <section className="border-b border-[#E5E5E5]">
                <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E5E5E5]">
                  <div className="px-5 sm:px-8 lg:px-12 py-12 flex flex-col justify-between gap-6">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#111111]">
                      {t.work.detail.ctaTitle}
                    </h2>
                    <div>
                      <button
                        type="button"
                        onClick={() => startProjectFromCaseStudy(activeProject.scopeIndex)}
                        className="inline-flex items-center gap-2.5 bg-[#111111] text-[#FAFAFA] hover:bg-[#FF4D00] px-6 py-3.5 text-sm font-semibold transition-colors"
                      >
                        <span>{t.work.detail.ctaBtn}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openCaseStudy(nextProject.slug)}
                    className="group text-left px-5 sm:px-8 lg:px-12 py-12 hover:bg-[#F4F4F4] transition-colors flex flex-col justify-between gap-6"
                  >
                    <span className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[#737373]">
                      {t.work.detail.nextProjectLabel} — {nextProject.order}
                    </span>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111111] group-hover:text-[#FF4D00] transition-colors">
                        {nextProject.name}
                      </span>
                      <ArrowRight className="w-6 h-6 text-[#111111] group-hover:text-[#FF4D00] group-hover:translate-x-1 transition-all shrink-0" />
                    </div>
                  </button>
                </div>
              </section>
            )}
          </article>
        ) : (
          <>
            {/* 2. HERO */}
            <section className="border-b border-[#E5E5E5]">
              <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-16 lg:pt-24 pb-10 sm:pb-14 lg:pb-16">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8 sm:mb-12">
                  <p className="font-mono-tech text-xs tracking-[0.08em] uppercase text-[#525252]">
                    {t.hero.eyebrow}
                  </p>
                  <div className="flex items-center gap-2 font-mono-tech text-xs tracking-[0.06em] uppercase text-[#111111]">
                    <span className="w-2 h-2 bg-[#FF4D00] inline-block" aria-hidden="true" />
                    <span>{lang === 'en' ? site.availabilityEn : site.availabilityId}</span>
                  </div>
                </div>

                <h1 className="display-hero font-extrabold uppercase text-[#111111] break-words">
                  {t.hero.headline.map((line, i) => (
                    <span key={line} className="block">
                      {i === 1 ? (
                        <>
                          {line.slice(0, -1)}
                          <span className="text-[#FF4D00]">{line.slice(-1)}</span>
                        </>
                      ) : (
                        line
                      )}
                    </span>
                  ))}
                </h1>
              </div>

              <div className="border-t border-[#E5E5E5]">
                <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-7 px-5 sm:px-8 lg:px-12 py-7 sm:py-9 lg:border-r border-[#E5E5E5]">
                    <p className="text-base sm:text-lg leading-relaxed text-[#333333] max-w-2xl">
                      {lang === 'en' ? site.heroIntroEn : site.heroIntroId}
                    </p>
                  </div>
                  <div className="lg:col-span-5 px-5 sm:px-8 lg:px-12 py-7 sm:py-9 border-t lg:border-t-0 border-[#E5E5E5] flex flex-wrap items-center gap-4 lg:justify-end">
                    <button
                      type="button"
                      onClick={() => scrollToSection('contact', true)}
                      className="inline-flex items-center gap-2.5 bg-[#111111] text-[#FAFAFA] hover:bg-[#FF4D00] px-6 py-3.5 text-sm font-semibold tracking-tight transition-colors duration-200"
                    >
                      <span>{t.hero.primaryCta}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection('work')}
                      className="inline-flex items-center gap-2 border border-[#111111] text-[#111111] hover:border-[#FF4D00] hover:text-[#FF4D00] px-5 py-3.5 text-sm font-medium tracking-tight transition-colors duration-200"
                    >
                      <span>{t.hero.secondaryCta}</span>
                      <ArrowDown className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. PHILOSOPHY */}
            <section id="about" className="border-b border-[#E5E5E5] scroll-mt-16">
              <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-4 px-5 sm:px-8 lg:px-12 py-12 lg:py-20 lg:border-r border-[#E5E5E5]">
                  <div className="lg:sticky lg:top-24">
                    <p className="font-mono-tech text-xs tracking-[0.08em] uppercase text-[#FF4D00] mb-4">
                      {t.philosophy.index}
                    </p>
                    <h2 className="text-4xl sm:text-5xl font-bold tracking-[-0.04em] leading-[0.95] uppercase text-[#111111] mb-6">
                      {t.philosophy.title}
                    </h2>
                    <div className="border-t border-[#E5E5E5] pt-5">
                      <p className="font-mono-tech text-xs leading-relaxed text-[#525252]">
                        {t.philosophy.etymology}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-8 border-t lg:border-t-0 border-[#E5E5E5]">
                  <div className="px-5 sm:px-8 lg:px-12 py-10 lg:py-16 border-b border-[#E5E5E5]">
                    <p className="text-xl sm:text-2xl font-medium tracking-[-0.02em] leading-snug text-[#111111] max-w-3xl">
                      {t.philosophy.lead}
                    </p>
                  </div>
                  <div className="divide-y divide-[#E5E5E5]">
                    {t.philosophy.principles.map((item) => (
                      <div
                        key={item.num}
                        className="group px-5 sm:px-8 lg:px-12 py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start hover:bg-[#F4F4F4] transition-colors duration-200"
                      >
                        <div className="sm:col-span-3">
                          <span className="text-5xl lg:text-7xl font-bold tracking-[-0.05em] leading-none text-neutral-200 group-hover:text-[#FF4D00] transition-colors duration-200 select-none">
                            {item.num}
                          </span>
                        </div>
                        <div className="sm:col-span-9 pt-1">
                          <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.03em] text-[#111111] mb-2.5">
                            {item.title}
                          </h3>
                          <p className="text-sm sm:text-base leading-relaxed text-[#525252] max-w-xl">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 4. CAPABILITIES */}
            <section id="capabilities" className="border-b border-[#E5E5E5] scroll-mt-16">
              <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <p className="font-mono-tech text-xs tracking-[0.08em] uppercase text-[#FF4D00] mb-3">
                    {t.capabilities.index}
                  </p>
                  <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] leading-[0.95] uppercase text-[#111111]">
                    {t.capabilities.title}
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-[#525252] max-w-sm">{t.capabilities.subtitle}</p>
              </div>

              <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24">
                <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#E5E5E5]">
                  {t.capabilities.items.map((cap) => (
                    <article
                      key={cap.code}
                      className="group relative border-r border-b border-[#E5E5E5] p-6 sm:p-8 lg:p-10 bg-[#FAFAFA] hover:bg-[#F4F4F4] transition-colors duration-200 flex flex-col justify-between"
                    >
                      <div className="absolute top-0 left-0 right-0 h-[2px] bg-transparent group-hover:bg-[#FF4D00] transition-colors duration-200" />
                      <div>
                        <div className="flex items-center justify-between mb-8">
                          <span className="font-mono-tech text-xs text-[#737373] tracking-wider">{cap.code}</span>
                          <CapabilityIcon type={cap.icon} />
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.03em] text-[#111111] mb-3">
                          {cap.title}
                        </h3>
                        <p className="text-sm sm:text-base leading-relaxed text-[#525252] mb-8">{cap.description}</p>
                      </div>
                      <ul className="border-t border-[#E5E5E5] pt-5 space-y-2">
                        {cap.specs.map((spec) => (
                          <li key={spec} className="font-mono-tech text-xs text-[#404040] flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-[#111111] group-hover:bg-[#FF4D00] transition-colors" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* 5. SELECTED WORK */}
            <section id="work" className="border-b border-[#E5E5E5] scroll-mt-16">
              <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-8">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                  <div>
                    <p className="font-mono-tech text-xs tracking-[0.08em] uppercase text-[#FF4D00] mb-3">
                      {t.work.index}
                    </p>
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] leading-[0.95] uppercase text-[#111111]">
                      {t.work.title}
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`font-mono-tech text-xs uppercase px-3.5 py-2 border transition-colors ${
                          selectedCategory === cat
                            ? 'bg-[#111111] text-[#FAFAFA] border-[#111111]'
                            : 'bg-transparent text-[#525252] border-[#E5E5E5] hover:border-[#111111] hover:text-[#111111]'
                        }`}
                      >
                        {cat === 'ALL' ? t.work.allFilter : cat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24">
                <div className="border-t border-[#E5E5E5]">
                  {visibleProjects.map((project) => {
                    const isOpen = expandedProject === project.slug;
                    return (
                      <div
                        key={project.slug}
                        className={`border-b border-[#E5E5E5] transition-colors duration-200 ${
                          isOpen ? 'bg-[#F4F4F4]' : 'hover:bg-[#F5F5F5]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setExpandedProject(isOpen ? null : project.slug)}
                          aria-expanded={isOpen}
                          className="w-full text-left py-7 sm:py-9 px-2 sm:px-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center group"
                        >
                          <div className="lg:col-span-1 flex items-center justify-between lg:justify-start">
                            <span
                              className={`font-mono-tech text-sm font-medium transition-colors ${
                                isOpen ? 'text-[#FF4D00]' : 'text-[#737373] group-hover:text-[#FF4D00]'
                              }`}
                            >
                              {project.order}
                            </span>
                            <span className="lg:hidden font-mono-tech text-[11px] uppercase px-2.5 py-1 border border-[#D4D4D4] text-[#404040]">
                              {project.category}
                            </span>
                          </div>

                          <div className="lg:col-span-4">
                            <h3 className="text-2xl lg:text-4xl font-bold tracking-[-0.03em] text-[#111111] group-hover:translate-x-1 transition-transform duration-200">
                              {project.name}
                            </h3>
                          </div>

                          <div className="hidden lg:block lg:col-span-2">
                            <span className="font-mono-tech text-xs uppercase px-2.5 py-1 border border-[#D4D4D4] text-[#404040] bg-[#FAFAFA]">
                              {project.category}
                            </span>
                          </div>

                          <div className="lg:col-span-4">
                            <p className="text-sm text-[#525252] leading-relaxed">
                              {lang === 'en' ? project.summaryEn : project.summaryId}
                            </p>
                          </div>

                          <div className="lg:col-span-1 flex items-center lg:justify-end gap-2">
                            <span className="lg:hidden font-mono-tech text-xs text-[#111111]">
                              {isOpen ? t.work.collapseHint : t.work.expandHint}
                            </span>
                            <span
                              className={`w-8 h-8 border flex items-center justify-center transition-colors ${
                                isOpen
                                  ? 'border-[#FF4D00] bg-[#FF4D00] text-white'
                                  : 'border-[#D4D4D4] text-[#111111] group-hover:border-[#111111]'
                              }`}
                            >
                              {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                            </span>
                          </div>
                        </button>

                        {isOpen && (
                          <div className="border-t border-[#E5E5E5] px-2 sm:px-4 py-6 sm:py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 bg-[#FAFAFA]">
                            <div className="lg:col-span-1 hidden lg:block" />
                            <div className="lg:col-span-2">
                              <p className="font-mono-tech text-[11px] uppercase text-[#737373] mb-1.5">{t.work.labels.year}</p>
                              <p className="font-mono-tech text-sm font-medium text-[#111111]">{project.year}</p>
                            </div>
                            <div className="lg:col-span-3">
                              <p className="font-mono-tech text-[11px] uppercase text-[#737373] mb-1.5">{t.work.labels.scope}</p>
                              <p className="text-sm text-[#262626]">{lang === 'en' ? project.scopeEn : project.scopeId}</p>
                            </div>
                            <div className="lg:col-span-3">
                              <p className="font-mono-tech text-[11px] uppercase text-[#737373] mb-1.5">{t.work.labels.stack}</p>
                              <p className="font-mono-tech text-xs leading-relaxed text-[#262626]">{project.stack}</p>
                            </div>
                            <div className="lg:col-span-3 flex flex-col justify-between gap-4">
                              <div>
                                <p className="font-mono-tech text-[11px] uppercase text-[#FF4D00] mb-1.5">{t.work.labels.outcome}</p>
                                <p className="text-sm font-medium text-[#111111]">
                                  {lang === 'en' ? project.outcomeEn : project.outcomeId}
                                </p>
                              </div>
                              <div>
                                <button
                                  type="button"
                                  onClick={() => openCaseStudy(project.slug)}
                                  className="inline-flex items-center gap-2 bg-[#111111] text-[#FAFAFA] hover:bg-[#FF4D00] px-4 py-2.5 font-mono-tech text-xs uppercase transition-colors"
                                >
                                  <span>{t.work.viewCaseStudy}</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 6. TEAM */}
            <section id="team" className="border-b border-[#E5E5E5] scroll-mt-16">
              <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <p className="font-mono-tech text-xs tracking-[0.08em] uppercase text-[#FF4D00] mb-3">
                    {t.team.index}
                  </p>
                  <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] leading-[0.95] uppercase text-[#111111]">
                    {t.team.title}
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-[#525252] max-w-md">{t.team.subtitle}</p>
              </div>

              <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24">
                <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#E5E5E5]">
                  {team.map((member) => (
                    <article
                      key={member.slug}
                      className="group relative border-r border-b border-[#E5E5E5] p-6 sm:p-8 lg:p-10 bg-[#FAFAFA] hover:bg-[#F4F4F4] transition-colors duration-200 flex flex-col justify-between"
                    >
                      <div className="absolute top-0 left-0 right-0 h-[2px] bg-transparent group-hover:bg-[#FF4D00] transition-colors duration-200" />
                      <div>
                        <div className="flex items-center justify-between mb-8">
                          <span className="font-mono-tech text-xs text-[#737373] tracking-wider">{member.code}</span>
                          <div className="w-10 h-10 border border-[#E5E5E5] group-hover:border-[#111111] flex items-center justify-center bg-[#FAFAFA] transition-colors">
                            <User className="w-4 h-4 text-[#111111] group-hover:text-[#FF4D00] transition-colors" strokeWidth={1.75} />
                          </div>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.03em] text-[#111111] mb-1">
                          {member.name}
                        </h3>
                        <p className="font-mono-tech text-xs uppercase tracking-[0.06em] text-[#FF4D00] mb-5">
                          {lang === 'en' ? member.roleEn : member.roleId}
                        </p>
                        <p className="text-sm leading-relaxed text-[#525252] mb-8">
                          {lang === 'en' ? member.bioEn : member.bioId}
                        </p>
                      </div>
                      <div className="border-t border-[#E5E5E5] pt-4">
                        <p className="font-mono-tech text-xs text-[#404040]">
                          {lang === 'en' ? member.focusEn : member.focusId}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* 7. CONTACT */}
            <section id="contact" className="border-b border-[#E5E5E5] scroll-mt-16">
              <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-10 border-b border-[#E5E5E5]">
                <p className="font-mono-tech text-xs tracking-[0.08em] uppercase text-[#FF4D00] mb-4">
                  {t.contact.index}
                </p>
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                  <h2 className="display-contact font-extrabold uppercase text-[#111111]">
                    {t.contact.headline.slice(0, -1)}
                    <span className="text-[#FF4D00]">.</span>
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-[#525252] max-w-md">
                    {t.contact.subline}
                  </p>
                </div>
              </div>

              <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 px-5 sm:px-8 lg:px-12 py-10 sm:py-14 lg:border-r border-[#E5E5E5] flex flex-col justify-between gap-10">
                  <div>
                    <p className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[#737373] mb-3">
                      {t.contact.directLabel}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 border-b border-[#111111] pb-4">
                      <span className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#111111] break-all">
                        {site.email}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className={`ml-auto inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase px-3 py-1.5 border transition-colors ${
                          copied
                            ? 'border-[#FF4D00] bg-[#FF4D00] text-white'
                            : 'border-[#E5E5E5] text-[#111111] hover:border-[#111111]'
                        }`}
                      >
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? t.contact.copiedBtn : t.contact.copyBtn}</span>
                      </button>
                    </div>

                    <div className="mt-10">
                      <p className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[#737373] mb-4">
                        {t.contact.metaLabel}
                      </p>
                      <dl className="divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
                        {t.contact.metaRows.map((row) => (
                          <div key={row.k} className="py-3 flex items-center justify-between gap-4 text-sm">
                            <dt className="font-mono-tech text-xs text-[#737373]">{row.k}</dt>
                            <dd className="text-[#111111] font-medium text-right">{row.v}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>

                  <div>
                    <p className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[#737373] mb-4">
                      {t.contact.socialLabel}
                    </p>
                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                      {site.socials.map((social) => (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-medium text-[#111111] hover:text-[#FF4D00] transition-colors"
                        >
                          <span>{social.label}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 px-5 sm:px-8 lg:px-12 py-10 sm:py-14 border-t lg:border-t-0 border-[#E5E5E5]">
                  {submittedBrief ? (
                    <div className="border border-[#111111] p-6 sm:p-8 bg-[#FAFAFA]">
                      <div className="flex items-center gap-2 font-mono-tech text-xs text-[#FF4D00] mb-3">
                        <Check className="w-4 h-4" />
                        <span>{t.contact.form.successTitle}</span>
                        <span className="text-[#737373] ml-auto">{submittedBrief.timestamp}</span>
                      </div>
                      <p className="text-base text-[#111111] leading-relaxed mb-6">
                        {t.contact.form.successBody}
                      </p>
                      <div className="border-t border-[#E5E5E5] pt-4 mb-6 space-y-1.5 font-mono-tech text-xs text-[#525252]">
                        <p>
                          <span className="text-[#111111]">FROM:</span> {submittedBrief.name} ({submittedBrief.email})
                        </p>
                        <p>
                          <span className="text-[#111111]">FOCUS:</span> {submittedBrief.scope}
                        </p>
                        <p className="truncate">
                          <span className="text-[#111111]">BRIEF:</span> {submittedBrief.brief}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSubmittedBrief(null)}
                        className="inline-flex items-center gap-2 border border-[#111111] px-5 py-2.5 text-xs font-mono-tech uppercase text-[#111111] hover:bg-[#111111] hover:text-[#FAFAFA] transition-colors"
                      >
                        {t.contact.form.resetBtn}
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} noValidate className="space-y-8">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div>
                          <label htmlFor="contact-name" className="block font-mono-tech text-xs uppercase tracking-[0.08em] text-[#525252] mb-2">
                            {t.contact.form.nameLabel} *
                          </label>
                          <input
                            ref={nameInputRef}
                            id="contact-name"
                            type="text"
                            value={formState.name}
                            onChange={(e) => {
                              setFormState((prev) => ({ ...prev, name: e.target.value }));
                              if (formError) setFormError('');
                            }}
                            placeholder={t.contact.form.namePlaceholder}
                            className="w-full bg-transparent border-b border-[#CCCCCC] focus:border-[#FF4D00] py-3 text-base text-[#111111] placeholder:text-[#A3A3A3] focus:outline-none transition-colors"
                          />
                        </div>

                        <div>
                          <label htmlFor="contact-email" className="block font-mono-tech text-xs uppercase tracking-[0.08em] text-[#525252] mb-2">
                            {t.contact.form.emailLabel} *
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={formState.email}
                            onChange={(e) => {
                              setFormState((prev) => ({ ...prev, email: e.target.value }));
                              if (formError) setFormError('');
                            }}
                            placeholder={t.contact.form.emailPlaceholder}
                            className="w-full bg-transparent border-b border-[#CCCCCC] focus:border-[#FF4D00] py-3 text-base text-[#111111] placeholder:text-[#A3A3A3] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <p className="block font-mono-tech text-xs uppercase tracking-[0.08em] text-[#525252] mb-3">
                          {t.contact.form.scopeLabel}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {t.contact.form.scopes.map((scopeLabel, idx) => (
                            <button
                              key={scopeLabel}
                              type="button"
                              onClick={() => setFormState((prev) => ({ ...prev, scope: idx }))}
                              className={`font-mono-tech text-xs px-3.5 py-2 border transition-colors ${
                                formState.scope === idx
                                  ? 'border-[#FF4D00] bg-[#FF4D00] text-white'
                                  : 'border-[#E5E5E5] text-[#404040] hover:border-[#111111]'
                              }`}
                            >
                              {scopeLabel}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="contact-brief" className="block font-mono-tech text-xs uppercase tracking-[0.08em] text-[#525252] mb-2">
                          {t.contact.form.briefLabel} *
                        </label>
                        <textarea
                          id="contact-brief"
                          rows={4}
                          value={formState.brief}
                          onChange={(e) => {
                            setFormState((prev) => ({ ...prev, brief: e.target.value }));
                            if (formError) setFormError('');
                          }}
                          placeholder={t.contact.form.briefPlaceholder}
                          className="w-full bg-transparent border-b border-[#CCCCCC] focus:border-[#FF4D00] py-3 text-base text-[#111111] placeholder:text-[#A3A3A3] focus:outline-none transition-colors resize-none"
                        />
                      </div>

                      {formError && (
                        <p className="font-mono-tech text-xs text-[#FF4D00]" role="alert">
                          {formError}
                        </p>
                      )}

                      <div className="pt-2">
                        <button
                          type="submit"
                          disabled={submitting}
                          className="inline-flex items-center gap-3 bg-[#111111] text-[#FAFAFA] hover:bg-[#FF4D00] disabled:opacity-60 px-7 py-4 text-sm font-semibold tracking-tight transition-colors duration-200"
                        >
                          <span>{submitting ? t.contact.form.submitting : t.contact.form.submit}</span>
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* 8. FULL-BLEED FOOTER WORDMARK */}
      <footer className="bg-[#FAFAFA]">
        <div className="w-full overflow-hidden px-3 sm:px-6 pt-10 sm:pt-14 pb-4 sm:pb-6">
          <div
            className="display-footer font-black uppercase text-center text-[#111111] select-none whitespace-nowrap"
            aria-hidden="true"
          >
            RAKIT WORKS
          </div>
        </div>

        <div className="border-t border-[#E5E5E5]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-5 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-xs text-[#525252]">
            <span>{t.footer.copyright}</span>
            <span className="uppercase">
              {lang === 'en' ? site.footerLocationEn : site.footerLocationId}
            </span>
            <button
              type="button"
              onClick={() => scrollToSection('top')}
              className="inline-flex items-center gap-1.5 text-[#111111] hover:text-[#FF4D00] transition-colors uppercase"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#111111] text-[#FAFAFA] border border-[#111111] px-4 py-3 flex items-center gap-3 font-mono-tech text-xs"
        >
          <span className="w-2 h-2 bg-[#FF4D00] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
