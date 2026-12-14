'use client';

import { useLang } from './LangContext';
import TiltedUi from './TiltedUi';
import { CheckIcon, StoreIcon, TerminalIcon } from './Icons';
import { delay } from './useReveal';
import type { CaseStudy } from '@/lib/copy';

type HeroProps = {
  onOpenFeatured: () => void;
  featured?: CaseStudy;
};

const OFFER_ICONS = [TerminalIcon, StoreIcon, CheckIcon];

export default function Hero({ onOpenFeatured, featured }: HeroProps) {
  const { lang, t } = useLang();

  // Follow the pointer by a few degrees; CSS only applies it while hovering.
  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty('--rw-tx', `${(x * 8).toFixed(2)}deg`);
    e.currentTarget.style.setProperty('--rw-ty', `${(-y * 6).toFixed(2)}deg`);
  };
  const resetTilt = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.removeProperty('--rw-tx');
    e.currentTarget.style.removeProperty('--rw-ty');
  };

  return (
    <>
      <section className="pb-12 pt-14 sm:pb-16 sm:pt-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <h1 style={delay(0)} className="rw-rise font-cal mx-auto mb-4 max-w-3xl text-[40px] leading-[1.05] text-cal-900 sm:text-[56px] md:text-[64px]">
            {t.hero.title}
          </h1>
          <p style={delay(1, 90)} className="rw-rise mx-auto mb-7 max-w-xl text-[16px] leading-[1.6] text-cal-600 sm:text-[18px]">{t.hero.sub}</p>
          <div style={delay(2, 90)} className="rw-rise flex flex-wrap items-center justify-center gap-3">
            <a href="#work" className="cal-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-[15px] font-medium">
              {t.hero.ctaPrimary}
            </a>
            <a href="#booking" className="cal-btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-[15px] font-medium">
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-5 px-4 sm:px-6 lg:grid-cols-12">
          {/* Featured project */}
          <div style={delay(4, 90)} className="rw-rise cal-shadow group flex flex-col justify-between overflow-hidden rounded-[22px] border border-cal-200 bg-white lg:col-span-7">
            <div
              data-tilt
              onPointerMove={tilt}
              onPointerLeave={resetTilt}
              className="cal-ui-stage relative aspect-[16/10] overflow-hidden p-5 sm:p-7"
            >
              <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-lg border border-cal-200 bg-white/90 px-2.5 py-1 text-[12.5px] font-medium text-cal-700 backdrop-blur">
                {t.featured.tag}
              </div>
              {featured && (
                <TiltedUi image={featured.image} url="app.tokoutama.id" sizes="(min-width: 1024px) 680px, 100vw" />
              )}
            </div>
            <div className="flex flex-col justify-between gap-4 border-t border-cal-200 p-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-cal text-[21px] text-cal-900">{featured?.[lang].title ?? t.featured.name}</p>
                <p className="mt-0.5 text-[15px] text-cal-600">{featured?.[lang].cardDesc || t.featured.sub}</p>
              </div>
              <button
                type="button"
                onClick={onOpenFeatured}
                className="cal-btn-secondary shrink-0 rounded-xl px-4 py-2 text-[14px] font-medium"
              >
                {t.featured.btn}
              </button>
            </div>
          </div>

          {/* What we work on */}
          <div style={delay(5, 90)} className="rw-rise cal-shadow flex flex-col justify-between gap-6 rounded-[22px] border border-cal-200 bg-white p-6 lg:col-span-5">
            <div>
              <p className="mb-1 text-[12.5px] font-semibold uppercase tracking-wider text-cal-500">{t.offer.eyebrow}</p>
              <h2 className="font-cal mb-5 text-[24px] text-cal-900">{t.offer.title}</h2>
              <ul className="space-y-3">
                {t.offer.items.map((item, i) => {
                  const Icon = OFFER_ICONS[i % OFFER_ICONS.length];
                  return (
                    <li
                      key={item.title}
                      className="rw-lift flex items-start gap-3.5 rounded-xl border border-cal-200 bg-cal-50 p-3.5"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cal-200 bg-white text-cal-900">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[15px] font-semibold text-cal-900">{item.title}</p>
                        <p className="mt-0.5 text-[14px] leading-[1.5] text-cal-600">{item.desc}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="border-t border-cal-200 pt-4">
              <p className="text-[15px] leading-[1.55] text-cal-600">{t.offer.note}</p>
              <a href="#booking" className="mt-2 inline-flex items-center gap-1 text-[14px] font-semibold text-cal-900 hover:underline">
                {t.offer.cta.replace(/\s*→$/, '')} <span className="rw-arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
