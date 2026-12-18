import crypto from 'crypto';
import { getAdminClient } from '@/lib/supabase/admin';
import { CONFIG } from '@/config/site';

export function normalizePhone(input) {
  const digits = String(input || '').replace(/\D/g, '');
  if (digits.startsWith('967')) return digits;
  if (digits.startsWith('0')) return `967${digits.slice(1)}`;
  if (digits.startsWith('7') && digits.length === 9) return `967${digits}`;
  return null;
}

export function isValidYemeniPhone(phone) { return /^9677\d{8}$/.test(phone || ''); }

export function generateOtp() { return String(crypto.randomInt(100000, 999999)); }

export async function createOtp(phone) {
  const admin = getAdminClient();
  const code = generateOtp();
  const expiresAt = new Date(Date.now() + CONFIG.limits.otpExpiryMinutes * 60_000);
  const { error } = await admin.from('otp_codes').insert({ phone, code, expires_at: expiresAt.toISOString() });
  if (error) throw error;
  return { code, expiresAt };
}

export async function verifyOtp(phone, code) {
  const admin = getAdminClient();
  const { data: rows } = await admin.from('otp_codes').select('*')
    .eq('phone', phone).is('consumed_at', null)
    .order('created_at', { ascending: false }).limit(1);
  const row = rows?.[0];
  if (!row) return { ok: false, reason: 'not_found' };
  if (new Date(row.expires_at) < new Date()) return { ok: false, reason: 'expired' };
  if (row.attempts >= CONFIG.limits.otpMaxAttempts) return { ok: false, reason: 'too_many_attempts' };
  if (row.code !== code) {
    await admin.from('otp_codes').update({ attempts: row.attempts + 1 }).eq('id', row.id);
    return { ok: false, reason: 'invalid' };
  }
  await admin.from('otp_codes').update({ consumed_at: new Date().toISOString() }).eq('id', row.id);
  return { ok: true };
}