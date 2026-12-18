import Link from 'next/link';
import content from '@/content/ar.json';
import { getSessionUser } from '@/lib/auth/session';

export default async function Header() {
  const user = await getSessionUser();
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface/90 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold">{content.brand.name}</Link>
        <nav className="hidden md:flex items-center gap-4 text-sm">
          <Link href="/search">{content.nav.search}</Link>
          {user ? (
            <>
              <Link href="/dashboard">{content.nav.dashboard}</Link>
              <Link href="/account">{content.nav.account}</Link>
              {user.role === 'admin' && <Link href="/admin">{content.nav.admin}</Link>}
            </>
          ) : (
            <Link href="/login" className="btn btn-primary">{content.nav.login}</Link>
          )}
        </nav>
        <Link href="/search" className="md:hidden text-sm text-muted">{content.nav.search}</Link>
      </div>
    </header>
  );
}