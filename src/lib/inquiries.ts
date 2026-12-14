import 'server-only';
import { createClient } from 'next-sanity';
import { apiVersion, dataset, isSanityConfigured, projectId } from '@/sanity/env';

export type Inquiry = {
  name: string;
  contact: string;
  date: string;
  slot: string;
  lang: 'en' | 'id';
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** A wa.me link when the contact looks like an Indonesian or international phone number. */
function whatsappLink(contact: string) {
  if (EMAIL_RE.test(contact)) return null;
  let digits = contact.replace(/\D/g, '');
  if (digits.startsWith('0')) digits = `62${digits.slice(1)}`;
  return digits.length >= 8 ? `https://wa.me/${digits}` : null;
}

/** Saves the inquiry in Sanity. Returns false when Sanity or the write token is missing. */
export async function saveToSanity(inq: Inquiry): Promise<boolean> {
  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!isSanityConfigured || !token) return false;
  const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });
  // The dataset is public, but IDs containing a "." are private: only signed-in Studio users can read them.
  await client.create({
    _id: `inquiry.${crypto.randomUUID()}`,
    _type: 'inquiry',
    status: 'new',
    receivedAt: new Date().toISOString(),
    ...inq,
  });
  return true;
}

/** Emails the team through Resend. Returns false when RESEND_API_KEY is missing. */
export async function sendEmail(inq: Inquiry): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;

  const to = process.env.CONTACT_TO_EMAIL || 'rakitworksteam@gmail.com';
  const from = process.env.CONTACT_FROM_EMAIL || 'Rakit Works <onboarding@resend.dev>';
  const wa = whatsappLink(inq.contact);
  const rows: [string, string][] = [
    ['Name', inq.name],
    ['Contact', inq.contact],
    ['Preferred time', `${inq.date}, ${inq.slot}`],
    ['Site language', inq.lang.toUpperCase()],
  ];

  const html = `
    <div style="font-family:-apple-system,Segoe UI,sans-serif;color:#101010;max-width:480px">
      <h2 style="margin:0 0 12px">New inquiry from the website</h2>
      <table style="border-collapse:collapse;width:100%;font-size:14px">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:6px 0;color:#575757;width:130px">${k}</td><td style="padding:6px 0">${escapeHtml(v)}</td></tr>`
          )
          .join('')}
      </table>
      ${wa ? `<p style="margin-top:16px"><a href="${wa}">Reply on WhatsApp →</a></p>` : ''}
      <p style="margin-top:16px;color:#858585;font-size:12px">Also saved in Sanity → Inquiries.</p>
    </div>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `New inquiry: ${inq.name}`,
      html,
      ...(EMAIL_RE.test(inq.contact) ? { reply_to: inq.contact } : {}),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return true;
}
