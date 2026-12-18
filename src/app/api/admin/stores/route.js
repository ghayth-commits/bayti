import { NextResponse } from 'next/server';
import { getAdminClient } from '@/lib/supabase/admin';
import { requireAdmin } from '@/lib/auth/session';

export async function GET(request) {
  await requireAdmin();
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const admin = getAdminClient();
  let q = admin.from('stores')
    .select('id, name, slug, status, owner_id, category_id, created_at, rejection_reason')
    .order('created_at', { ascending: false }).limit(100);
  if (status) q = q.eq('status', status);
  const { data, error } = await q;
  if (error) return NextResponse.json({ error: 'server_error' }, { status: 500 });
  return NextResponse.json({ stores: data });
}