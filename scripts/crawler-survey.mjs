// The survey behind /blog/does-chatgpt-read-your-website/: which AI crawlers do the sites the assistants cite shut out?
// Domains = the most cited domains in our December runs (answers.jsonl from campaign-master). Writes one JSON file.
// Usage: node scripts/crawler-survey.mjs <answers.jsonl> [--top 200]
// No em or en dashes in this file.
import fs from 'node:fs';
import { checkSite, BOTS } from '../lib/crawler-check.mjs';

const file = process.argv[2];
const TOP = process.argv.includes('--top') ? Number(process.argv[process.argv.indexOf('--top') + 1]) : 200;
const answers = new Map();
for (const line of fs.readFileSync(file, 'utf8').trim().split('\n')) {
  const x = JSON.parse(line);
  if (!x.error && x.text) answers.set(`${x.qi}|${x.engine}|${x.reading || 0}`, x);
}
const count = new Map();
for (const x of answers.values()) {
  const seen = new Set();
  for (const c of x.cites || []) {
    try { seen.add(new URL(typeof c === 'string' ? c : c.url).hostname.replace(/^www\./, '')); } catch { /* not a URL */ }
  }
  for (const d of seen) count.set(d, (count.get(d) || 0) + 1);
}
const domains = [...count.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, TOP);
const rows = [];
let next = 0;
await Promise.all(Array.from({ length: 8 }, async () => {
  while (next < domains.length) {
    const [domain, cited] = domains[next++];
    let r;
    try { r = await checkSite(domain); } catch (e) { r = { ok: false, error: e.message }; }
    rows.push({ domain, cited, ...r });
    if (rows.length % 25 === 0) console.log(`${rows.length}/${domains.length}`);
  }
}));
rows.sort((a, b) => b.cited - a.cited || a.domain.localeCompare(b.domain));
// A site counts for robots.txt when we could read it (or it has none). It counts for the test fetch when a normal
// browser got the page (200), so a 403 for a bot means the bot name, not the site being down or refusing everyone.
const robotsBase = rows.filter((r) => r.ok && r.robotsState !== 'unreadable');
const fetchBase = rows.filter((r) => r.ok && r.browserStatus === 200);
const perBot = BOTS.map((b) => ({
  bot: b.id, company: b.company, job: b.job,
  robotsBlocked: robotsBase.filter((r) => r.bots.find((x) => x.bot === b.id).robots === false).length,
  fetchRefused: fetchBase.filter((r) => [401, 403, 429].includes(r.bots.find((x) => x.bot === b.id).status)).length,
}));
const summary = {
  run_at: new Date().toISOString(), source_answers: answers.size, domains_asked: domains.length,
  unreachable: rows.filter((r) => !r.ok).length, robots_read: robotsBase.length, browser_ok: fetchBase.length,
  search_bot_blocked_by_robots: robotsBase.filter((r) => r.bots.some((x) => x.job === 'search' && /OAI|Claude|Perplexity/.test(x.bot) && x.robots === false)).length,
  any_ai_bot_blocked_by_robots: robotsBase.filter((r) => r.bots.some((x) => !/Googlebot|Bingbot/.test(x.bot) && x.robots === false)).length,
  google_extended_blocked: robotsBase.filter((r) => r.googleExtended === false).length,
  perBot,
};
fs.writeFileSync('src/content/data/crawler-survey-2026-12.json', JSON.stringify({ summary, rows: rows.map((r) => ({ domain: r.domain, cited: r.cited, ok: !!r.ok, browser: r.browserStatus || null, robotsState: r.robotsState || null, blocked: (r.bots || []).filter((x) => x.robots === false).map((x) => x.bot), refused: r.browserStatus === 200 ? r.bots.filter((x) => [401, 403, 429].includes(x.status)).map((x) => x.bot) : [] })) }, null, 1) + '\n');
console.log(JSON.stringify(summary, null, 1));
