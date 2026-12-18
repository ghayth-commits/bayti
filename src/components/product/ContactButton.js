'use client';
import { useState } from 'react';
import content from '@/content/ar.json';

export default function ContactButton({ storeId, productId }) {
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    try {
      const res = await fetch(`/api/contact/${storeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: productId || null }),
      });
      if (res.status === 401) { alert(content.contact.unauthorized); return; }
      if (res.status === 429) { alert(content.contact.rateLimited); return; }
      if (!res.ok) throw new Error('failed');
      const { url } = await res.json();
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch {
      alert(content.contact.error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button onClick={handleClick} disabled={loading} className="btn btn-primary w-full">
      {loading ? content.contact.loading : content.product.contact}
    </button>
  );
}