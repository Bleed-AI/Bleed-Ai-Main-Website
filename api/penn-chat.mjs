// POST /api/penn-chat { text, history } -> { ok, answer, act, mood }. The live half of Penn's chat on bleedai.com.
// The written answers (_penn-answers.mjs) work without this file. Whatever goes wrong here, the page falls back to them quietly.
// Key: OPENAI_API_KEY. Not set = { ok:false, reason:'off' }. PENN_CHAT=off switches it off. PENN_CHAT_DAILY = answers a day (default 200).
// Stores nothing and logs no words, only counts. The limits live in memory, so each warm copy of the function counts on its own:
// the hard stop for money is a monthly budget on the OpenAI project the key belongs to.
import { SYSTEM, SCHEMA, userMessage, clip, problem, tidy } from './_penn-brain.mjs';

export const MODEL = 'gpt-6-luna'; // the house model for words people read (team rule model_choice). Standard tier: Flex can take a minute.
const PER_MINUTE = 5, PER_DAY = 25, MAX_BODY = 6000;
const seen = new Map();
let day = '', used = 0;

/** Only pages we serve: our domain, this very deployment, and a developer's own machine. */
export function ours(origin, env = process.env) {
  let host; try { host = new URL(origin).host; } catch { return false; }
  if (host === 'bleedai.com' || host === 'www.bleedai.com') return true;
  if ([env.VERCEL_URL, env.VERCEL_BRANCH_URL, env.VERCEL_PROJECT_PRODUCTION_URL].filter(Boolean).includes(host)) return true;
  return !env.VERCEL && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
}
export function allow(ip, now = Date.now(), daily = Number(process.env.PENN_CHAT_DAILY) || 200) {
  const d = new Date(now).toISOString().slice(0, 10);
  if (d !== day) { day = d; used = 0; seen.clear(); }
  if (used >= daily) return 'day';
  if (seen.size > 5000) return 'busy';
  const mine = seen.get(ip) || [];
  if (mine.length >= PER_DAY) return 'visitor_day';
  if (mine.filter((t) => now - t < 60_000).length >= PER_MINUTE) return 'slow';
  seen.set(ip, [...mine, now]); used++;
  return '';
}
async function readBody(req) {
  if (req.body !== undefined) return typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  let s = ''; for await (const c of req) { s += c; if (s.length > MAX_BODY) throw new Error('big'); }
  return JSON.parse(s);
}

export async function ask(text, history, key, signal) {
  const r = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST', signal, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: MODEL, store: false, reasoning_effort: 'low', max_completion_tokens: 2500, response_format: { type: 'json_schema', json_schema: SCHEMA },
      messages: [{ role: 'system', content: SYSTEM }, { role: 'user', content: userMessage(text, history) }],
    }),
  });
  if (!r.ok) throw new Error(`model ${r.status}`);
  const j = await r.json();
  return { out: JSON.parse(j.choices[0].message.content), usage: j.usage };
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store'); res.setHeader('X-Robots-Tag', 'noindex');
  const no = (reason, code = 200) => res.status(code).json({ ok: false, reason });
  if (req.method !== 'POST') return no('method', 405);
  if (!ours(req.headers.origin || '')) return no('origin', 403);
  if (!/^application\/json/i.test(req.headers['content-type'] || '') || Number(req.headers['content-length'] || 0) > MAX_BODY) return no('body', 400);
  let b; try { b = await readBody(req); } catch { return no('body', 400); }
  const text = clip(b && b.text, 400), history = Array.isArray(b && b.history) ? b.history.slice(-6) : [];
  if (text.length < 2) return no('body', 400);
  const key = process.env.OPENAI_API_KEY;
  if (!key || process.env.PENN_CHAT === 'off') return no('off');
  const stop = allow(String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'none');
  if (stop) return no(stop);
  try {
    const { out } = await ask(text, history, key, AbortSignal.timeout(14_000));
    const answer = tidy(out.answer), said = [text, ...history.filter((h) => h && h.who !== 'penn').map((h) => clip(h.text, 320))].join(' ');
    const bad = problem(answer, said);
    if (bad) { console.warn('penn-chat held an answer:', bad.split(' ')[0]); return no('held'); }
    return res.status(200).json({ ok: true, answer, act: out.act, mood: out.mood, kind: out.kind });
  } catch (e) { console.warn('penn-chat', String(e && e.name)); return no('error'); }
}
