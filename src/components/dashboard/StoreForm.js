'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import content from '@/content/ar.json';
import { uploadImage } from '@/lib/upload';

export default function StoreForm({ categories }) {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', description: '', whatsapp_number: '', category_id: '' });
  const [cover, setCover] = useState(null);
  const [avatar, setAvatar] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const coverUrl = cover ? await uploadImage(cover, 'stores') : null;
      const avatarUrl = avatar ? await uploadImage(avatar, 'stores') : null;
      const res = await fetch('/api/stores', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, cover_url: coverUrl, avatar_url: avatarUrl }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.details?.join(', ') || j.error || 'failed');
      }
      alert(content.storeForm.success);
      router.push('/dashboard');
      router.refresh();
    } catch (err) {
      setError(err.message || content.storeForm.error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="card p-4 space-y-3">
      <h2 className="font-semibold text-lg">{content.storeForm.title}</h2>
      <div>
        <label className="text-sm">{content.storeForm.name}</label>
        <input className="input" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      </div>
      <div>
        <label className="text-sm">{content.storeForm.description}</label>
        <textarea className="input" rows={3} value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })} />
      </div>
      <div>
        <label className="text-sm">{content.storeForm.whatsapp}</label>
        <input className="input" placeholder="9677XXXXXXXX" value={form.whatsapp_number}
          onChange={(e) => setForm({ ...form, whatsapp_number: e.target.value })} required />
        <div className="text-xs text-muted mt-1">{content.storeForm.whatsappHint}</div>
      </div>
      <div>
        <label className="text-sm">{content.storeForm.category}</label>
        <select className="input" value={form.category_id}
          onChange={(e) => setForm({ ...form, category_id: e.target.value })}>
          <option value=""></option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name_ar}</option>)}
        </select>
      </div>
      <div>
        <label className="text-sm">{content.storeForm.cover}</label>
        <input type="file" accept="image/*" onChange={(e) => setCover(e.target.files?.[0] || null)} />
      </div>
      <div>
        <label className="text-sm">{content.storeForm.avatar}</label>
        <input type="file" accept="image/*" onChange={(e) => setAvatar(e.target.files?.[0] || null)} />
      </div>
      {error && <div className="text-danger text-sm">{error}</div>}
      <button disabled={loading} className="btn btn-primary w-full">
        {loading ? content.common.loading : content.storeForm.submit}
      </button>
    </form>
  );
}