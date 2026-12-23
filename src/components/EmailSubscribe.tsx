"use client";

import { useState } from 'react';

// Paste your Google Apps Script Web App URL here once deployed.
// Looks like: https://script.google.com/macros/s/AKfycb.../exec
const SUBSCRIBE_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycby_WJm2RihnWgt8dHP3YQrO3nBvlFoEbfaq2eyzbfZBFUgkU5VGiOvvDMARr-wIkYba/exec';

type Status = 'idle' | 'submitting' | 'success' | 'error';

interface Props {
  blogTitle?: string;
}

// Paper theme: one white piece with tape (styles: app/blog/_paper/paper-sub.css .ps-news). Used only by the blog post page.
export default function EmailSubscribe({ blogTitle }: Props) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || status === 'submitting') return;
    setStatus('submitting');

    try {
      if (SUBSCRIBE_WEBHOOK_URL) {
        await fetch(SUBSCRIBE_WEBHOOK_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            email,
            blogTitle: blogTitle || '',
            sourceUrl: typeof window !== 'undefined' ? window.location.href : '',
          }),
        });
      } else {
        // No webhook configured yet, silently no-op so the UI still feels responsive.
        await new Promise((r) => setTimeout(r, 400));
      }
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="ps-wrap ps-sec">
      <div className="ps-card ps-tape ps-news">
        <h2>Get the next post in your inbox</h2>
        <p>Hands-on breakdowns of AI outbound campaigns, sent occasionally. No fluff, no spam.</p>

        {status === 'success' ? (
          <div className="ps-ok">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="var(--red)" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            Thanks, you&apos;re on the list.
          </div>
        ) : (
          <form onSubmit={onSubmit}>
            <input
              type="email"
              required
              name="email"
              aria-label="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
            />
            <button type="submit" disabled={status === 'submitting'} className="hl-btn">
              {status === 'submitting' ? 'Subscribing…' : 'Subscribe'}
            </button>
          </form>
        )}

        {status === 'error' && <p className="ps-err">Something went wrong. Try again in a moment.</p>}

        <small>We&apos;ll never share your email. Unsubscribe anytime.</small>
      </div>
    </section>
  );
}
