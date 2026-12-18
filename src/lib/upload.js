'use client';
import { getSupabaseClient } from '@/lib/supabase/client';
import { CONFIG } from '@/config/site';

const MAX_BYTES = CONFIG.limits.maxImageSizeMB * 1024 * 1024;

export async function uploadImage(file, folder = 'uploads') {
  if (!file) return null;
  if (file.size > MAX_BYTES) throw new Error('file_too_large');
  const supabase = getSupabaseClient();
  const ext = file.name.split('.').pop() || 'jpg';
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const { error } = await supabase.storage.from('bayti').upload(path, file, { cacheControl: '3600', upsert: false });
  if (error) throw error;
  const { data } = supabase.storage.from('bayti').getPublicUrl(path);
  return data.publicUrl;
}