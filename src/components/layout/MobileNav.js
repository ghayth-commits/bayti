'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import content from '@/content/ar.json';

const items = [
  { href: '/', label: content.nav.home },
  { href: '/search', label: content.nav.search },
  { href: '/dashboard', label: content.nav.dashboard },
  { href: '/account', label: content.nav.account },
];

export default function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-border bg-surface">
      <ul className="grid grid-cols-4">
        {items.map((it) => {
          const active = pathname === it.href;
          return (
            <li key={it.href}>
              <Link href={it.href}
                className={`flex items-center justify-center h-14 text-xs ${
                  active ? 'text-primary font-semibold' : 'text-muted'
                }`}>
                {it.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}