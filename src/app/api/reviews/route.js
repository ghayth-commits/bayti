import { NextResponse } from 'next/server';
import { getAdminClient } from '@/lib/supabase/admin';
import { getSessionUser } from '@/lib/auth/session';

export async function POST(request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  const rating = Number(body.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json({ error: 'invalid_rating' }, { status: 400 });
  }
  if (!body.store_id) return NextResponse.json({ error: 'store_required' }, { status: 400 });
  const admin = getAdminClient();
  const { error } = await admin.from('reviews').insert({
    store_id: body.store_id, product_id: body.product_id || null,
    user_id: user.id, rating, comment: body.comment || null,
  });
  if (error) {
    if (error.code === '23505') return NextResponse.json({ error: 'already_reviewed' }, { status: 409 });
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}