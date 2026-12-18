import content from '@/content/ar.json';
import Badge from '@/components/ui/Badge';

export default function StoreHeader({ store }) {
  return (
    <div>
      <div className="aspect-[16/6] bg-bg overflow-hidden">
        {store.cover_url && (
          <img src={store.cover_url} alt={store.name} className="w-full h-full object-cover" />
        )}
      </div>
      <div className="mx-auto max-w-6xl px-4 -mt-10 relative">
        <div className="flex items-end gap-3">
          <div className="w-20 h-20 rounded-full bg-surface border-4 border-bg overflow-hidden">
            {store.avatar_url && (
              <img src={store.avatar_url} alt={store.name} className="w-full h-full object-cover" />
            )}
          </div>
          <div className="pb-2">
            <h1 className="text-xl font-bold flex items-center gap-2">
              {store.name}
              {store.is_verified && <Badge tone="success">{content.store.verified}</Badge>}
              {store.is_new && <Badge tone="primary">{content.store.new}</Badge>}
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
}