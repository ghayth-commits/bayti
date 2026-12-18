import { NextResponse } from 'next/server';
import { getAdminClient } from '@/lib/supabase/admin';
import { getSessionUser } from '@/lib/auth/session';
import { validateStoreInput } from '@/lib/validation/store';
import { generateSlug } from '@/lib/slug';

export async function GET(request) {
  const admin = getAdminClient();
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q')?.trim();
  const category = searchParams.get('category');
  const limit = Math.min(Number(searchParams.get('limit') || 24), 60);
  const offset = Number(searchParams.get('offset') || 0);
  let query = admin.from('stores_public')
    .select('id, name, slug, description, cover_url, avatar_url, category_id, is_verified, is_new, rating_avg, rating_count, created_at')
    .order('is_verified', { ascending: false }).order('created_at', { ascending: false })
    .range(offset, offset + limit - 1);
  if (q) query = query.ilike('name', `%${q}%`);
  if (category) query = query.eq('category_id', category);
  const { data, error } = await query;
  if (error) return NextResponse.json({ error: 'server_error' }, { status: 500 });
  return NextResponse.json({ stores: data });
}

export async function POST(request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  const v = validateStoreInput(body);
  if (!v.ok) return NextResponse.json({ error: 'invalid', details: v.errors }, { status: 400 });
  const admin = getAdminClient();
  const baseSlug = generateSlug(v.data.name) || 'store';
  const slug = `${baseSlug}-${Date.now().toString(36)}`;
  const { data, error } = await admin.from('stores').insert({
    owner_id: user.id, name: v.data.name, slug,
    description: v.data.description || null,
    whatsapp_number: v.data.whatsapp_number,
    category_id: body.category_id || null,
    cover_url: body.cover_url || null,
    avatar_url: body.avatar_url || null,
    status: 'pending',
  }).select('id, name, slug, status').single();
  if (error) return NextResponse.json({ error: 'server_error' }, { status: 500 });
  return NextResponse.json({ store: data });
}