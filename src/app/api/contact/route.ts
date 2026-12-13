import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? '').trim();
    const email = String(body?.email ?? '').trim();
    const scope = String(body?.scope ?? '').trim();
    const brief = String(body?.brief ?? '').trim();

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || brief.length < 6) {
      return NextResponse.json(
        { ok: false, error: 'Invalid inquiry fields.' },
        { status: 400 }
      );
    }

    // Production hook: wire Resend, Postmark, or SMTP here using process.env
    console.info('[Rakit Works Inquiry]', { name, email, scope, brief });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unable to process request.' },
      { status: 500 }
    );
  }
}
