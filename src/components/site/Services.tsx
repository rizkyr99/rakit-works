'use client';

import { useLang } from './LangContext';
import { delay } from './useReveal';
import { BoxIcon, LinesIcon, QrIcon } from './Icons';

const ICONS = [BoxIcon, QrIcon, LinesIcon];

export default function Services() {
  const { t } = useLang();

  return (
    <section id="services" className="scroll-mt-16 border-y border-cal-200 bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div data-reveal className="mb-12 max-w-xl">
          <p className="mb-2 text-[12px] font-semibold uppercase tracking-wider text-cal-400">{t.services.eyebrow}</p>
          <h2 className="font-cal text-[34px] leading-[1.08] text-cal-900 sm:text-[44px]">{t.services.title}</h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {t.services.items.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div key={item.label} data-reveal style={delay(i)}>
              <div className="rw-lift flex h-full flex-col justify-between rounded-2xl border border-cal-200 bg-cal-50 p-6">
                <div>
                  <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-cal-200 bg-white text-cal-900">
                    <Icon />
                  </div>
                  <p className="mb-1 font-mono text-[11.5px] text-cal-400">{item.label}</p>
                  <h3 className="font-cal mb-2 text-[22px] text-cal-900">{item.title}</h3>
                  <p className="mb-5 text-[13.5px] leading-[1.6] text-cal-500">{item.desc}</p>
                </div>
                <div className="border-t border-cal-200 pt-4 text-[12px] font-medium text-cal-600">{item.meta}</div>
              </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
