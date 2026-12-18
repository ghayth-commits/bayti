import { NextResponse } from 'next/server';
import { getAdminClient } from '@/lib/supabase/admin';
import { requireAdmin } from '@/lib/auth/session';

export async function GET() {
  await requireAdmin();
  const admin = getAdminClient();
  const { data, error } = await admin.from('reports').select('*')
    .order('created_at', { ascending: false }).limit(100);
  if (error) return NextResponse.json({ error: 'server_error' }, { status: 500 });
  return NextResponse.json({ reports: data });
}

export async function PATCH(request) {
  const adminUser = await requireAdmin();
  const body = await request.json().catch(() => ({}));
  const admin = getAdminClient();
  const patch = {
    status: body.status || 'resolved',
    resolved_by: adminUser.id,
    resolved_at: new Date().toISOString(),
  };
  const { error } = await admin.from('reports').update(patch).eq('id', body.id);
  if (error) return NextResponse.json({ error: 'server_error' }, { status: 500 });
  return NextResponse.json({ ok: true });
}