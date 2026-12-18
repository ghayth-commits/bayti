import { cookies } from 'next/headers';
import { verifyToken, TOKEN_COOKIE } from './jwt';
import { getAdminClient } from '@/lib/supabase/admin';

export async function getSessionUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(TOKEN_COOKIE)?.value;
  if (!token) return null;
  const payload = await verifyToken(token);
  if (!payload?.sub) return null;
  const admin = getAdminClient();
  const { data } = await admin.from('users')
    .select('id, phone, name, avatar_url, role, is_active')
    .eq('id', payload.sub).single();
  if (!data || !data.is_active) return null;
  return data;
}

export async function requireUser() {
  const user = await getSessionUser();
  if (!user) throw new Response(JSON.stringify({ error: 'unauthorized' }), { status: 401 });
  return user;
}

export async function requireAdmin() {
  const user = await getSessionUser();
  if (!user || user.role !== 'admin') {
    throw new Response(JSON.stringify({ error: 'forbidden' }), { status: 403 });
  }
  return user;
}