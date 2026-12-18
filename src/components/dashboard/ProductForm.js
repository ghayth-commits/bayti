'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import content from '@/content/ar.json';
import { uploadImage } from '@/lib/upload';

export default function ProductForm({ storeId, categories }) {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', description: '', price_yer: '', category_id: '' });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const imageUrl = image ? await uploadImage(image, 'products') : null;
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          store_id: storeId, ...form,
          price_yer: Number(form.price_yer), image_url: imageUrl,
        }),
      });
      if (!res.ok) throw new Error('failed');
      alert(content.productForm.success);
      router.push('/dashboard');
      router.refresh();
    } catch {
      setError(content.productForm.error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="card p-4 space-y-3">
      <h2 className="font-semibold text-lg">{content.productForm.title}</h2>
      <div>
        <label className="text-sm">{content.productForm.name}</label>
        <input className="input" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      </div>
      <div>
        <label className="text-sm">{content.productForm.description}</label>
        <textarea className="input" rows={3} value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })} />
      </div>
      <div>
        <label className="text-sm">{content.productForm.price}</label>
        <input className="input" type="number" min="0" value={form.price_yer}
          onChange={(e) => setForm({ ...form, price_yer: e.target.value })} required />
      </div>
      <div>
        <label className="text-sm">{content.productForm.category}</label>
        <select className="input" value={form.category_id}
          onChange={(e) => setForm({ ...form, category_id: e.target.value })}>
          <option value=""></option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name_ar}</option>)}
        </select>
      </div>
      <div>
        <label className="text-sm">{content.productForm.image}</label>
        <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} />
      </div>
      {error && <div className="text-danger text-sm">{error}</div>}
      <button disabled={loading} className="btn btn-primary w-full">
        {loading ? content.common.loading : content.productForm.submit}
      </button>
    </form>
  );
}