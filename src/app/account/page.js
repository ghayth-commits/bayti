import { redirect } from 'next/navigation';
import { getSessionUser } from '@/lib/auth/session';
import content from '@/content/ar.json';

export default async function AccountPage() {
  const user = await getSessionUser();
  if (!user) redirect('/login');

  return (
    <div className="mx-auto max-w-lg px-4 py-8 space-y-4">
      <h1 className="text-xl font-bold">{content.account.title}</h1>
      <div className="card p-4 space-y-3">
        <div>
          <label className="text-sm">{content.account.name}</label>
          <input className="input" defaultValue={user.name || ''} />
        </div>
        <div className="text-sm text-muted">+{user.phone}</div>
      </div>
    </div>
  );
}