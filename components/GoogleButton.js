'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api, saveSession } from '@/lib/api';

// Google Identity Services button. On success the ID token (credential) is
// sent to the backend, which verifies it and either signs the user in
// (approved accounts) or creates a pending account for superadmin approval.
export default function GoogleButton({ onMessage }) {
  const router = useRouter();
  const buttonRef = useRef(null);
  const [unavailable, setUnavailable] = useState(false);
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  useEffect(() => {
    if (!clientId) { setUnavailable(true); return; }
    let cancelled = false;

    async function handleCredential(response) {
      try {
        const data = await api('/api/auth/google', {
          method: 'POST',
          body: JSON.stringify({ credential: response.credential }),
        });
        if (data.token) {
          saveSession(data);
          router.replace('/dashboard');
        } else {
          onMessage(data.message || 'Account created. A superadmin must approve it before you can sign in.', 'success');
        }
      } catch (error) {
        onMessage(error.message, error.code === 'ACCOUNT_PENDING' ? 'pending' : 'error');
      }
    }

    function renderButton() {
      if (cancelled || !window.google || !buttonRef.current) return;
      window.google.accounts.id.initialize({ client_id: clientId, callback: handleCredential });
      window.google.accounts.id.renderButton(buttonRef.current, {
        theme: 'outline', size: 'large', width: 320, text: 'continue_with',
      });
    }

    if (window.google) {
      renderButton();
    } else {
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.onload = renderButton;
      script.onerror = () => setUnavailable(true);
      document.head.appendChild(script);
    }
    return () => { cancelled = true; };
  }, [clientId, onMessage, router]);

  if (unavailable) {
    return <p className="text-xs text-slate-400 text-center">Google sign-in is not configured yet.</p>;
  }
  return <div className="flex justify-center" ref={buttonRef} />;
}
