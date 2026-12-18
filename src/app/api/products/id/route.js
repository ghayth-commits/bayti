import { NextResponse } from 'next/server';
import { getAdminClient } from '@/lib/supabase/admin';
import { getSessionUser } from '@/lib/auth/session';

export async function GET(request, { params }) {
  const { id } = await params;
  const admin = getAdminClient();
  const { data, error } = await admin.from('products')
    .select('id, store_id, name, description, price_yer, image_url, category_id, is_active, created_at')
    .eq('id', id).eq('is_active', true).single();
  if (error || !data) return NextResponse.json({ error: 'not_found' }, { status: 404 });
  return NextResponse.json({ product: data });
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const admin = getAdminClient();
  const { data: p } = await admin.from('products').select('store_id, stores(owner_id)').eq('id', id).single();
  if (!p || p.stores?.owner_id !== user.id) return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  await admin.from('products').update({ is_active: false }).eq('id', id);
  return NextResponse.json({ ok: true });
}