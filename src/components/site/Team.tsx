'use client';

import Image from 'next/image';
import { useLang } from './LangContext';
import Modal from './Modal';
import { CloseIcon, GlobeIcon, LinkedInIcon } from './Icons';
import type { TeamProfile } from '@/lib/copy';

/** Initials for the photo placeholder: the Initials field, or the first letters of the name. */
function initialsOf(p: TeamProfile) {
  if (p.icon === 'avatar' && p.avatar) return p.avatar;
  return p.name.en
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
}

/** Large portrait at the top of each card; a soft initials tile until a photo is added. */
function Portrait({ p, badge, priority = false }: { p: TeamProfile; badge: string; priority?: boolean }) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-cal-200">
      {p.photo ? (
        <Image
          src={p.photo.src}
          alt={p.photo.alt}
          fill
          priority={priority}
          sizes="(min-width: 768px) 360px, 100vw"
          style={{ objectPosition: p.photo.position }}
          className="cal-img-zoom object-cover grayscale-[35%] transition-[filter] duration-500 group-hover:grayscale-0"
        />
      ) : (
        <div className="cal-ui-stage flex h-full items-center justify-center">
          <span className="font-cal text-[64px] text-cal-300">{initialsOf(p)}</span>
        </div>
      )}
      {badge && (
        <span className="absolute left-3 top-3 rounded-md border border-cal-200 bg-white/90 px-2.5 py-1 font-mono text-[11px] text-cal-600 backdrop-blur">
          {badge}
        </span>
      )}
    </div>
  );
}

function Avatar({ p, large = false }: { p: TeamProfile; large?: boolean }) {
  const box = large ? 'h-16 w-16 rounded-2xl' : 'h-12 w-12 rounded-xl';
  if (p.photo) {
    return (
      <div className={`${box} relative shrink-0 overflow-hidden bg-cal-200`}>
        <Image
          src={p.photo.src}
          alt={p.photo.alt}
          fill
          sizes={large ? '64px' : '48px'}
          style={{ objectPosition: p.photo.position }}
          className="object-cover"
        />
      </div>
    );
  }
  return (
    <div className={`${box} font-cal flex shrink-0 items-center justify-center bg-cal-900 text-white ${large ? 'text-[22px]' : 'text-[18px]'}`}>
      {initialsOf(p)}
    </div>
  );
}

export function Team({ team, onOpenProfile }: { team: TeamProfile[]; onOpenProfile: (i: number) => void }) {
  const { lang, t } = useLang();

  return (
    <section id="team" className="scroll-mt-16 border-t border-cal-200 bg-cal-100 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="mb-2 text-[12px] font-semibold uppercase tracking-wider text-cal-400">{t.team.eyebrow}</p>
            <h2 className="font-cal text-[34px] leading-[1.08] text-cal-900 sm:text-[44px]">{t.team.title}</h2>
          </div>
          <p className="max-w-xs text-[14px] text-cal-500">{t.team.sub}</p>
        </div>

        <div className="mb-8 flex flex-col justify-between gap-3 rounded-2xl border border-cal-200 bg-white px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-[14px] leading-[1.6] text-cal-600 sm:text-[15px]">
            <span className="font-cal mr-1 text-[18px] text-cal-900">ra·kit</span>
            <span className="mr-1.5 font-mono text-[12.5px] text-cal-400">[v./n.]</span>
            <span>{t.team.definition}</span>
          </p>
          <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-cal-400">{t.team.etymology}</span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {team.map((p, i) => (
            <div
              key={`${p.name.en}-${i}`}
              className="cal-shadow group flex flex-col justify-between overflow-hidden rounded-2xl border border-cal-200 bg-white"
            >
              <button
                type="button"
                onClick={() => onOpenProfile(i)}
                aria-label={`${t.team.viewProfile}: ${p.name[lang]}`}
                className="block text-left"
              >
                <Portrait p={p} badge={p.badge[lang]} />
              </button>
              <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <h3 className="font-cal text-[22px] text-cal-900">{p.name[lang]}</h3>
                <p className="mb-3 mt-0.5 text-[13px] font-medium text-cal-500">{p.cardRole[lang]}</p>
                <p className="text-[13.5px] leading-[1.6] text-cal-500">{p.cardBio[lang]}</p>
              </div>

              <div className="mt-6 space-y-4 border-t border-cal-100 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {p.tags[lang].map((tag) => (
                    <span key={tag} className="rounded bg-cal-100 px-2 py-0.5 text-[11.5px] text-cal-600">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenProfile(i)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-cal-900 transition-opacity hover:opacity-70"
                  >
                    <span>{t.team.viewProfile}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                  {p.links && (
                    <div className="flex items-center gap-1.5">
                      {p.links.map((lk) => (
                        <a
                          key={lk.url}
                          href={lk.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${p.name[lang]} — ${lk.label}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-cal-200 bg-cal-50 text-cal-700 transition-colors hover:border-cal-900 hover:bg-cal-900 hover:text-white"
                        >
                          {lk.label === 'LinkedIn' ? <LinkedInIcon /> : <GlobeIcon className="h-3.5 w-3.5" />}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProfileModal({
  team,
  index,
  onSelect,
  onClose,
}: {
  team: TeamProfile[];
  index: number | null;
  onSelect: (i: number) => void;
  onClose: () => void;
}) {
  const { lang, t } = useLang();
  const p = index === null ? null : (team[index] ?? null);

  return (
    <Modal open={p !== null} onClose={onClose} labelledBy="profile-name" maxWidth="max-w-2xl">
      {p && index !== null && (
        <>
          <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-cal-200 bg-white px-6 py-4">
            <div className="flex items-center gap-1.5" role="tablist">
              {team.map((tp, i) => (
                <button
                  key={`${tp.name.en}-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  onClick={() => onSelect(i)}
                  className={`rounded-lg px-2.5 py-1 text-[12px] font-medium transition-colors ${
                    i === index ? 'bg-cal-900 text-white' : 'bg-cal-100 text-cal-600 hover:text-cal-900'
                  }`}
                >
                  {tp.tab[lang]}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.team.close}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-cal-200 text-cal-600 hover:text-cal-900"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="space-y-6 p-6 sm:p-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Avatar p={p} large />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 id="profile-name" className="font-cal text-[26px] leading-tight text-cal-900">
                    {p.name[lang]}
                  </h3>
                  <span className="rounded-md border border-cal-200 bg-cal-100 px-2.5 py-0.5 font-mono text-[11px] text-cal-600">
                    {p.badge[lang]}
                  </span>
                </div>
                <p className="mt-0.5 text-[14px] font-medium text-cal-500">{p.role[lang]}</p>
                <p className="mt-0.5 text-[12px] text-cal-400">{p.loc[lang]}</p>
                {p.links && (
                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    {p.links.map((lk) => (
                      <a
                        key={lk.url}
                        href={lk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-cal-200 bg-cal-100 px-2.5 py-1 text-[12px] font-medium text-cal-700 transition-colors hover:border-cal-900 hover:bg-cal-900 hover:text-white"
                      >
                        {lk.label} <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <p className="text-[14.5px] leading-[1.65] text-cal-600">{p.about[lang]}</p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { label: t.team.focusLabel, items: p.focus[lang] },
                { label: t.team.workLabel, items: p.work[lang] },
              ].map((block) => (
                <div key={block.label} className="rounded-xl border border-cal-200 bg-cal-100 p-4">
                  <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-cal-400">{block.label}</p>
                  <ul className="space-y-1.5 text-[13.5px] text-cal-800">
                    {block.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cal-900" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-between gap-3 rounded-xl border border-cal-200 bg-cal-50 p-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-[12px] font-medium text-cal-900">{t.team.principleLabel}</p>
                <p className="mt-0.5 text-[13px] text-cal-500">{p.principle[lang]}</p>
              </div>
              <a
                href="#booking"
                onClick={onClose}
                className="cal-btn-primary shrink-0 rounded-xl px-4 py-2 text-center text-[13px] font-medium"
              >
                {t.nav.book}
              </a>
            </div>
          </div>
        </>
      )}
    </Modal>
  );
}
