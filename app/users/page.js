'use client';
import { useCallback, useEffect, useState } from 'react';
import Shell from '@/components/Shell';
import { States } from '@/components/ui';
import { api } from '@/lib/api';

const FILTERS = [
  ['', 'All'],
  ['pending', 'Pending'],
  ['approved', 'Approved'],
  ['rejected', 'Rejected'],
];

const badgeClass = {
  pending: 'bg-amber-100 text-amber-700',
  approved: 'bg-green-100 text-green-700',
  rejected: 'bg-red-100 text-red-700',
};

export default function Users() {
  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState({ pending: 0, approved: 0, rejected: 0 });
  const [status, setStatus] = useState('pending');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(() => {
    setLoading(true);
    api(`/api/users${status ? `?status=${status}` : ''}`)
      .then((d) => { setItems(d.items); setSummary(d.summary); setError(''); })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [status]);

  useEffect(load, [load]);

  async function setUserStatus(user, nextStatus) {
    try {
      await api(`/api/users/${user.id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: nextStatus }),
      });
      load();
    } catch (e) {
      alert(e.message);
    }
  }

  return (
    <Shell>
      <h1 className="text-2xl font-bold mb-1">User Approvals</h1>
      <p className="text-slate-500 text-sm mb-5">
        New sign-ups stay pending until you approve them. Only approved users can sign in.
        {' '}({summary.pending} pending · {summary.approved} approved · {summary.rejected} rejected)
      </p>
      <div className="flex gap-2 mb-4">
        {FILTERS.map(([value, label]) => (
          <button
            key={value || 'all'}
            onClick={() => setStatus(value)}
            className={`px-3 py-2 rounded-lg text-sm ${status === value ? 'bg-blue-600 text-white' : 'bg-white border'}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="card overflow-x-auto">
        <States loading={loading} error={error} empty={!loading && !items.length} />
        {!!items.length && (
          <table className="w-full min-w-[700px]">
            <thead>
              <tr><th>Name</th><th>Email</th><th>Role</th><th>Sign-up</th><th>Status</th><th>Joined</th><th></th></tr>
            </thead>
            <tbody>
              {items.map((u) => (
                <tr key={u.id}>
                  <td className="font-medium">{u.name}</td>
                  <td>{u.email}</td>
                  <td className="capitalize">{u.role}</td>
                  <td className="capitalize">{u.authProvider}</td>
                  <td>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${badgeClass[u.status]}`}>
                      {u.status}
                    </span>
                  </td>
                  <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td className="whitespace-nowrap">
                    {u.role !== 'superadmin' && u.status !== 'approved' && (
                      <button className="text-green-600 mr-3" onClick={() => setUserStatus(u, 'approved')}>Approve</button>
                    )}
                    {u.role !== 'superadmin' && u.status !== 'rejected' && (
                      <button className="text-red-600" onClick={() => setUserStatus(u, 'rejected')}>Reject</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Shell>
  );
}
