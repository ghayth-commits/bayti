import { NextResponse } from 'next/server';
import { getAdminClient } from '@/lib/supabase/admin';
import { requireAdmin } from '@/lib/auth/session';
import { generateSlug } from '@/lib/slug';

export async function GET() {
  const admin = getAdminClient();
  const { data, error } = await admin.from('categories').select('*')
    .order('sort_order', { ascending: true });
  if (error) return NextResponse.json({ error: 'server_error' }, { status: 500 });
  return NextResponse.json({ categories: data });
}

export async function POST(request) {
  await requireAdmin();
  const body = await request.json().catch(() => ({}));
  if (!body.name_ar) return NextResponse.json({ error: 'name_required' }, { status: 400 });
  const slug = body.slug || generateSlug(body.name_ar);
  const admin = getAdminClient();
  const { data, error } = await admin.from('categories').insert({
    slug, name_ar: body.name_ar, name_en: body.name_en || null,
    icon: body.icon || null, sort_order: body.sort_order || 0,
    is_active: body.is_active !== false,
  }).select().single();
  if (error) return NextResponse.json({ error: 'server_error' }, { status: 500 });
  return NextResponse.json({ category: data });
}

export async function DELETE(request) {
  await requireAdmin();
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'id_required' }, { status: 400 });
  const admin = getAdminClient();
  await admin.from('categories').delete().eq('id', id);
  return NextResponse.json({ ok: true });
}