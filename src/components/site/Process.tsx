'use client';

import Image from 'next/image';
import { useLang } from './LangContext';
import { delay } from './useReveal';

export default function Process() {
  const { t } = useLang();

  return (
    <section id="process" className="scroll-mt-16 border-t border-cal-200 bg-white py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div data-reveal className="lg:col-span-6">
          <p className="mb-2 text-[12px] font-semibold uppercase tracking-wider text-cal-400">{t.process.eyebrow}</p>
          <h2 className="font-cal mb-4 text-[34px] leading-[1.08] text-cal-900 sm:text-[42px]">{t.process.title}</h2>
          <p className="mb-7 text-[14.5px] leading-[1.65] text-cal-500">{t.process.sub}</p>

          <ol className="space-y-3">
            {t.process.steps.map((step, i) => (
              <li key={step.title} data-reveal style={delay(i + 1)} className="flex items-start gap-3.5 rounded-xl border border-cal-200 bg-cal-100 p-4">
                <span className="mt-0.5 shrink-0 rounded bg-cal-900 px-2 py-0.5 font-mono text-[12px] font-semibold text-white">
                  0{i + 1}
                </span>
                <div>
                  <p className="text-[14.5px] font-semibold text-cal-900">{step.title}</p>
                  <p className="mt-0.5 text-[13px] text-cal-500">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div data-reveal style={delay(2)} className="space-y-4 lg:col-span-6">
          <div className="cal-shadow overflow-hidden rounded-2xl border border-cal-200 bg-cal-100">
            <Image
              src="/images/studio-workbench.jpg"
              alt={t.process.imageAlt}
              width={1200}
              height={675}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="block h-auto w-full"
            />
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            {t.process.stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-cal-200 bg-cal-100 p-3.5">
                <p className="font-cal text-[22px] text-cal-900">{s.value}</p>
                <p className="text-[11.5px] text-cal-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
