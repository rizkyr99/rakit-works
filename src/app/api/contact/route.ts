import { NextResponse } from 'next/server';
import { BOOKING_SLOTS } from '@/lib/copy';
import { isValidContact } from '@/lib/validate';
import { saveToSanity, sendEmail, type Inquiry } from '@/lib/inquiries';

const clean = (v: unknown, max = 200) => String(v ?? '').trim().slice(0, max);

/**
 * Receives a message from the contact form, then emails the team and saves it in Sanity.
 * It succeeds when at least one of the two works, so a message is never silently lost.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field; bots often do. Pretend it worked.
  // Named oddly on purpose so browser autofill never fills it.
  if (clean(body?.rw_trap)) {
    console.warn('[contact] honeypot filled, ignoring message');
    return NextResponse.json({ ok: true });
  }

  const inquiry: Inquiry = {
    name: clean(body?.name, 120),
    contact: clean(body?.contact, 120),
    date: clean(body?.date, 10),
    slot: clean(body?.slot, 20),
    lang: body?.lang === 'en' ? 'en' : 'id',
  };

  const dateOk = /^\d{4}-\d{2}-\d{2}$/.test(inquiry.date) && !Number.isNaN(Date.parse(inquiry.date));
  if (!inquiry.name || !isValidContact(inquiry.contact) || !dateOk || !BOOKING_SLOTS.includes(inquiry.slot)) {
    return NextResponse.json({ ok: false, error: 'Invalid booking fields.' }, { status: 400 });
  }

  const [saved, emailed] = await Promise.allSettled([saveToSanity(inquiry), sendEmail(inquiry)]);
  const ok = (r: PromiseSettledResult<boolean>) => r.status === 'fulfilled' && r.value;
  for (const [what, r] of [['sanity', saved], ['email', emailed]] as const) {
    if (r.status === 'rejected') console.error(`[contact] ${what} failed`, r.reason);
  }

  if (ok(saved) || ok(emailed)) return NextResponse.json({ ok: true });

  // Neither delivery is set up (e.g. local dev without keys): keep the old log so nothing is lost.
  const nothingConfigured =
    saved.status === 'fulfilled' && !saved.value && emailed.status === 'fulfilled' && !emailed.value;
  if (nothingConfigured) {
    console.warn('[contact] no delivery configured; logging only', inquiry);
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ ok: false, error: 'Could not deliver the message.' }, { status: 502 });
}
