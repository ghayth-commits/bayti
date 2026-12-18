import Link from 'next/link';
import content from '@/content/ar.json';

export default function StoreProducts({ products }) {
  if (!products?.length) {
    return <div className="mx-auto max-w-6xl px-4 py-8 text-muted text-center">{content.store.noProducts}</div>;
  }
  return (
    <div className="mx-auto max-w-6xl px-4 py-4">
      <h2 className="text-lg font-semibold mb-3">{content.store.products}</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {products.map((p) => (
          <Link key={p.id} href={`/product/${p.id}`} className="card overflow-hidden">
            <div className="aspect-square bg-bg">
              {p.image_url && (
                <img src={p.image_url} alt={p.name} loading="lazy" className="w-full h-full object-cover" />
              )}
            </div>
            <div className="p-2">
              <div className="text-sm font-medium truncate">{p.name}</div>
              <div className="text-xs text-muted">{p.price_yer} ر.ي</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}