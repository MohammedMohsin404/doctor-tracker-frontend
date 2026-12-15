'use client';
import Link from 'next/link';import {usePathname,useRouter} from 'next/navigation';import {useEffect,useState} from 'react';
const nav=[['/dashboard','Dashboard'],['/doctors','Doctors'],['/patients','Patients']];
export default function Shell({children}){
  const pathname=usePathname(),router=useRouter(),[ready,setReady]=useState(false);
  useEffect(()=>{if(!localStorage.getItem('dt_token'))router.replace('/login');else setReady(true)},[router]);
  if(!ready)return <div className="p-10 text-slate-500">Loading…</div>;
  return <div className="min-h-screen md:flex">
    <aside className="md:w-60 bg-slate-900 text-white p-5 md:min-h-screen">
      <div className="font-bold text-xl mb-1">🩺 Doctor Tracker</div>
      <p className="text-slate-400 text-xs mb-6">Care Guide BD admin</p>
      <nav className="flex md:flex-col gap-2">{nav.map(([href,label])=>(
        <Link key={href} href={href} className={`px-3 py-2 rounded-lg text-sm ${pathname.startsWith(href)?'bg-blue-600':'hover:bg-slate-800'}`}>{label}</Link>))}
      </nav>
      <button className="mt-6 text-sm text-slate-300 hover:text-white" onClick={()=>{localStorage.removeItem('dt_token');router.replace('/login')}}>Logout</button>
    </aside>
    <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">{children}</main>
  </div>;
}
