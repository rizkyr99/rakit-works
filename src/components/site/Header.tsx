'use client';

import { useState } from 'react';
import { useLang } from './LangContext';
import { LogoMark, MenuIcon } from './Icons';
import type { Lang } from '@/lib/copy';

export default function Header() {
  const { lang, setLang, t } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);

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
          className="hidden items-center gap-1 rounded-full border border-cal-200 bg-white px-1.5 py-1 text-[13px] font-medium text-cal-500 md:flex"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-1.5 transition-colors hover:bg-cal-100 hover:text-cal-900"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div className="inline-flex items-center rounded-lg border border-cal-200 bg-white p-0.5 text-[12px] font-medium">
            {(['id', 'en'] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={`rounded-md px-2.5 py-1 uppercase transition-colors ${
                  lang === code ? 'bg-cal-900 text-white' : 'text-cal-500 hover:text-cal-900'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <a
            href="#booking"
            className="cal-btn-primary hidden items-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-medium sm:inline-flex"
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
        <div className="space-y-2 border-t border-cal-200 bg-white px-5 py-3.5 text-[14px] font-medium text-cal-600 md:hidden">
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
