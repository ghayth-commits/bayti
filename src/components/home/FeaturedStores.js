import Link from 'next/link';
import content from '@/content/ar.json';
import Badge from '@/components/ui/Badge';

export default function FeaturedStores({ stores }) {
  if (!stores?.length) return null;
  return (
    <section className="mx-auto max-w-6xl px-4 py-6">
      <h2 className="text-lg font-semibold mb-4">{content.home.featuredTitle}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stores.map((s) => (
          <Link key={s.id} href={`/store/${s.id}`} className="card overflow-hidden">
            <div className="aspect-video bg-bg">
              {s.cover_url && (
                <img src={s.cover_url} alt={s.name} loading="lazy" className="w-full h-full object-cover" />
              )}
            </div>
            <div className="p-3">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-medium truncate">{s.name}</h3>
                {s.is_verified && <Badge tone="success">{content.store.verified}</Badge>}
                {s.is_new && <Badge tone="primary">{content.store.new}</Badge>}
              </div>
              <p className="text-xs text-muted line-clamp-2">{s.description || ''}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}