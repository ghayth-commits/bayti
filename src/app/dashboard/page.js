import Link from 'next/link';
import { redirect } from 'next/navigation';
import content from '@/content/ar.json';
import StatsCard from '@/components/dashboard/StatsCard';
import { getSessionUser } from '@/lib/auth/session';
import { getAdminClient } from '@/lib/supabase/admin';

export default async function DashboardPage() {
  const user = await getSessionUser();
  if (!user) redirect('/login');

  const admin = getAdminClient();
  const { data: store } = await admin.from('stores').select('*')
    .eq('owner_id', user.id).maybeSingle();

  if (!store) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 text-center space-y-4">
        <h1 className="text-2xl font-bold">{content.dashboard.noStoreTitle}</h1>
        <p className="text-muted">{content.dashboard.noStoreBody}</p>
        <Link href="/dashboard/store/new" className="btn btn-primary">
          {content.dashboard.createStore}
        </Link>
      </div>
    );
  }

  const { data: products } = await admin.from('products')
    .select('id, name, price_yer, is_active').eq('store_id', store.id);

  const statusLabel = content.dashboard.storeStatus[store.status] || store.status;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 space-y-6">
      <h1 className="text-xl font-bold">
        {content.dashboard.welcome}، {user.name || user.phone}
      </h1>

      <div className="card p-4 flex items-center justify-between">
        <div>
          <div className="font-semibold">{store.name}</div>
          <div className="text-xs text-muted mt-1">{statusLabel}</div>
        </div>
        <div className="flex gap-2">
          <Link href="/dashboard/products/new" className="btn btn-outline">
            {content.nav.newProduct}
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatsCard label={content.dashboard.stats.views} value={store.views_count} />
        <StatsCard label={content.dashboard.stats.clicks} value={store.clicks_count} />
        <StatsCard label={content.dashboard.stats.rating} value={store.rating_avg} />
        <StatsCard label={content.dashboard.stats.products} value={products?.length || 0} />
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-3">{content.dashboard.manageProducts}</h2>
        <div className="space-y-2">
          {(products || []).map((p) => (
            <div key={p.id} className="card p-3 flex items-center justify-between">
              <span>{p.name}</span>
              <span className="text-muted text-sm">{p.price_yer} ر.ي</span>
            </div>
          ))}
          {!products?.length && (
            <div className="text-muted text-sm">{content.common.empty}</div>
          )}
        </div>
      </div>
    </div>
  );
}