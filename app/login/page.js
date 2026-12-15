'use client';
import { useCallback, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api, saveSession } from '@/lib/api';
import GoogleButton from '@/components/GoogleButton';

export default function Login() {
  const router = useRouter();
  const [form, setForm] = useState({ email: 'admin@doctortracker.demo', password: 'Doctor@123' });
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);

  const showMessage = useCallback((text, type = 'error') => setMessage({ text, type }), []);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      const data = await api('/api/auth/login', { method: 'POST', body: JSON.stringify(form) });
      saveSession(data);
      router.replace('/dashboard');
    } catch (error) {
      showMessage(error.message, error.code === 'ACCOUNT_PENDING' ? 'pending' : 'error');
    } finally {
      setBusy(false);
    }
  }

  const messageClass = message?.type === 'success'
    ? 'text-green-700 bg-green-50 border border-green-200'
    : message?.type === 'pending'
      ? 'text-amber-700 bg-amber-50 border border-amber-200'
      : 'text-red-600 bg-red-50 border border-red-200';

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={submit} className="card w-full max-w-sm space-y-4">
        <div>
          <h1 className="text-2xl font-bold">🩺 Doctor Tracker</h1>
          <p className="text-slate-500 text-sm mt-1">Sign in to manage doctors &amp; patients.</p>
        </div>
        {message && <p className={`rounded-lg p-3 text-sm ${messageClass}`}>{message.text}</p>}
        <label className="block text-sm">Email
          <input required type="email" className="input mt-1" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </label>
        <label className="block text-sm">Password
          <input required type="password" className="input mt-1" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </label>
        <button className="btn w-full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="flex-1 border-t" /> or <span className="flex-1 border-t" />
        </div>
        <GoogleButton onMessage={showMessage} />
        <p className="text-sm text-center text-slate-500">
          New here? <Link href="/signup" className="text-blue-600 font-medium">Create an account</Link>
        </p>
        <p className="text-xs text-slate-400 text-center">
          New accounts need superadmin approval before first sign-in.<br />
          Demo superadmin: admin@doctortracker.demo / Doctor@123
        </p>
      </form>
    </div>
  );
}
