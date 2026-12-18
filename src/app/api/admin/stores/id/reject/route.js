import { NextResponse } from 'next/server';
import { getAdminClient } from '@/lib/supabase/admin';
import { requireAdmin } from '@/lib/auth/session';

export async function POST(request, { params }) {
  await requireAdmin();
  const { id } = await params;
  const body = await request.json().catch(() => ({}));
  const admin = getAdminClient();
  const { error } = await admin.from('stores')
    .update({ status: 'rejected', rejection_reason: body.reason || null }).eq('id', id);
  if (error) return NextResponse.json({ error: 'server_error' }, { status: 500 });
  return NextResponse.json({ ok: true });
}