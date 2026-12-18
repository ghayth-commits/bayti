import { notFound } from 'next/navigation';
import StoreHeader from '@/components/store/StoreHeader';
import StoreInfo from '@/components/store/StoreInfo';
import StoreProducts from '@/components/store/StoreProducts';
import ContactButton from '@/components/product/ContactButton';
import { getAdminClient } from '@/lib/supabase/admin';

export const revalidate = 60;

export default async function StorePage({ params }) {
  const { id } = await params;
  const admin = getAdminClient();
  const { data: store } = await admin.from('stores_public').select('*').eq('id', id).single();
  if (!store) notFound();

  const { data: products } = await admin.from('products')
    .select('id, name, price_yer, image_url')
    .eq('store_id', id).eq('is_active', true)
    .order('created_at', { ascending: false }).limit(24);

  return (
    <>
      <StoreHeader store={store} />
      <StoreInfo store={store} />
      <div className="mx-auto max-w-6xl px-4 pb-4">
        <ContactButton storeId={store.id} />
      </div>
      <StoreProducts products={products || []} />
    </>
  );
}