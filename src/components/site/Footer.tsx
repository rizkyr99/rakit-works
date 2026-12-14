'use client';

import { useLang } from './LangContext';
import { LogoMark } from './Icons';

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="border-t border-cal-200 bg-white py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-[13.5px] text-cal-600 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2 font-medium text-cal-900">
          <LogoMark className="h-5 w-5" cut="rgb(var(--white))" />
          <span className="font-cal text-[16px]">Rakit Works</span>
        </div>
        <p>{t.footer.note}</p>
        <p suppressHydrationWarning>© {new Date().getFullYear()} Rakit Works</p>
      </div>
    </footer>
  );
}
