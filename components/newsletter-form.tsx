'use client';

import { useState } from 'react';
import type { Dictionary } from '@/app/[locale]/dictionaries';

export function NewsletterForm({ dict }: { dict: Dictionary }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'submitting') return;
    setStatus('submitting');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error('failed');
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <p className="mt-3 text-sm text-gold-leaf">
        {dict.footer.newsletter_success ?? 'Thanks for joining.'}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-3 flex gap-2">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={dict.footer.newsletter_placeholder ?? 'you@example.com'}
        className="flex-1 rounded-sm bg-ivory/10 px-3 py-2 text-ivory placeholder:text-ivory/40 outline-none focus:bg-ivory/15"
      />
      <button
        type="submit"
        disabled={status === 'submitting'}
        className="rounded-sm bg-gold-leaf px-4 py-2 text-ink disabled:opacity-60"
      >
        {dict.footer.newsletter_cta ?? 'Join'}
      </button>
      {status === 'error' && (
        <span className="sr-only">{dict.footer.newsletter_error ?? 'Error'}</span>
      )}
    </form>
  );
}
