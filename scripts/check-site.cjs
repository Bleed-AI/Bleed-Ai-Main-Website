#!/usr/bin/env node
/**
 * check-site.cjs: walks the BUILT site the way a visitor and a search engine do, with vercel.json's redirects applied.
 * Created 2026-12-30 (sprint January 2027). No packages, nothing leaves this computer.
 *
 *   NEXT_DIST=.next-check npx next build
 *   node scripts/check-site.cjs [--dir .next-check]            the checks
 *   node scripts/check-site.cjs --serve 4407 [--dir ...]       the built site on localhost, redirects included
 *
 * FAILS on: a link, picture, sitemap entry, canonical or llms.txt line that leads nowhere · a sitemap entry that forwards or is
 * noindex · a canonical that is not the page itself · a redirect that lands on nothing or on another redirect · a service in
 * SERVICE_HOME (src/lib/slots.ts) that vercel.json sends somewhere else · a parked address that still has a built page ·
 * an old word a visitor must not read any more.
 * LISTS (never fails): links that work only because of a redirect, #anchors that are not on the page, pages nothing links to.
 */
const fs = require("fs"), path = require("path"), http = require("http");
const ROOT = path.join(__dirname, ".."), arg = (n, d) => { const i = process.argv.indexOf(n); return i > -1 ? process.argv[i + 1] : d; };
const DIR = path.resolve(ROOT, arg("--dir", ".next-check"));
if (!fs.existsSync(path.join(DIR, "index.html"))) { console.error(`No built site in ${DIR}. Run: NEXT_DIST=.next-check npx next build`); process.exit(2); }
const RULES = JSON.parse(fs.readFileSync(path.join(ROOT, "vercel.json"), "utf8")).redirects.map((r) => ({ ...r, re: new RegExp(`^${r.source}$`) }));
const forward = (p) => RULES.find((r) => r.re.test(p));
/** The file an address serves, or null. */
const fileFor = (p) => {
  const f = path.join(DIR, decodeURIComponent(p));
  if (!f.startsWith(DIR)) return null;
  for (const x of [f, path.join(f, "index.html"), `${f}.html`]) if (fs.existsSync(x) && fs.statSync(x).isFile()) return x;
  return null;
};

const serve = arg("--serve", "");
if (serve) {
  const TYPE = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jfif": "image/jpeg", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".mp4": "video/mp4", ".webm": "video/webm", ".woff2": "font/woff2" };
  http.createServer((q, s) => {
    const u = new URL(q.url, "http://x"), r = forward(u.pathname);
    if (r) { const [to, hash] = r.destination.split("#"); return s.writeHead(r.permanent ? 308 : 307, { Location: to + u.search + (hash ? `#${hash}` : "") }).end(); }
    const f = fileFor(u.pathname);
    if (!f) return s.writeHead(404, { "Content-Type": "text/html" }).end(fs.existsSync(path.join(DIR, "404.html")) ? fs.readFileSync(path.join(DIR, "404.html")) : "404");
    s.writeHead(200, { "Content-Type": TYPE[path.extname(f).toLowerCase()] || "application/octet-stream" });
    fs.createReadStream(f).pipe(s);
  }).listen(+serve, () => console.log(`http://localhost:${serve}  (${DIR}, redirects from vercel.json)`));
  return;
}

const bad = [], viaRedirect = new Map(), anchors = new Map(), linked = new Set();
const fail = (page, what) => bad.push(`${page}: ${what}`);
const pages = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (["_next", "cache", "server", "static", "types", "trace"].includes(e.name)) continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith(".html")) pages.push(p);
  }
})(DIR);
const addr = (f) => { const r = path.relative(DIR, f).split(path.sep).join("/"); return `/${r.replace(/(^|\/)index\.html$/, "$1")}`; };
const attr = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');
const html = new Map(pages.map((f) => [addr(f), fs.readFileSync(f, "utf8")]));
const ids = (h) => new Set([...h.matchAll(/\s(?:id|name)="([^"]+)"/g)].map((m) => m[1]));
const OLD = [/\bSteady (?:at|plan|plus|,)|\bon Steady\b|\bStrong (?:at \$|plus)|\bBest value\b/, /a call every month/i, /\b(?:2|two) (?:LinkedIn )?posts a week/i, /\$683/, /\$495/, /\$1,485/, /cold email agency/i, /2[- ](?:free )?weeks? free|2[- ]week free trial/i, /join the outbound list/i, /night and day/i, /40% spam rate/i, /45 qualified leads/i, /Over 100 opportunities in December/i, /18 sales opportunities/i, /241 opportunities/i, /Capital Live Scan/i, /John Mumo/i, /JustGreatLawyers/i];
/** Articles compare agencies and quote prices of others; the old tools are hidden and untouched. */
const OLD_EXEMPT = /^\/(?:blog|free-tools|privacy-policy|terms)\//;

/** Where an address ends: { ok, hops, to } */
function follow(p) {
  let hops = 0;
  for (let r; (r = forward(p)); p = r.destination.split(/[?#]/)[0]) if (++hops > 5) return { ok: false, hops, to: p };
  return { ok: !!fileFor(p), hops, to: p };
}

for (const [page, h] of html) {
  if (/^\/404/.test(page)) continue;
  const mine = ids(h);
  const links = [...h.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)].map((m) => attr(m[1]));
  for (const l of links) {
    if (/^(mailto:|tel:|javascript:)/.test(l) || l === "") continue;
    if (l.startsWith("#")) { if (l.length > 1 && !mine.has(l.slice(1))) anchors.set(`${page} ${l}`, 1); continue; }
    let u; try { u = new URL(l, `https://bleedai.com${page}`); } catch { fail(page, `broken address ${l}`); continue; }
    if (!/^(www\.)?bleedai\.com$/.test(u.hostname)) continue;
    const r = follow(u.pathname);
    if (!r.ok) fail(page, `link to ${l} leads nowhere`);
    else {
      if (r.to !== page) linked.add(r.to.endsWith("/") ? r.to : `${r.to}/`);
      if (r.hops) viaRedirect.set(`${u.pathname} -> ${r.to}`, [...(viaRedirect.get(`${u.pathname} -> ${r.to}`) || []), page]);
      if (u.hash && html.has(r.to) && !ids(html.get(r.to)).has(decodeURIComponent(u.hash.slice(1))) && !u.hash.includes("=")) anchors.set(`${page} ${l}`, 1);
    }
  }
  for (const m of h.matchAll(/<(?:img|source|video|iframe)\b[^>]*?\s(?:src|poster)="([^"]*)"/g)) if (m[1].startsWith("/") && !fileFor(attr(m[1]).split("?")[0])) fail(page, `picture ${m[1]} is missing`);
  const canon = (h.match(/<link rel="canonical" href="([^"]+)"/) || [])[1], noindex = /<meta name="robots" content="[^"]*noindex/.test(h);
  if (!canon && !noindex && page !== "/book/") fail(page, "no canonical");
  if (canon && !noindex && new URL(canon).pathname !== page) fail(page, `canonical is ${canon}`);
  if (!/<title>[^<]{5,}<\/title>/.test(h) && page !== "/book/") fail(page, "no title");
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch { fail(page, "structured data is not valid JSON"); } }
  if (forward(page) && page !== "/book/") fail(page, "is built although vercel.json forwards it");
  if (!OLD_EXEMPT.test(page)) {
    const text = h.replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ") + [...h.matchAll(/(?:content|alt|title|aria-label)="([^"]*)"/g)].map((m) => m[1]).join(" ");
    for (const re of OLD) { const m = text.match(new RegExp(`.{0,40}(?:${re.source}).{0,30}`, re.flags)); if (m) fail(page, `old words: "${m[0].trim()}"`); }
  }
}
for (const [name, re] of [["sitemap.xml", /<loc>([^<]+)<\/loc>/g], ["llms.txt", /\]\((https:\/\/bleedai\.com[^)]*)\)/g]]) {
  const t = fs.readFileSync(path.join(DIR, name), "utf8");
  const seen = new Set();
  for (const m of t.matchAll(re)) {
    const p = new URL(m[1]).pathname;
    if (seen.has(p) && name === "sitemap.xml") fail(name, `${p} twice`);
    seen.add(p);
    const r = follow(p);
    if (!r.ok) fail(name, `${p} leads nowhere`); else if (r.hops) fail(name, `${p} forwards to ${r.to}`);
    else if (html.has(p) && /<meta name="robots" content="[^"]*noindex/.test(html.get(p))) fail(name, `${p} is hidden from search`);
  }
  if (name === "sitemap.xml") for (const [p, h] of html) if (!seen.has(p) && !/noindex/.test((h.match(/<meta name="robots" content="[^"]*"/) || [""])[0]) && !/^\/(404|book\/)/.test(p)) fail(name, `${p} is open to search but not listed`);
  for (const re2 of OLD) if (name === "llms.txt" && re2.test(t)) fail(name, `old words ${re2}`);
}
for (const r of RULES) { const [to, hash] = r.destination.split("#"); if (hash && html.has(to) && !ids(html.get(to)).has(hash)) anchors.set(`vercel.json ${r.destination}`, 1); if (forward(to)) fail("vercel.json", `${r.source} lands on another redirect (${r.destination})`); if (!fileFor(to)) fail("vercel.json", `${r.source} lands on nothing (${r.destination})`); }
const home = fs.readFileSync(path.join(ROOT, "src/lib/slots.ts"), "utf8").match(/SERVICE_HOME[^=]*= \{([\s\S]*?)\n\};/)[1];
let services = 0;
for (const m of home.matchAll(/"?([a-z-]+)"?: "(\/[a-z-]+\/(?:#[a-z-]+)?)"/g)) { services++; for (const p of [`/services/${m[1]}/`, `/services/${m[1]}`, `/slots/${m[1]}/`]) { const r = forward(p); if (!r || r.destination !== m[2] || r.permanent) fail("vercel.json", `${p} should forward to ${m[2]} for now, it goes to ${r ? r.destination : "nothing"}`); } }

console.log(`${html.size} pages, ${RULES.length} redirect rules, ${services} parked services checked.`);
if (viaRedirect.size) { console.log("\nLinks that work only because of a redirect (change them on the page):"); for (const [k, v] of viaRedirect) console.log(`  ${k}   on ${[...new Set(v)].join(", ")}`); }
if (anchors.size) { console.log("\nLinks to a place on a page that is not there:"); for (const k of anchors.keys()) console.log(`  ${k}`); }
const alone = [...html.keys()].filter((p) => !linked.has(p) && !/^\/(404|book\/|$)/.test(p) && p !== "/");
if (alone.length) console.log(`\nPages no other page links to: ${alone.join(", ")}`);
console.log(bad.length ? `\n${bad.length} FAILED\n  ${[...new Set(bad)].join("\n  ")}` : "\nAll good: nothing leads nowhere.");
process.exit(bad.length ? 1 : 0);
