'use client';

import { FormEvent, useState } from 'react';

type Bot = { bot: string; company: string; job: string; robots: boolean | null; named: boolean; rule: string | null; status: number | null };
type Result = { ok: boolean; error?: string; host?: string; browserStatus?: number; robotsState?: string; bots?: Bot[] };

function verdict(b: Bot, browser?: number) {
  if (b.robots === false) return { tone: 'bad', text: `Shut out by robots.txt (${b.rule})` };
  if (browser === 200 && b.status && [401, 403, 429].includes(b.status)) return { tone: 'warn', text: `Allowed by robots.txt, but our test visit got ${b.status}` };
  if (b.robots === null) return { tone: 'warn', text: 'robots.txt could not be read' };
  if (b.status !== 200) return { tone: 'warn', text: `Allowed by robots.txt, test visit got ${b.status || 'no answer'}` };
  return { tone: 'good', text: 'Allowed, and the home page loads' };
}
const DOT: Record<string, string> = { good: '#3ecf8e', warn: '#f5b83d', bad: '#ff5a52' };

export default function CrawlerChecker() {
  const [domain, setDomain] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  async function run(e: FormEvent) {
    e.preventDefault();
    if (!domain.trim() || busy) return;
    setBusy(true);
    setResult(null);
    try {
      const res = await fetch(`/api/crawler-check?domain=${encodeURIComponent(domain.trim())}`);
      setResult(await res.json());
    } catch {
      setResult({ ok: false, error: 'The check did not go through. Check your connection and try again.' });
    }
    setBusy(false);
  }

  const bots = result?.bots ?? [];
  const problems = bots.filter((b) => verdict(b, result?.browserStatus).tone !== 'good').length;

  return (
    <div id="checker" className="my-8 not-prose scroll-mt-24 rounded-2xl border border-[#B1130F]/40 bg-[var(--surface-elevated)] p-4 sm:p-6">
      <p className="m-0 font-display text-xl font-semibold text-[var(--text-primary)]">Check your site</p>
      <p className="mt-1 text-sm text-[var(--text-secondary)]">Free, no email. We read your robots.txt and visit your home page once as each bot.</p>
      <form onSubmit={run} className="mt-4 flex flex-col gap-2 sm:flex-row">
        <input
          aria-label="Your website address"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="yourcompany.com"
          autoCapitalize="none"
          autoCorrect="off"
          inputMode="url"
          className="min-w-0 flex-1 rounded-lg border border-[var(--border-strong)] bg-transparent px-3 py-3 text-base text-[var(--text-primary)]"
        />
        <button type="submit" disabled={busy} className="rounded-lg bg-[#B1130F] px-6 py-3 text-sm font-semibold text-white disabled:opacity-60">
          {busy ? 'Checking' : 'Check'}
        </button>
      </form>
      <div aria-live="polite">
        {result && !result.ok && <p className="mt-4 text-sm text-[#ff5a52]">{result.error}</p>}
        {result?.ok && (
          <div className="mt-5">
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              {problems === 0 ? `${result.host}: all ${bots.length} bots can get into your home page.` : `${result.host}: ${problems} of ${bots.length} need a look.`}
            </p>
            {result.browserStatus !== 200 && (
              <p className="mt-1 text-sm text-[var(--text-secondary)]">A normal browser visit from our server also got {result.browserStatus}, so read the test visits with care. The robots.txt answers still hold.</p>
            )}
            <ul className="mt-3 list-none space-y-2 p-0">
              {bots.map((b) => {
                const v = verdict(b, result.browserStatus);
                return (
                  <li key={b.bot} className="flex gap-3 border-b border-[var(--border-color)] pb-2 text-sm">
                    <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: DOT[v.tone] }} aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="font-semibold text-[var(--text-primary)]">{b.bot}</span>
                      <span className="text-[var(--text-muted)]"> {b.company}, {b.job}</span>
                      <span className="block break-words text-[var(--text-secondary)]">{v.text}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 text-xs text-[var(--text-muted)]">
              The test visit uses the bot&apos;s name from our own server. Some firewalls refuse an imitation and still let the real bot in, so treat an amber refusal as a question for whoever runs your site, not as proof.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
