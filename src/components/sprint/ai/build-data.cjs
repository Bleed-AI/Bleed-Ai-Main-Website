#!/usr/bin/env node
// Makes askAgain.json: every one of the 48 real answers behind /who-ai-names/managed-it-providers/, one row each.
// Same counting rules as campaign-master scripts/content/build-board.cjs, and it refuses to write if its totals
// differ from the published board. Local files only, $0.
//   node src/components/sprint/ai/build-data.cjs <path to bleedai-campaign-master>
const fs = require("fs"), path = require("path");
const ROOT = process.argv[2];
if (!ROOT) { console.error("usage: build-data.cjs <campaign-master>"); process.exit(2); }
const site = path.resolve(__dirname, "../../../..");
const pub = JSON.parse(fs.readFileSync(path.join(site, "src/content/boards/managed-it-providers.json"), "utf8"));
const board = JSON.parse(fs.readFileSync(path.join(ROOT, "clients/bleedai/content/boards/managed-it/board.json"), "utf8"));
const aliases = JSON.parse(fs.readFileSync(path.join(ROOT, board.aliases), "utf8"));
for (const [c, l] of Object.entries(board.extraAliases || {})) aliases[c] = [...(aliases[c] || []), ...l];
const look = {};
for (const [c, l] of Object.entries(aliases)) for (const n of [c, ...l]) look[n.toLowerCase().trim()] = c;
const canon = (n) => look[n.toLowerCase().trim()] || n.trim();
const skip = new Set(board.notProviders.map((n) => n.toLowerCase()));
const url = (u) => (typeof u === "string" ? u : u.url);
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return null; } };
const DIR = /(^|\.)(clutch\.co|designrush\.com|g2\.com|themanifest\.com|expertise\.com|goodfirms\.co|cloudtango\.net|upcity\.com)$/;
const isList = (u) => { try { const p = new URL(u); return DIR.test(p.hostname) || (/(^|[/_-])(best|top)([/_-]|\d)/i.test(p.pathname) && new RegExp(board.listPathMatch, "i").test(p.pathname)); } catch { return false; } };

const raw = [];
board.runs.forEach((dir, run) => {
  const good = new Map();
  for (const line of fs.readFileSync(path.join(ROOT, dir, "answers.jsonl"), "utf8").trim().split("\n")) {
    const x = JSON.parse(line);
    if (!x.error && x.text) good.set(`${x.qi}|${x.engine}|${x.reading || 0}`, x);
  }
  for (const x of good.values()) raw.push({ q: x.qi, e: x.engine, day: x.at.slice(0, 10), round: run * 10 + (x.reading || 0),
    names: [...new Set(x.companies.map((c) => canon(c.name)))].filter((n) => !skip.has(n.toLowerCase())), urls: (x.cites || []).map(url) });
});
const E = ["chatgpt", "claude", "perplexity", "google"];
raw.sort((a, b) => a.q - b.q || a.round - b.round || E.indexOf(a.e) - E.indexOf(b.e));

const tally = (rows, f) => { const m = new Map(); for (const r of rows) for (const n of new Set(f(r))) m.set(n, (m.get(n) || 0) + 1); return [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])); };
const hosts = (r) => r.urls.map(host).filter(Boolean);
const questions = pub.questions.map((text, q) => {
  const rows = raw.filter((r) => r.q === q);
  const names = tally(rows, (r) => r.names);
  const listHosts = tally(rows, (r) => r.urls.filter(isList).map(host)).slice(0, 6);
  return { text, names: names.map(([n, c]) => ({ n, c })).sort((a, b) => a.n.toLowerCase().localeCompare(b.n.toLowerCase())),
    lists: new Set(rows.map((r) => [...r.names].sort().join("|"))).size, once: names.filter((x) => x[1] === 1).length,
    withSources: rows.filter((r) => r.urls.length).length, sites: listHosts.map(([d, c]) => ({ d, c })) };
});
const asks = raw.map((r) => ({ q: r.q, e: r.e, day: r.day, names: r.names.map((n) => questions[r.q].names.findIndex((x) => x.n === n)).sort((a, b) => a - b),
  sites: questions[r.q].sites.flatMap((s, i) => (r.urls.some((u) => isList(u) && host(u) === s.d) ? [i] : [])), src: new Set(hosts(r)).size, list: r.urls.some(isList) ? 1 : 0 }));
const clean = (u) => u.split(/[?#]/)[0].replace(/\/$/, "");
const pages = tally(raw, (r) => r.urls.filter(isList).map(clean)).slice(0, 5).map(([u, c]) => ({ u: u.replace(/^https?:\/\/(www\.)?/, ""), c }));

const total = tally(raw, (r) => r.names), withSrc = raw.filter((r) => r.urls.length);
const check = { answers: [raw.length, pub.answers], names: [total.length, pub.namesTotal], withSrc: [withSrc.length, pub.sources.answersWithSources], lists: [withSrc.filter((r) => r.urls.some(isList)).length, pub.sources.readAList] };
for (const p of pub.providers) check[p.name] = [(total.find((t) => t[0] === p.name) || [])[1], p.total];
const bad = Object.entries(check).filter(([, [a, b]]) => a !== b);
if (bad.length) { console.error("does not match the published board", bad); process.exit(1); }
const out = { asks, questions, pages, once: total.filter((t) => t[1] === 1).length, namesTotal: total.length, answersWithSources: withSrc.length, readAList: check.lists[0],
  noChatgpt: [withSrc.filter((r) => r.e !== "chatgpt").length, withSrc.filter((r) => r.e !== "chatgpt" && r.urls.some(isList)).length] };
fs.writeFileSync(path.join(__dirname, "askAgain.json"), JSON.stringify(out));
console.log("ok, matches the published board", check, pages, questions.map((q) => [q.names.length, q.once, q.lists, q.withSources, q.sites]));
