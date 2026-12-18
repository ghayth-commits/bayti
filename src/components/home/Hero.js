import content from '@/content/ar.json';

export default function Hero() {
  return (
    <section className="bg-surface border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-16 text-center">
        <h1 className="text-2xl md:text-4xl font-bold mb-3">{content.home.heroTitle}</h1>
        <p className="text-muted md:text-lg mb-6">{content.home.heroSubtitle}</p>
        <form action="/search" className="max-w-xl mx-auto flex gap-2">
          <input name="q" type="search" placeholder={content.home.searchPlaceholder} className="input flex-1" />
          <button className="btn btn-primary">{content.common.search}</button>
        </form>
      </div>
    </section>
  );
}