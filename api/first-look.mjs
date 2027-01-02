// GET /api/first-look?site=example.com : the first app in the free apps room of /inbound-engine/. Reads one page and answers in about ten seconds.
// GET without ?site= says whether it is on, so the page knows which app to show. On a host without this file the page shows the homepage check.
// Key: OPENAI_API_KEY. Not set, or FIRST_LOOK=off: { ok:false, reason:'off' }. Never a made-up answer: whatever goes wrong comes back as a reason.
// Limits: 20 checks per address a day, 300 a day in total (FIRST_LOOK_DAILY changes it). They live in memory, so every warm copy of the function
// counts on its own. Fine for a preview. Before bleedai.com sends real traffic here: a shared counter, and a monthly budget on the OpenAI project.
// Stores nothing. Logs the reason and the token counts, never the address or the words of a page.
import { cleanHost } from '../lib/crawler-check.mjs';
import { firstLook } from '../lib/first-look.mjs';

const PER_ADDRESS = 20, KEEP_MS = 30 * 60_000;
const seen = new Map(), kept = new Map(), busy = new Map();
let day = '', used = 0;
export function allow(ip, now = Date.now(), daily = Number(process.env.FIRST_LOOK_DAILY) || 300) {
  const d = new Date(now).toISOString().slice(0, 10); if (d !== day) { day = d; used = 0; seen.clear(); }
  if (used >= daily) return 'day'; if ((seen.get(ip) || 0) >= PER_ADDRESS) return 'yours';
  seen.set(ip, (seen.get(ip) || 0) + 1); used++; return '';
}
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store'); res.setHeader('X-Robots-Tag', 'noindex');
  const no = (reason, code = 200) => res.status(code).json({ ok: false, reason });
  if (req.method !== 'GET') return no('method', 405);
  if (req.headers['sec-fetch-site'] === 'cross-site') return no('origin', 403); // another website may not use it from its pages
  const key = process.env.OPENAI_API_KEY, site = new URL(req.url, 'http://x').searchParams.get('site');
  if (!key || process.env.FIRST_LOOK === 'off') return no('off');
  if (site == null) return res.status(200).json({ ok: true, ready: true });
  const host = site.length < 300 ? cleanHost(site) : null; if (!host) return no('site');
  const old = kept.get(host); if (old && Date.now() - old.at < KEEP_MS) return res.status(200).json(old.out);
  const stop = busy.has(host) ? '' : allow(String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'none'); if (stop) return no(stop);
  try {
    if (!busy.has(host)) busy.set(host, firstLook(host, key).finally(() => busy.delete(host)));
    const { cost, readMs, detail, ...out } = await busy.get(host);
    if (!out.ok || cost?.calls > 1) console.warn('first-look', out.ok ? 'second try' : out.reason, detail || '', JSON.stringify(cost || {}));
    if (out.ok) { if (kept.size > 500) kept.clear(); kept.set(host, { at: Date.now(), out }); }
    return res.status(200).json(out);
  } catch (e) { console.warn('first-look', String(e && e.name)); return no('ai'); }
}
