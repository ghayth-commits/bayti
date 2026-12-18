import StarRating from '@/components/ui/StarRating';

export default function StoreInfo({ store }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-4 space-y-2">
      {store.description && <p className="text-sm text-muted">{store.description}</p>}
      <div className="flex items-center gap-3 text-sm">
        <StarRating value={Math.round(store.rating_avg || 0)} />
        <span className="text-muted">{store.rating_avg || 0} ({store.rating_count || 0})</span>
      </div>
    </div>
  );
}