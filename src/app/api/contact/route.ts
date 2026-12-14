import { NextResponse } from 'next/server';
import { BOOKING_SLOTS } from '@/lib/copy';
import { isValidContact } from '@/lib/validate';

const clean = (v: unknown, max = 200) => String(v ?? '').trim().slice(0, max);

/** Receives a discovery-call request from the booking widget. */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = clean(body?.name, 120);
    const contact = clean(body?.contact, 120);
    const date = clean(body?.date, 10);
    const slot = clean(body?.slot, 20);
    const plan = clean(body?.plan, 40);
    const lang = body?.lang === 'en' ? 'en' : 'id';

    const dateOk = /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date));

    if (!name || !isValidContact(contact) || !dateOk || !BOOKING_SLOTS.includes(slot)) {
      return NextResponse.json({ ok: false, error: 'Invalid booking fields.' }, { status: 400 });
    }

    // Production hook: send this to email (Resend, Postmark, SMTP) or WhatsApp using process.env secrets.
    console.info('[Rakit Works Booking]', { name, contact, date, slot, plan, lang });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: 'Unable to process request.' }, { status: 500 });
  }
}
