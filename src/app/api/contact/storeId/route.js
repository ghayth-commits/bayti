import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import crypto from 'crypto';
import { getAdminClient } from '@/lib/supabase/admin';
import { verifyToken, TOKEN_COOKIE } from '@/lib/auth/jwt';
import { buildWaLink } from '@/lib/whatsapp';
import { checkRateLimit } from '@/lib/rateLimit';
import { CONFIG } from '@/config/site';

export async function POST(request, { params }) {
  const { storeId } = await params;
  const cookieStore = await cookies();
  const token = cookieStore.get(TOKEN_COOKIE)?.value;
  const payload = token ? await verifyToken(token) : null;
  if (!payload?.sub) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const ip = request.headers.get('x-forwarded-for') || 'unknown';
  const ipHash = crypto.createHash('sha256').update(ip + process.env.IP_SALT).digest('hex');
  const allowed = await checkRateLimit(`contact:${payload.sub}:${ipHash}`,
    CONFIG.limits.contactRateLimit, CONFIG.limits.contactRateWindowSeconds);
  if (!allowed) return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
  const admin = getAdminClient();
  const { data: store } = await admin.from('stores')
    .select('whatsapp_number, status').eq('id', storeId).single();
  if (!store || store.status !== 'published') {
    return NextResponse.json({ error: 'not_found' }, { status: 404 });
  }
  const body = await request.json().catch(() => ({}));
  await admin.from('contact_clicks').insert({
    store_id: storeId, product_id: body.productId || null, user_id: payload.sub,
    ip_hash: ipHash, user_agent: request.headers.get('user-agent'),
  });
  return NextResponse.json({ url: buildWaLink(store.whatsapp_number) });
}