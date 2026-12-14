'use client';

import Image from 'next/image';
import { useLang } from './LangContext';
import Modal from './Modal';
import TiltedUi from './TiltedUi';
import { CheckIcon, CloseIcon } from './Icons';
import type { CaseStudy } from '@/lib/copy';

export function Work({ cases, onOpenCase }: { cases: CaseStudy[]; onOpenCase: (index: number) => void }) {
  const { lang, t } = useLang();

  return (
    <section id="work" className="scroll-mt-16 bg-cal-100 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12">
          <p className="mb-2 text-[12px] font-semibold uppercase tracking-wider text-cal-400">{t.work.eyebrow}</p>
          <h2 className="font-cal text-[34px] leading-[1.08] text-cal-900 sm:text-[44px]">{t.work.title}</h2>
        </div>

        <div className={`grid grid-cols-1 gap-5 ${cases.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
          {cases.map((cs, i) => {
            const c = cs[lang];
            return (
              <article
                key={`${cs.tag}-${i}`}
                className="cal-shadow group flex flex-col justify-between overflow-hidden rounded-2xl border border-cal-200 bg-white"
              >
                {cs.image.kind === 'ui' ? (
                  <div className="cal-ui-stage relative aspect-[4/3] overflow-hidden p-4">
                    <TiltedUi image={cs.image} size="sm" sizes="(min-width: 768px) 360px, 100vw" />
                  </div>
                ) : (
                  <div className="relative aspect-[4/3] overflow-hidden bg-cal-200">
                    <Image
                      src={cs.image.src}
                      alt={cs.image.alt}
                      fill
                      sizes="(min-width: 768px) 360px, 100vw"
                      className="cal-img-zoom object-cover"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="mb-2 flex items-center justify-between font-mono text-[11.5px] text-cal-400">
                      <span>{c.cardTag}</span>
                      <span>{c.cardTime}</span>
                    </div>
                    <h3 className="font-cal mb-2 text-[21px] text-cal-900">{c.title}</h3>
                    <p className="text-[13.5px] leading-[1.6] text-cal-500">{c.cardDesc}</p>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-cal-100 pt-4 text-[13px] font-semibold text-cal-900">
                    <button
                      type="button"
                      onClick={() => onOpenCase(i)}
                      className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-70"
                    >
                      <span>{t.work.readCase}</span>
                      <span aria-hidden="true">→</span>
                    </button>
                    {cs.liveUrl && (
                      <a
                        href={cs.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-cal-200 bg-cal-50 px-2.5 py-1 text-[12px] font-medium text-cal-700 transition-colors hover:border-cal-900 hover:bg-cal-900 hover:text-white"
                      >
                        {t.work.visitLive} <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function CaseModal({
  cases,
  index,
  onClose,
}: {
  cases: CaseStudy[];
  index: number | null;
  onClose: () => void;
}) {
  const { lang, t } = useLang();
  const cs = index === null ? null : (cases[index] ?? null);

  return (
    <Modal open={cs !== null} onClose={onClose} labelledBy="case-title">
      {cs && (
        <>
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-cal-200 bg-white px-6 py-4">
            <span className="font-mono text-[11.5px] uppercase tracking-wider text-cal-500">{cs.tag}</span>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.modal.close}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-cal-200 text-cal-600 hover:text-cal-900"
            >
              <CloseIcon />
            </button>
          </div>
          <div className="space-y-5 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 id="case-title" className="font-cal text-[28px] leading-tight text-cal-900">
                {cs[lang].title}
              </h3>
              {cs.liveUrl && (
                <a
                  href={cs.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cal-btn-secondary inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-[13px] font-medium"
                >
                  {t.work.visitLive} <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
            <p className="text-[14.5px] leading-[1.65] text-cal-500">{cs[lang].summary}</p>

            {cs.image.kind === 'ui' && (
              cs.image.height > cs.image.width ? (
                // Portrait screenshot: show it inside a phone frame on the grey stage.
                <div className="cal-ui-stage flex justify-center overflow-hidden rounded-xl border border-cal-200 py-6">
                  <div
                    className="relative w-[min(260px,60vw)] overflow-hidden rounded-[30px] border-[7px] border-cal-900 bg-white shadow-[0_24px_48px_-16px_rgba(16,16,16,0.35)]"
                    style={{ aspectRatio: `${cs.image.width} / ${cs.image.height}`, maxHeight: '62vh' }}
                  >
                    <div className="absolute left-1/2 top-2 z-10 h-[18px] w-[34%] -translate-x-1/2 rounded-full bg-cal-900" />
                    <Image
                      src={cs.image.src}
                      alt={cs.image.alt}
                      fill
                      sizes="260px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              ) : (
                <div className="overflow-hidden rounded-xl border border-cal-200 bg-cal-100">
                  <Image
                    src={cs.image.src}
                    alt={cs.image.alt}
                    width={cs.image.width}
                    height={cs.image.height}
                    sizes="(min-width: 768px) 720px, 100vw"
                    className="block h-auto w-full"
                  />
                </div>
              )
            )}

            <div className="grid grid-cols-3 gap-3">
              {cs[lang].metrics.map((m) => (
                <div key={m.label} className="rounded-xl border border-cal-200 bg-cal-100 p-3.5">
                  <p className="font-cal text-[22px] leading-none text-cal-900">{m.value}</p>
                  <p className="mt-1 text-[11.5px] text-cal-500">{m.label}</p>
                </div>
              ))}
            </div>

            <ul className="space-y-2 text-[14px] text-cal-800">
              {cs[lang].bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-cal-900" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between gap-3 border-t border-cal-200 pt-4">
              <span className="text-[12.5px] text-cal-400">{t.work.modalHint}</span>
              <a
                href="#booking"
                onClick={onClose}
                className="cal-btn-primary shrink-0 rounded-xl px-4 py-2 text-[13px] font-medium"
              >
                {t.nav.cta}
              </a>
            </div>
          </div>
        </>
      )}
    </Modal>
  );
}
