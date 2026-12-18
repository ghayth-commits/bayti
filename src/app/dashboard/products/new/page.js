import { redirect } from 'next/navigation';
import ProductForm from '@/components/dashboard/ProductForm';
import { getSessionUser } from '@/lib/auth/session';
import { getAdminClient } from '@/lib/supabase/admin';
import content from '@/content/ar.json';

export default async function NewProductPage() {
  const user = await getSessionUser();
  if (!user) redirect('/login');

  const admin = getAdminClient();
  const { data: store } = await admin.from('stores').select('id')
    .eq('owner_id', user.id).maybeSingle();

  if (!store) {
    return (
      <div className="mx-auto max-w-lg px-4 py-10 text-center text-muted">
        {content.dashboard.noStoreBody}
      </div>
    );
  }

  const { data: categories } = await admin.from('categories').select('*')
    .eq('is_active', true).order('sort_order');

  return (
    <div className="mx-auto max-w-lg px-4 py-6">
      <ProductForm storeId={store.id} categories={categories || []} />
    </div>
  );
}