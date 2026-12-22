'use client';

import { useState } from 'react';
import data from '@/content/data/who-does-ai-name.json';

const fmt = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { day: 'numeric', month: 'short', timeZone: 'UTC' });

/** The study's main table: filter by name, sort by any run. Every row is in the static HTML. */
export default function StudyTable() {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState(2);
  const [all, setAll] = useState(false);
  const found = data.rows
    .filter((r) => r.name.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => b.n[sort] - a.n[sort] || a.name.localeCompare(b.name));
  const top = Math.max(...data.rows.flatMap((r) => r.n));
  const collapsed = !all && !query.trim();

  return (
    <div className="my-8 not-prose rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-4 sm:p-5">
      <label className="block text-sm font-semibold text-[var(--text-primary)]" htmlFor="study-filter">
        Find a provider
      </label>
      <input
        id="study-filter"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Type a name"
        className="mt-2 w-full rounded-lg border border-[var(--border-strong)] bg-transparent px-3 py-2 text-base text-[var(--text-primary)]"
      />
      <table className="mt-4 w-full border-collapse text-sm">
        <caption className="sr-only">Answers out of 80 that recommended each provider, by run</caption>
        <thead>
          <tr className="border-b border-[var(--border-strong)] text-left text-[var(--text-muted)]">
            <th className="py-2 pr-2 font-semibold">Provider</th>
            {data.dates.map((d, i) => (
              <th key={d} className="py-2 pl-2 text-right font-semibold" aria-sort={sort === i ? 'descending' : 'none'}>
                <button type="button" onClick={() => setSort(i)} className={`min-h-[36px] ${sort === i ? 'text-[#ff5a52] underline underline-offset-4' : ''}`}>
                  {fmt(d)}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {found.map((r, idx) => (
            <tr key={r.name} hidden={collapsed && idx >= 10} className="border-b border-[var(--border-color)]">
              <td className="py-2 pr-2 text-[var(--text-primary)]">
                {r.name}
                <span className="mt-1 block h-1 rounded bg-[#B1130F]" style={{ width: `${(r.n[sort] / top) * 100}%` }} aria-hidden="true" />
              </td>
              {r.n.map((v, i) => (
                <td key={i} className={`py-2 pl-2 text-right tabular-nums ${sort === i ? 'font-semibold text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}`}>{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {!found.length && <p className="mt-3 text-sm text-[var(--text-secondary)]">No provider by that name reached {data.minShown} answers in any run.</p>}
      {!query.trim() && found.length > 10 && (
        <button type="button" onClick={() => setAll(!all)} className="mt-3 text-sm font-semibold text-[#ff5a52]">
          {all ? 'Show the top 10' : `Show all ${found.length}`}
        </button>
      )}
      <p className="mt-3 text-xs text-[var(--text-muted)]">Answers out of 80 that recommended the provider. Shown: every provider that reached {data.minShown} in at least one run. Tap a date to sort.</p>
    </div>
  );
}
