import content from '@/content/ar.json';

export default function OfflinePage() {
  return (
    <div className="mx-auto max-w-md px-4 py-16 text-center space-y-4">
      <h1 className="text-xl font-bold">{content.offline.title}</h1>
      <p className="text-muted">{content.offline.body}</p>
    </div>
  );
}