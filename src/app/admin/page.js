import { redirect } from 'next/navigation';
import content from '@/content/ar.json';
import { getSessionUser } from '@/lib/auth/session';
import { getAdminClient } from '@/lib/supabase/admin';

export default async function AdminPage() {
  const user = await getSessionUser();
  if (!user) redirect('/login');
  if (user.role !== 'admin') redirect('/');

  const admin = getAdminClient();
  const [stores, reports, categories] = await Promise.all([
    admin.from('stores').select('id, name, status, created_at')
      .order('created_at', { ascending: false }).limit(50),
    admin.from('reports').select('*')
      .order('created_at', { ascending: false }).limit(50),
    admin.from('categories').select('*').order('sort_order'),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 space-y-8">
      <h1 className="text-xl font-bold">{content.admin.title}</h1>

      <section>
        <h2 className="font-semibold mb-3">{content.admin.stores}</h2>
        <div className="space-y-2">
          {(stores.data || []).map((s) => (
            <div key={s.id} className="card p-3 flex items-center justify-between">
              <div>
                <div className="font-medium">{s.name}</div>
                <div className="text-xs text-muted">{s.status}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-semibold mb-3">{content.admin.reports}</h2>
        <div className="space-y-2">
          {(reports.data || []).map((r) => (
            <div key={r.id} className="card p-3">
              <div className="text-sm">{r.reason}</div>
              <div className="text-xs text-muted">{r.status}</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-semibold mb-3">{content.admin.categories}</h2>
        <div className="space-y-2">
          {(categories.data || []).map((c) => (
            <div key={c.id} className="card p-3 flex items-center justify-between">
              <span>{c.name_ar}</span>
              <span className="text-xs text-muted">{c.slug}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}