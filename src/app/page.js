import Hero from '@/components/home/Hero';
import CategoriesGrid from '@/components/home/CategoriesGrid';
import FeaturedStores from '@/components/home/FeaturedStores';
import MostOrdered from '@/components/home/MostOrdered';
import { getAdminClient } from '@/lib/supabase/admin';
import { CONFIG } from '@/config/site';

export const revalidate = 60;

export default async function HomePage() {
  const admin = getAdminClient();
  const [cats, stores, products] = await Promise.all([
    admin.from('categories').select('*').eq('is_active', true)
      .order('sort_order', { ascending: true }).limit(CONFIG.home.categoriesLimit),
    admin.from('stores_public')
      .select('id, name, description, cover_url, is_verified, is_new')
      .order('is_verified', { ascending: false })
      .order('created_at', { ascending: false })
      .limit(CONFIG.pagination.homeFeaturedLimit),
    admin.from('products').select('id, name, price_yer, image_url')
      .eq('is_active', true)
      .order('views_count', { ascending: false })
      .limit(CONFIG.pagination.homeMostOrderedLimit),
  ]);

  return (
    <>
      <Hero />
      <CategoriesGrid categories={cats.data || []} />
      <FeaturedStores stores={stores.data || []} />
      <MostOrdered products={products.data || []} />
    </>
  );
}