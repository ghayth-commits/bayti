'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import content from '@/content/ar.json';

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState('phone');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function sendOtp(e) {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || 'failed');
      setStep('code');
    } catch {
      setError(content.auth.invalidPhone);
    } finally { setLoading(false); }
  }

  async function verify(e) {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, code }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || 'failed');
      router.push('/dashboard');
      router.refresh();
    } catch {
      setError(content.auth.invalidCode);
    } finally { setLoading(false); }
  }

  return (
    <div className="mx-auto max-w-sm px-4 py-10">
      <h1 className="text-xl font-bold mb-4">{content.auth.title}</h1>

      {step === 'phone' && (
        <form onSubmit={sendOtp} className="space-y-3">
          <label className="text-sm">{content.auth.phoneLabel}</label>
          <input className="input" placeholder={content.auth.phonePlaceholder}
            value={phone} onChange={(e) => setPhone(e.target.value)} required />
          {error && <div className="text-danger text-sm">{error}</div>}
          <button className="btn btn-primary w-full" disabled={loading}>
            {loading ? content.common.loading : content.auth.sendOtp}
          </button>
        </form>
      )}

      {step === 'code' && (
        <form onSubmit={verify} className="space-y-3">
          <label className="text-sm">{content.auth.codeLabel}</label>
          <input className="input" placeholder={content.auth.codePlaceholder}
            value={code} onChange={(e) => setCode(e.target.value)} maxLength={6} required />
          {error && <div className="text-danger text-sm">{error}</div>}
          <button className="btn btn-primary w-full" disabled={loading}>
            {loading ? content.common.loading : content.auth.verify}
          </button>
          <button type="button" onClick={() => setStep('phone')} className="btn btn-outline w-full">
            {content.auth.changePhone}
          </button>
        </form>
      )}
    </div>
  );
}