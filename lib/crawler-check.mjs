// The AI crawler checker: reads a site's robots.txt and test-fetches its home page as each bot.
// Used by api/crawler-check.mjs (the box on the article) and scripts/crawler-survey.mjs (the numbers in it).
// Only public addresses are ever fetched (the address is checked at connect time, on every redirect).
// No em or en dashes in this file.
import dns from 'node:dns';
import http from 'node:http';
import https from 'node:https';
import net from 'node:net';

export const BOTS = [
  { id: 'OAI-SearchBot', company: 'OpenAI', job: 'search', ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36; compatible; OAI-SearchBot/1.4; +https://openai.com/searchbot' },
  { id: 'GPTBot', company: 'OpenAI', job: 'training', ua: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.4; +https://openai.com/gptbot' },
  { id: 'ChatGPT-User', company: 'OpenAI', job: 'a person asking', ua: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot' },
  { id: 'Claude-SearchBot', company: 'Anthropic', job: 'search', ua: 'Mozilla/5.0 (compatible; Claude-SearchBot/1.0; +https://www.anthropic.com)' },
  { id: 'ClaudeBot', company: 'Anthropic', job: 'training', ua: 'Mozilla/5.0 (compatible; ClaudeBot/1.0; +claudebot@anthropic.com)' },
  { id: 'Claude-User', company: 'Anthropic', job: 'a person asking', ua: 'Mozilla/5.0 (compatible; Claude-User/1.0; +Claude-User@anthropic.com)' },
  { id: 'PerplexityBot', company: 'Perplexity', job: 'search', ua: 'Mozilla/5.0 (compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)' },
  { id: 'Perplexity-User', company: 'Perplexity', job: 'a person asking', ua: 'Mozilla/5.0 (compatible; Perplexity-User/1.0; +https://perplexity.ai/perplexity-user)' },
  { id: 'Googlebot', company: 'Google', job: 'search', ua: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' },
  { id: 'Bingbot', company: 'Microsoft', job: 'search', ua: 'Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)' },
];
const BROWSER_UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const blocked = new net.BlockList();
for (const [a, p] of [['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 3]]) blocked.addSubnet(a, p, 'ipv4');
const publicV6 = new net.BlockList();
publicV6.addSubnet('2000::', 3, 'ipv6');
export function isPublicAddress(address) {
  if (net.isIPv4(address)) return !blocked.check(address, 'ipv4');
  return net.isIPv6(address) && publicV6.check(address, 'ipv6') && !/^(2002:|2001:0?:|2001:db8:)/i.test(address);
}
export function safeLookup(host, opts, cb) {
  dns.lookup(host, { all: true }, (err, list) => {
    if (err) return cb(err);
    const ok = list.filter((x) => isPublicAddress(x.address));
    if (!ok.length || ok.length !== list.length) return cb(new Error('not a public address'));
    if (opts && opts.all) return cb(null, ok);
    const v4 = ok.find((x) => x.family === 4) || ok[0];
    cb(null, v4.address, v4.family);
  });
}

export function cleanHost(input) {
  let s = String(input || '').trim().toLowerCase();
  if (!s) return null;
  if (!/^https?:\/\//.test(s)) s = 'https://' + s;
  let u;
  try { u = new URL(s); } catch { return null; }
  const h = u.hostname.replace(/\.$/, '');
  if (u.username || u.password || u.port || net.isIP(h) || !/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(h) || h.length > 253) return null;
  if (/\.(local|internal|localhost|home|lan)$/.test(h)) return null;
  return h;
}

function once(url, ua, maxBytes, timeoutMs) {
  return new Promise((resolve) => {
    const u = new URL(url);
    const lib = u.protocol === 'https:' ? https : http;
    let done = false;
    const finish = (v) => { if (!done) { done = true; clearTimeout(timer); req.destroy(); resolve(v); } };
    const req = lib.request(u, { method: 'GET', lookup: safeLookup, headers: { 'user-agent': ua, accept: 'text/html,text/plain,*/*' } }, (res) => {
      const status = res.statusCode || 0;
      const location = res.headers.location;
      const type = String(res.headers['content-type'] || '');
      let body = '';
      res.on('data', (d) => { body += d.toString('utf8'); if (body.length >= maxBytes) finish({ status, location, type, body: body.slice(0, maxBytes) }); });
      res.on('end', () => finish({ status, location, type, body }));
      res.on('error', () => finish({ status, location, type, body }));
    });
    const timer = setTimeout(() => finish({ status: 0, error: 'timeout' }), timeoutMs);
    req.on('error', (e) => finish({ status: 0, error: e.message }));
    req.end();
  });
}

async function get(url, ua, { maxBytes = 2000, timeoutMs = 6000 } = {}) {
  let next = url;
  for (let i = 0; i < 5; i++) {
    const r = await once(next, ua, maxBytes, timeoutMs);
    if (r.status >= 300 && r.status < 400 && r.location) {
      let to;
      try { to = new URL(r.location, next); } catch { return r; }
      if (!/^https?:$/.test(to.protocol) || to.port || !cleanHost(to.hostname)) return { status: 0, error: 'redirect refused' };
      next = to.href;
      continue;
    }
    return { ...r, finalUrl: next };
  }
  return { status: 0, error: 'too many redirects' };
}

// robots.txt per RFC 9309: the group naming the bot, else the * group; longest matching rule wins, Allow wins a tie.
export function parseRobots(text) {
  const groups = [];
  let current = null, lastWasAgent = false;
  for (const raw of String(text).split(/\r\n|\r|\n/)) {
    const line = raw.replace(/#.*$/, '').trim();
    const m = line.match(/^([A-Za-z-]+)\s*:\s*(.*)$/);
    if (!m) continue;
    const key = m[1].toLowerCase(), value = m[2].trim();
    if (key === 'user-agent') {
      if (!lastWasAgent) { current = { agents: [], rules: [] }; groups.push(current); }
      current.agents.push(value.toLowerCase());
      lastWasAgent = true;
    } else if (key === 'allow' || key === 'disallow') {
      if (current && value) current.rules.push({ allow: key === 'allow', path: value });
      lastWasAgent = false;
    }
  }
  return groups;
}
export function robotsVerdict(groups, bot, path = '/') {
  const token = bot.toLowerCase();
  let mine = groups.filter((g) => g.agents.some((a) => a.split('/')[0].trim() === token));
  const named = mine.length > 0;
  if (!named) mine = groups.filter((g) => g.agents.includes('*'));
  let best = null;
  for (const rule of mine.flatMap((g) => g.rules)) {
    const re = new RegExp('^' + rule.path.replace(/[.+?^{}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\\?\$$/, '$'));
    if (!re.test(path)) continue;
    if (!best || rule.path.length > best.path.length || (rule.path.length === best.path.length && rule.allow)) best = rule;
  }
  return { allowed: !best || best.allow, named, rule: best ? `${best.allow ? 'Allow' : 'Disallow'}: ${best.path}` : null };
}

/** Check one domain. fetchAs=false reads robots.txt only (the survey uses both). */
export async function checkSite(input, { fetchAs = true } = {}) {
  const host = cleanHost(input);
  if (!host) return { ok: false, error: 'Enter a public website address, like example.com.' };
  const home = await get(`https://${host}/`, BROWSER_UA);
  if (!home.status) return { ok: false, host, error: 'We could not reach that site from our server.' };
  const origin = new URL(home.finalUrl).origin;
  const robots = await get(`${origin}/robots.txt`, BROWSER_UA, { maxBytes: 500_000 });
  let robotsState = 'read', groups = [];
  if (robots.status >= 200 && robots.status < 300 && !/^\s*</.test(robots.body || '')) groups = parseRobots(robots.body);
  else if ((robots.status >= 400 && robots.status < 500 && ![401, 403, 429].includes(robots.status)) || (robots.status >= 200 && robots.status < 300)) robotsState = 'none';
  else robotsState = 'unreadable';
  // Three visits at a time: ten at once made slow sites drop some of them. A visit with no answer gets one more try.
  const bots = new Array(BOTS.length);
  let next = 0;
  await Promise.all(Array.from({ length: 3 }, async () => {
    while (next < BOTS.length) {
      const i = next++;
      const b = BOTS[i];
      const v = robotsState === 'unreadable' ? { allowed: null, named: false, rule: null } : robotsVerdict(groups, b.id);
      let f = fetchAs ? await get(`${origin}/`, b.ua) : null;
      if (f && !f.status) f = await get(`${origin}/`, b.ua);
      bots[i] = { bot: b.id, company: b.company, job: b.job, robots: v.allowed, named: v.named, rule: v.rule, status: f ? f.status : null };
    }
  }));
  const ext = robotsState === 'unreadable' ? null : robotsVerdict(groups, 'Google-Extended');
  return { ok: true, host, checkedUrl: `${origin}/`, at: new Date().toISOString(), browserStatus: home.status, robotsState, googleExtended: ext ? ext.allowed : null, bots };
}
