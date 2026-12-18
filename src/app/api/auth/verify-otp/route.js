import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { validatePhone, validateOtpCode } from '@/lib/validation/auth';
import { verifyOtp } from '@/lib/auth/otp';
import { signToken, TOKEN_COOKIE } from '@/lib/auth/jwt';
import { getAdminClient } from '@/lib/supabase/admin';

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const p = validatePhone(body.phone);
  if (!p.ok) return NextResponse.json({ error: p.error }, { status: 400 });
  const c = validateOtpCode(body.code);
  if (!c.ok) return NextResponse.json({ error: c.error }, { status: 400 });
  const result = await verifyOtp(p.phone, c.code);
  if (!result.ok) return NextResponse.json({ error: result.reason }, { status: 400 });
  const admin = getAdminClient();
  const { data: existing } = await admin.from('users')
    .select('id, phone, name, avatar_url, role').eq('phone', p.phone).maybeSingle();
  let user = existing;
  if (!user) {
    const { data: created, error } = await admin.from('users').insert({ phone: p.phone })
      .select('id, phone, name, avatar_url, role').single();
    if (error) return NextResponse.json({ error: 'server_error' }, { status: 500 });
    user = created;
  }
  const token = await signToken({ sub: user.id, role: user.role });
  const cookieStore = await cookies();
  cookieStore.set(TOKEN_COOKIE, token, {
    httpOnly: true, sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/', maxAge: 30 * 24 * 60 * 60,
  });
  return NextResponse.json({ user });
}