// GET /api/crawler-check?domain=example.com (the box on /blog/does-chatgpt-read-your-website/).
// Costs nothing per use. A small per-visitor limit so it cannot be used to hammer somebody else's site.
import { checkSite, cleanHost } from '../lib/crawler-check.mjs';

const hits = new Map();
const recentSites = new Map(); // one site is visited at most once in ten minutes, whoever asks
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  if (req.method !== 'GET') return res.status(405).json({ ok: false, error: 'Use GET.' });
  const ip = String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  if (recent.length >= 8) return res.status(429).json({ ok: false, error: 'That is a lot of checks. Try again in a minute.' });
  hits.set(ip, [...recent, now]);
  try {
    const url = new URL(req.url, 'http://x');
    const host = cleanHost(url.searchParams.get('domain'));
    const kept = host && recentSites.get(host);
    if (kept && now - kept.at < 600_000) return res.status(200).json(kept.out);
    const out = await checkSite(host);
    if (out.ok) {
      if (recentSites.size > 2000) recentSites.clear();
      recentSites.set(host, { at: now, out });
      res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=600');
    }
    return res.status(out.ok ? 200 : 400).json(out);
  } catch {
    return res.status(500).json({ ok: false, error: 'The check failed. Try again.' });
  }
}
