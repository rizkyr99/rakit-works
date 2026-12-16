'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import { useLang } from './LangContext';
import { delay } from './useReveal';
import { CheckIcon, ChevronIcon, ClockIcon, GlobeIcon, LogoMark, VideoIcon } from './Icons';
import { BOOKING_SLOTS } from '@/lib/copy';
import { isValidContact } from '@/lib/validate';

/** Number of upcoming weekdays offered for a call. */
const OPEN_DAYS = 10;

const ymd = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Next N weekdays, starting tomorrow. */
function upcomingWeekdays(count: number): Date[] {
  const out: Date[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (out.length < count) {
    d.setDate(d.getDate() + 1);
    const day = d.getDay();
    if (day !== 0 && day !== 6) out.push(new Date(d));
  }
  return out;
}

const emptySubscribe = () => () => {};

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'ok'; msg: string } | { kind: 'error'; msg: string };

export default function Booking({ email }: { email: string }) {
  const { lang, t } = useLang();
  const locale = lang === 'id' ? 'id-ID' : 'en-US';

  // Dates depend on "today", so compute them only in the browser to avoid hydration mismatches.
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const days = useMemo(() => (mounted ? upcomingWeekdays(OPEN_DAYS) : []), [mounted]);
  const [pickedDate, setPickedDate] = useState<string>('');
  const [pickedView, setPickedView] = useState<{ y: number; m: number } | null>(null);
  const [slot, setSlot] = useState(BOOKING_SLOTS[1]);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  /** Honeypot: hidden from people, filled in by many bots. */
  const [trap, setTrap] = useState('');
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [copied, setCopied] = useState(false);

  const selected = pickedDate || (days[0] ? ymd(days[0]) : '');
  const view = useMemo(
    () => pickedView ?? (days[0] ? { y: days[0].getFullYear(), m: days[0].getMonth() } : null),
    [pickedView, days]
  );
  const setSelected = setPickedDate;
  const setView = setPickedView;

  const available = useMemo(() => new Set(days.map(ymd)), [days]);
  const months = useMemo(
    () => Array.from(new Set(days.map((d) => d.getFullYear() * 12 + d.getMonth()))).sort((a, b) => a - b),
    [days]
  );
  const viewKey = view ? view.y * 12 + view.m : 0;
  const canPrev = months.some((k) => k < viewKey);
  const canNext = months.some((k) => k > viewKey);
  const shiftMonth = (delta: number) => {
    const k = viewKey + delta;
    setView({ y: Math.floor(k / 12), m: k % 12 });
  };

  const selectedDate = selected ? new Date(`${selected}T00:00:00`) : null;
  const selectedLabel = selectedDate
    ? selectedDate.toLocaleDateString(locale, { weekday: 'short', month: 'short', day: 'numeric' })
    : '—';
  const monthLabel = view
    ? new Date(view.y, view.m, 1).toLocaleDateString(locale, { month: 'long', year: 'numeric' })
    : '';

  const cells = useMemo(() => {
    if (!view) return [];
    const lead = new Date(view.y, view.m, 1).getDay();
    const total = new Date(view.y, view.m + 1, 0).getDate();
    return [
      ...Array.from({ length: lead }, () => null),
      ...Array.from({ length: total }, (_, i) => new Date(view.y, view.m, i + 1)),
    ];
  }, [view]);

  const resetStatus = () => status.kind !== 'idle' && status.kind !== 'sending' && setStatus({ kind: 'idle' });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const n = name.trim();
    const c = contact.trim();
    if (!n || !isValidContact(c) || !selected) {
      setStatus({ kind: 'error', msg: t.booking.errorFields });
      return;
    }
    setStatus({ kind: 'sending' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: n, contact: c, date: selected, slot, lang, rw_trap: trap }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus({ kind: 'ok', msg: t.booking.booked(n, selectedLabel, slot) });
      setName('');
      setContact('');
    } catch {
      setStatus({ kind: 'error', msg: t.booking.errorServer });
    }
  };

  const inputCls =
    'w-full rounded-lg border border-cal-200 bg-white px-3 py-2 text-[14px] placeholder:text-cal-400 focus:border-cal-900 focus:outline-none';

  return (
    <section id="booking" className="scroll-mt-16 border-t border-cal-200 bg-white py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div data-reveal className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-cal-500">{t.booking.eyebrow}</p>
          <h2 className="font-cal mb-3 text-[34px] leading-[1.08] text-cal-900 sm:text-[46px]">{t.booking.title}</h2>
          <p className="text-[16px] text-cal-600">{t.booking.sub}</p>
        </div>

        <div data-reveal style={delay(1)} className="cal-shadow rounded-[24px] border border-cal-200 bg-white p-2 sm:p-3">
          <div className="grid grid-cols-1 overflow-hidden rounded-[18px] border border-cal-200 bg-white lg:grid-cols-12">
            {/* Host panel */}
            <div className="flex flex-col justify-between space-y-6 border-b border-cal-200 bg-cal-50/40 p-6 lg:col-span-4 lg:border-b-0 lg:border-r">
              <div>
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cal-900 p-1.5">
                    <LogoMark className="h-full w-full" fg="rgb(var(--white))" cut="rgb(var(--cal-900))" />
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold text-cal-900">{t.booking.hostName}</p>
                    <p className="text-[12.5px] text-cal-500">{t.booking.hostSub}</p>
                  </div>
                </div>
                <h3 className="font-cal mb-2 text-[22px] text-cal-900">{t.booking.cardTitle}</h3>
                <p className="mb-5 text-[14px] leading-[1.6] text-cal-600">{t.booking.cardDesc}</p>
                <div className="space-y-2.5 text-[14px] text-cal-600">
                  {[
                    { Icon: ClockIcon, text: t.booking.duration },
                    { Icon: VideoIcon, text: t.booking.channel },
                    { Icon: GlobeIcon, text: t.booking.timezone },
                  ].map(({ Icon, text }) => (
                    <div key={text} className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0 text-cal-500" />
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border-t border-cal-200 pt-4">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="cal-btn-secondary flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-[13.5px] font-medium"
                >
                  <span className="truncate">{email}</span>
                  <span className="text-[12px] text-cal-500" aria-live="polite">
                    {copied ? t.booking.copied : t.booking.copy}
                  </span>
                </button>
              </div>
            </div>

            {/* Date picker */}
            <div className="border-b border-cal-200 p-6 lg:col-span-5 lg:border-b-0 lg:border-r">
              <div className="mb-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <p className="text-[15px] font-semibold capitalize text-cal-900">{monthLabel || '\u00a0'}</p>
                  {(canPrev || canNext) && (
                    <div className="ml-2 flex items-center gap-1">
                      <button
                        type="button"
                        disabled={!canPrev}
                        onClick={() => shiftMonth(-1)}
                        aria-label={t.booking.prevMonth}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md text-cal-600 hover:bg-cal-100 disabled:opacity-30"
                      >
                        <ChevronIcon dir="left" />
                      </button>
                      <button
                        type="button"
                        disabled={!canNext}
                        onClick={() => shiftMonth(1)}
                        aria-label={t.booking.nextMonth}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md text-cal-600 hover:bg-cal-100 disabled:opacity-30"
                      >
                        <ChevronIcon />
                      </button>
                    </div>
                  )}
                </div>
                <span className="text-[12.5px] text-cal-500">{t.booking.pickDay}</span>
              </div>
              <div className="mb-2 grid grid-cols-7 gap-1 text-center text-[12px] font-medium text-cal-500">
                {t.booking.weekdays.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1.5 text-center text-[14px]">
                {cells.map((d, i) => {
                  if (!d) return <span key={`b${i}`} />;
                  const key = ymd(d);
                  const open = available.has(key);
                  const active = key === selected;
                  return (
                    <button
                      key={key}
                      type="button"
                      disabled={!open}
                      aria-pressed={active}
                      onClick={() => {
                        setSelected(key);
                        resetStatus();
                      }}
                      className={`h-9 rounded-lg transition-colors ${
                        !open
                          ? 'cursor-default text-cal-300'
                          : active
                            ? 'rw-selected bg-cal-900 font-medium text-white'
                            : 'bg-cal-100 font-medium text-cal-900 hover:bg-cal-200'
                      }`}
                    >
                      {d.getDate()}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Slots + confirm */}
            <div className="flex flex-col justify-between bg-cal-50/50 p-6 lg:col-span-3">
              <div>
                <p className="mb-3 text-[15px] font-semibold text-cal-900">{selectedLabel}</p>
                <div className="mb-4 space-y-2">
                  {BOOKING_SLOTS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={s === slot}
                      onClick={() => {
                        setSlot(s);
                        resetStatus();
                      }}
                      className={`w-full rounded-lg border px-3 py-2 text-[14px] font-medium transition-colors ${
                        s === slot
                          ? 'rw-selected border-cal-900 bg-cal-900 text-white'
                          : 'border-cal-200 bg-white text-cal-700 hover:border-cal-900'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={submit} noValidate className="space-y-2.5 border-t border-cal-200 pt-3">
                <input
                  type="text"
                  name="rw_trap"
                  value={trap}
                  onChange={(e) => setTrap(e.target.value)}
                  tabIndex={-1}
                  autoComplete="one-time-code"
                  data-1p-ignore
                  data-lpignore="true"
                  aria-hidden="true"
                  className="absolute -left-[9999px] h-px w-px opacity-0"
                />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.booking.namePlaceholder}
                  aria-label={t.booking.namePlaceholder}
                  autoComplete="name"
                  maxLength={120}
                  className={inputCls}
                />
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder={t.booking.contactPlaceholder}
                  aria-label={t.booking.contactPlaceholder}
                  autoComplete="email"
                  maxLength={120}
                  className={inputCls}
                />
                <button
                  type="submit"
                  disabled={status.kind === 'sending'}
                  className="cal-btn-primary w-full rounded-lg py-2.5 text-[14px] font-medium"
                >
                  {status.kind === 'sending' ? t.booking.sending : t.booking.confirm}
                </button>
                {(status.kind === 'ok' || status.kind === 'error') && (
                  <p
                    role={status.kind === 'error' ? 'alert' : 'status'}
                    className={`flex items-start gap-1.5 text-[13px] ${status.kind === 'ok' ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}
                  >
                    {status.kind === 'ok' && <CheckIcon className="rw-pop mt-px h-3.5 w-3.5 shrink-0" />}
                    <span>{status.msg}</span>
                  </p>
                )}
                <a
                  href={`mailto:${email}`}
                  className="block pt-1 text-center text-[13.5px] font-medium text-cal-600 hover:text-cal-900"
                >
                  {t.booking.orEmail}
                </a>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
