import Link from 'next/link';
import content from '@/content/ar.json';

export default function CategoriesGrid({ categories }) {
  if (!categories?.length) return null;
  return (
    <section className="mx-auto max-w-6xl px-4 py-6">
      <h2 className="text-lg font-semibold mb-4">{content.home.categoriesTitle}</h2>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {categories.map((c) => (
          <Link key={c.id} href={`/search?category=${c.id}`}
            className="flex flex-col items-center gap-1 min-w-[80px]">
            <span className="w-14 h-14 rounded-full bg-surface border border-border flex items-center justify-center text-xl">
              {c.icon || '🛍️'}
            </span>
            <span className="text-xs text-center">{c.name_ar}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}