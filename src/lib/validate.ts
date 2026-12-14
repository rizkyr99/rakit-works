const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** True for an email address or a phone / WhatsApp number (8–15 digits). */
export function isValidContact(value: string): boolean {
  const v = value.trim();
  if (EMAIL_RE.test(v)) return true;
  if (!/^\+?[\d\s\-().]+$/.test(v)) return false;
  const digits = v.replace(/\D/g, '');
  return digits.length >= 8 && digits.length <= 15;
}
