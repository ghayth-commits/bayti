import Link from 'next/link';
import content from '@/content/ar.json';
import { getAdminClient } from '@/lib/supabase/admin';

export default async function SearchPage({ searchParams }) {
  const sp = await searchParams;
  const q = sp?.q || '';
  const category = sp?.category || '';

  const admin = getAdminClient();
  const { data: categories } = await admin.from('categories').select('*')
    .eq('is_active', true).order('sort_order');

  let query = admin.from('stores_public')
    .select('id, name, description, cover_url, is_verified, is_new, rating_avg')
    .order('is_verified', { ascending: false }).limit(30);
  if (q) query = query.ilike('name', `%${q}%`);
  if (category) query = query.eq('category_id', category);
  const { data: stores } = await query;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 space-y-4">
      <h1 className="text-xl font-bold">{content.search.title}</h1>
      <form className="grid grid-cols-1 md:grid-cols-4 gap-2">
        <input name="q" defaultValue={q} placeholder={content.search.placeholder} className="input md:col-span-2" />
        <select name="category" defaultValue={category} className="input">
          <option value="">{content.search.allCategories}</option>
          {(categories || []).map((c) => <option key={c.id} value={c.id}>{c.name_ar}</option>)}
        </select>
        <button className="btn btn-primary">{content.search.apply}</button>
      </form>

      {stores?.length ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {stores.map((s) => (
            <Link key={s.id} href={`/store/${s.id}`} className="card overflow-hidden">
              <div className="aspect-video bg-bg">
                {s.cover_url && (
                  <img src={s.cover_url} alt={s.name} loading="lazy" className="w-full h-full object-cover" />
                )}
              </div>
              <div className="p-3">
                <h3 className="font-medium truncate">{s.name}</h3>
                <p className="text-xs text-muted line-clamp-2">{s.description || ''}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-muted text-center py-12">{content.search.noResults}</div>
      )}
    </div>
  );
}