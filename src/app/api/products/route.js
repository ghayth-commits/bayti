import { NextResponse } from 'next/server';
import { getAdminClient } from '@/lib/supabase/admin';
import { getSessionUser } from '@/lib/auth/session';
import { validateProductInput } from '@/lib/validation/product';

export async function POST(request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  const v = validateProductInput(body);
  if (!v.ok) return NextResponse.json({ error: 'invalid', details: v.errors }, { status: 400 });
  const admin = getAdminClient();
  const { data: store } = await admin.from('stores').select('id, owner_id').eq('id', body.store_id).single();
  if (!store || store.owner_id !== user.id) return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  const { data, error } = await admin.from('products').insert({
    store_id: store.id, name: v.data.name,
    description: v.data.description || null,
    price_yer: v.data.price_yer,
    image_url: body.image_url || null,
    category_id: body.category_id || null,
    is_active: true,
  }).select('*').single();
  if (error) return NextResponse.json({ error: 'server_error' }, { status: 500 });
  return NextResponse.json({ product: data });
}