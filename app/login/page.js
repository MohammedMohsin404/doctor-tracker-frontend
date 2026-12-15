'use client';
import {useState} from 'react';import {useRouter} from 'next/navigation';import {api} from '@/lib/api';
export default function Login(){
  const router=useRouter(),[form,setForm]=useState({email:'admin@doctortracker.demo',password:'Doctor@123'}),[error,setError]=useState(''),[busy,setBusy]=useState(false);
  async function submit(e){e.preventDefault();setBusy(true);setError('');
    try{const d=await api('/api/auth/login',{method:'POST',body:JSON.stringify(form)});
      localStorage.setItem('dt_token',d.token);router.replace('/dashboard');
    }catch(err){setError(err.message)}finally{setBusy(false)}}
  return <div className="min-h-screen flex items-center justify-center p-4">
    <form onSubmit={submit} className="card w-full max-w-sm space-y-4">
      <div><h1 className="text-2xl font-bold">🩺 Doctor Tracker</h1><p className="text-slate-500 text-sm mt-1">Sign in to manage doctors & patients.</p></div>
      {error&&<p className="text-red-600 bg-red-50 rounded-lg p-3 text-sm">{error}</p>}
      <label className="block text-sm">Email<input required type="email" className="input mt-1" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label>
      <label className="block text-sm">Password<input required type="password" className="input mt-1" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label>
      <button className="btn w-full" disabled={busy}>{busy?'Signing in…':'Sign in'}</button>
      <p className="text-xs text-slate-400">Demo: admin@doctortracker.demo / Doctor@123</p>
    </form></div>;
}
