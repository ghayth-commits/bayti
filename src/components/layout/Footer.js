import content from '@/content/ar.json';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-muted flex flex-col md:flex-row items-center justify-between gap-2">
        <span>© {new Date().getFullYear()} {content.brand.name} — {content.footer.rights}</span>
        <span>{content.footer.about}</span>
      </div>
    </footer>
  );
}