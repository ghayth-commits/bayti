import { notFound } from 'next/navigation';
import ProductGallery from '@/components/product/ProductGallery';
import ProductInfo from '@/components/product/ProductInfo';
import ContactButton from '@/components/product/ContactButton';
import { getAdminClient } from '@/lib/supabase/admin';

export const revalidate = 60;

export default async function ProductPage({ params }) {
  const { id } = await params;
  const admin = getAdminClient();
  const { data: product } = await admin.from('products')
    .select('id, store_id, name, description, price_yer, image_url, is_active')
    .eq('id', id).eq('is_active', true).single();
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <ProductGallery image={product.image_url} />
      <div className="space-y-4">
        <ProductInfo product={product} />
        <ContactButton storeId={product.store_id} productId={product.id} />
      </div>
    </div>
  );
}