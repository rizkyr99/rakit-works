'use client';

import { useEffect, useState } from 'react';
import { useLang } from './LangContext';
import { LogoMark, MenuIcon } from './Icons';
import ThemeToggle from './ThemeToggle';
import type { Lang } from '@/lib/copy';

export default function Header() {
  const { lang, setLang, t } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  // Highlight the nav link of the section in the middle of the screen.
  useEffect(() => {
    const ids = ['services', 'work', 'process', 'team', 'booking'];
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    const onScroll = () => window.scrollY < 200 && setActive('');
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const links = [
    { href: '#services', label: t.nav.services },
    { href: '#work', label: t.nav.work },
    { href: '#process', label: t.nav.process },
    { href: '#team', label: t.nav.team },
    { href: '#booking', label: t.nav.book },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-cal-200 bg-cal-100/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="flex shrink-0 items-center gap-2.5">
          <LogoMark />
          <span className="font-cal text-[19px] tracking-[-0.02em] text-cal-900">Rakit Works</span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-cal-200 bg-white px-1.5 py-1 text-[14px] font-medium text-cal-600 md:flex"
        >
          {links.map((l) => {
            const current = active === l.href.slice(1);
            return (
              <a
                key={l.href}
                href={l.href}
                aria-current={current ? 'true' : undefined}
                className={`rw-nav-link rounded-full px-3.5 py-1.5 hover:bg-cal-100 hover:text-cal-900 ${
                  current ? 'bg-cal-100 text-cal-900' : ''
                }`}
              >
                {l.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {/* Fixed-width buttons so the dark pill can slide between them */}
          <div className="relative inline-flex items-center rounded-lg border border-cal-200 bg-white p-0.5 text-[13px] font-medium">
            <span
              aria-hidden="true"
              className="rw-pill absolute left-0.5 top-0.5 h-[calc(100%-4px)] w-9 rounded-md bg-cal-900"
              style={{ '--rw-pill-x': lang === 'en' ? '100%' : '0' } as React.CSSProperties}
            />
            {(['id', 'en'] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={`relative z-10 w-9 rounded-md py-1 text-center uppercase transition-colors duration-300 ${
                  lang === code ? 'text-white' : 'text-cal-600 hover:text-cal-900'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <ThemeToggle label={t.nav.theme} />

          <a
            href="#booking"
            className="cal-btn-primary hidden items-center gap-1.5 rounded-xl px-4 py-2 text-[14px] font-medium sm:inline-flex"
          >
            {t.nav.cta}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={t.nav.menu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-cal-200 bg-white text-cal-900 md:hidden"
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="space-y-2 border-t border-cal-200 bg-white px-5 py-3.5 text-[15px] font-medium text-cal-600 md:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="block py-1 hover:text-cal-900">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
