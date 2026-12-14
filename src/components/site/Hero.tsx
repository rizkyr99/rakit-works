'use client';

import { useLang } from './LangContext';
import TiltedUi from './TiltedUi';
import { EST_OUTPUTS, type CaseStudy, type EstScale, type EstType } from '@/lib/copy';

type HeroProps = {
  estType: EstType;
  estScale: EstScale;
  onEstType: (v: EstType) => void;
  onEstScale: (v: EstScale) => void;
  onOpenFeatured: () => void;
  featured?: CaseStudy;
};

const choice = (active: boolean) =>
  `rounded-xl border font-medium transition-colors ${
    active ? 'border-cal-900 bg-cal-900 text-white' : 'border-cal-200 bg-cal-50 text-cal-700 hover:border-cal-400'
  }`;

export default function Hero({ estType, estScale, onEstType, onEstScale, onOpenFeatured, featured }: HeroProps) {
  const { lang, t } = useLang();
  const plan = EST_OUTPUTS[estType][lang][estScale];

  return (
    <>
      <section className="pb-12 pt-14 sm:pb-16 sm:pt-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <h1 className="font-cal mx-auto mb-4 max-w-3xl text-[42px] leading-[1.03] text-cal-900 sm:text-[62px] md:text-[72px]">
            {t.hero.title}
          </h1>
          <p className="mx-auto mb-7 max-w-xl text-[16px] leading-[1.6] text-cal-500 sm:text-[18px]">{t.hero.sub}</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href="#booking" className="cal-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-[14px] font-medium">
              {t.hero.ctaPrimary}
            </a>
            <a href="#work" className="cal-btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-[14px] font-medium">
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-5 px-4 sm:px-6 lg:grid-cols-12">
          {/* Featured client build */}
          <div className="cal-shadow group flex flex-col justify-between overflow-hidden rounded-[22px] border border-cal-200 bg-white lg:col-span-7">
            <div className="cal-ui-stage relative aspect-[16/10] overflow-hidden p-5 sm:p-7">
              <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-lg border border-cal-200 bg-white/90 px-2.5 py-1 text-[11.5px] font-medium text-cal-700 backdrop-blur">
                {t.featured.tag}
              </div>
              {featured && (
                <TiltedUi image={featured.image} url="app.tokoutama.id" sizes="(min-width: 1024px) 680px, 100vw" />
              )}
            </div>
            <div className="flex flex-col justify-between gap-4 border-t border-cal-200 p-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-cal text-[21px] text-cal-900">{featured?.[lang].title ?? t.featured.name}</p>
                <p className="mt-0.5 text-[13.5px] text-cal-500">{t.featured.sub}</p>
              </div>
              <button
                type="button"
                onClick={onOpenFeatured}
                className="cal-btn-secondary shrink-0 rounded-xl px-4 py-2 text-[13px] font-medium"
              >
                {t.featured.btn}
              </button>
            </div>
          </div>

          {/* Engagement estimator */}
          <div className="cal-shadow flex flex-col justify-between space-y-5 rounded-[22px] border border-cal-200 bg-white p-6 lg:col-span-5">
            <div>
              <p className="mb-1 text-[11.5px] font-semibold uppercase tracking-wider text-cal-400">{t.estimator.eyebrow}</p>
              <h2 className="font-cal mb-4 text-[24px] text-cal-900">{t.estimator.title}</h2>

              <p className="mb-2 text-[12px] font-medium text-cal-500">{t.estimator.q1}</p>
              <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1">
                {(Object.keys(t.estimator.types) as EstType[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={estType === key}
                    onClick={() => onEstType(key)}
                    className={`${choice(estType === key)} px-3.5 py-2.5 text-left text-[13px]`}
                  >
                    {t.estimator.types[key]}
                  </button>
                ))}
              </div>

              <p className="mb-2 text-[12px] font-medium text-cal-500">{t.estimator.q2}</p>
              <div className="grid grid-cols-3 gap-2">
                {(Object.keys(t.estimator.scales) as EstScale[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={estScale === key}
                    onClick={() => onEstScale(key)}
                    className={`${choice(estScale === key)} px-2.5 py-2 text-[12.5px]`}
                  >
                    {t.estimator.scales[key]}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 rounded-xl border border-cal-200 bg-cal-100 p-4" aria-live="polite">
              <div className="flex items-center justify-between">
                <span className="text-[11.5px] font-medium text-cal-500">{t.estimator.outLabel}</span>
                <span className="rounded-md border border-cal-200 bg-white px-2 py-0.5 text-[11.5px] font-semibold text-cal-900">
                  {plan.time}
                </span>
              </div>
              <p className="text-[13px] leading-[1.55] text-cal-700">{plan.summary}</p>
              <a href="#booking" className="inline-flex items-center gap-1 pt-1 text-[13px] font-semibold text-cal-900 hover:underline">
                {t.estimator.cta}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
