"use client";

import { useState, type FormEvent } from 'react';
import c from './reading.module.css';

const SUBSCRIBE_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycby_WJm2RihnWgt8dHP3YQrO3nBvlFoEbfaq2eyzbfZBFUgkU5VGiOvvDMARr-wIkYba/exec';

type Status = 'idle' | 'submitting' | 'success' | 'error';

/** Email sign up. The answer of the endpoint cannot be read from the browser, so an error only means the request never left. */
export default function SignUp({ blogTitle }: { blogTitle?: string }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || status === 'submitting') return;
    setStatus('submitting');
    try {
      await fetch(SUBSCRIBE_WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ email, blogTitle: blogTitle || '', sourceUrl: window.location.href }),
      });
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className={c.signup}>
      <div>
        <h2>Get the next one by email</h2>
        <p>Sent now and then, when there is something worth reading. We never share your address, and you can leave any time.</p>
      </div>
      <div>
        <div aria-live="polite">{status === 'success' && <p className={c.thanks}>Thanks, you&apos;re on the list.</p>}</div>
        {status !== 'success' && (
          <form onSubmit={onSubmit} className={c.needsJs}>
            <label htmlFor="signup-email" className="sr-only">Your email</label>
            <input id="signup-email" type="email" name="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="pp-input" />
            <button type="submit" disabled={status === 'submitting'} className="pp-btn is-plain">{status === 'submitting' ? 'Sending' : 'Sign me up'}</button>
          </form>
        )}
        {status === 'error' && <p role="alert" className="pp-err">That didn&apos;t go through. Check your connection and try again.</p>}
        <p className={c.feed}>Or follow the <a href="/blog/rss.xml">RSS feed</a>.</p>
      </div>
    </div>
  );
}
