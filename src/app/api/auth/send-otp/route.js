import { NextResponse } from 'next/server';
import { validatePhone } from '@/lib/validation/auth';
import { createOtp } from '@/lib/auth/otp';
import { checkRateLimit } from '@/lib/rateLimit';
import crypto from 'crypto';

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const v = validatePhone(body.phone);
  if (!v.ok) return NextResponse.json({ error: v.error }, { status: 400 });
  const ip = request.headers.get('x-forwarded-for') || 'unknown';
  const ipHash = crypto.createHash('sha256').update(ip + process.env.IP_SALT).digest('hex');
  const allowed = await checkRateLimit(`otp:${v.phone}:${ipHash}`, 5, 60);
  if (!allowed) return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
  const { code } = await createOtp(v.phone);
  if (process.env.OTP_DEV_MODE === 'true') console.log(`[OTP MOCK] ${v.phone} → ${code}`);
  return NextResponse.json({ ok: true });
}