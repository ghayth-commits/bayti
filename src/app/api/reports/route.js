import { NextResponse } from 'next/server';
import { getAdminClient } from '@/lib/supabase/admin';
import { getSessionUser } from '@/lib/auth/session';

export async function POST(request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  if (!body.reason) return NextResponse.json({ error: 'reason_required' }, { status: 400 });
  const admin = getAdminClient();
  const { error } = await admin.from('reports').insert({
    reporter_id: user.id, store_id: body.store_id || null,
    product_id: body.product_id || null,
    reason: body.reason, details: body.details || null,
  });
  if (error) return NextResponse.json({ error: 'server_error' }, { status: 500 });
  return NextResponse.json({ ok: true });
}