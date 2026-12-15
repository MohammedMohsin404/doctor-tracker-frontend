'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Shell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!localStorage.getItem('dt_token')) {
      router.replace('/login');
    } else {
      try { setUser(JSON.parse(localStorage.getItem('dt_user') || 'null')); } catch { setUser(null); }
      setReady(true);
    }
  }, [router]);

  if (!ready) return <div className="p-10 text-slate-500">Loading…</div>;

  const nav = [
    ['/dashboard', 'Dashboard'],
    ['/doctors', 'Doctors'],
    ['/patients', 'Patients'],
    ...(user?.role === 'superadmin' ? [['/users', 'User Approvals']] : []),
  ];

  function logout() {
    localStorage.removeItem('dt_token');
    localStorage.removeItem('dt_user');
    router.replace('/login');
  }

  return (
    <div className="min-h-screen md:flex">
      <aside className="md:w-60 bg-slate-900 text-white p-5 md:min-h-screen">
        <div className="font-bold text-xl mb-1">🩺 Doctor Tracker</div>
        <p className="text-slate-400 text-xs mb-6">Care Guide BD admin</p>
        <nav className="flex flex-wrap md:flex-col gap-2">
          {nav.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className={`px-3 py-2 rounded-lg text-sm ${pathname.startsWith(href) ? 'bg-blue-600' : 'hover:bg-slate-800'}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        {user && (
          <p className="mt-6 text-xs text-slate-400">
            {user.name}<br />
            <span className="capitalize">{user.role}</span> · {user.email}
          </p>
        )}
        <button className="mt-4 text-sm text-slate-300 hover:text-white" onClick={logout}>Logout</button>
      </aside>
      <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">{children}</main>
    </div>
  );
}
