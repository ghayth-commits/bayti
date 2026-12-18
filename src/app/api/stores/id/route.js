import { NextResponse } from 'next/server';
import { getAdminClient } from '@/lib/supabase/admin';
import { getSessionUser } from '@/lib/auth/session';

export async function GET(request, { params }) {
  const { id } = await params;
  const admin = getAdminClient();
  const { data: store, error } = await admin.from('stores_public').select('*').eq('id', id).single();
  if (error || !store) return NextResponse.json({ error: 'not_found' }, { status: 404 });
  const { data: products } = await admin.from('products')
    .select('id, name, price_yer, image_url, is_active, created_at')
    .eq('store_id', id).eq('is_active', true)
    .order('created_at', { ascending: false }).limit(24);
  return NextResponse.json({ store, products: products || [] });
}

export async function PATCH(request, { params }) {
  const { id } = await params;
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const admin = getAdminClient();
  const { data: store } = await admin.from('stores').select('owner_id').eq('id', id).single();
  if (!store || store.owner_id !== user.id) return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  const body = await request.json().catch(() => ({}));
  const allowed = ['name', 'description', 'cover_url', 'avatar_url', 'category_id'];
  const patch = {};
  for (const k of allowed) if (k in body) patch[k] = body[k];
  const { data, error } = await admin.from('stores').update(patch).eq('id', id).select().single();
  if (error) return NextResponse.json({ error: 'server_error' }, { status: 500 });
  return NextResponse.json({ store: data });
}