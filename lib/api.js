const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export async function api(path, options = {}) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('dt_token') : null;
  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const data = await res.json().catch(() => ({}));
  const onAuthPage = typeof window !== 'undefined' && ['/login', '/signup'].includes(location.pathname);
  if (res.status === 401 && typeof window !== 'undefined' && !onAuthPage) {
    localStorage.removeItem('dt_token');
    localStorage.removeItem('dt_user');
    location.href = '/login';
  }
  if (!res.ok) {
    const error = new Error(data.message || 'Request failed');
    error.status = res.status;
    error.code = data.code;
    error.data = data;
    throw error;
  }
  return data;
}

export function saveSession(data) {
  localStorage.setItem('dt_token', data.token);
  localStorage.setItem('dt_user', JSON.stringify(data.user));
}

export const qs = (o) => {
  const p = new URLSearchParams();
  Object.entries(o).forEach(([k, v]) => { if (v !== '' && v != null) p.set(k, v); });
  return p.toString() ? `?${p}` : '';
};
