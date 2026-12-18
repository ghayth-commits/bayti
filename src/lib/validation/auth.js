import { isValidYemeniPhone, normalizePhone } from '@/lib/auth/otp';

export function validatePhone(input) {
  const phone = normalizePhone(input);
  if (!phone || !isValidYemeniPhone(phone)) return { ok: false, error: 'invalid_phone' };
  return { ok: true, phone };
}

export function validateOtpCode(code) {
  if (!/^\d{6}$/.test(String(code || ''))) return { ok: false, error: 'invalid_code' };
  return { ok: true, code: String(code) };
}