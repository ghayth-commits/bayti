import { redirect } from 'next/navigation';
import StoreForm from '@/components/dashboard/StoreForm';
import { getSessionUser } from '@/lib/auth/session';
import { getAdminClient } from '@/lib/supabase/admin';

export default async function NewStorePage() {
  const user = await getSessionUser();
  if (!user) redirect('/login');

  const admin = getAdminClient();
  const { data: categories } = await admin.from('categories').select('*')
    .eq('is_active', true).order('sort_order');

  return (
    <div className="mx-auto max-w-lg px-4 py-6">
      <StoreForm categories={categories || []} />
    </div>
  );
}