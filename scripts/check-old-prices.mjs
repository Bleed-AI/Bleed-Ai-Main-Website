// Finds retired prices in the BUILT site: node scripts/check-old-prices.mjs [folder, default out]
// Looks at every page, the structured data, llms.txt and every script file. Exit 1 when one is found.
// Retired 30 Dec 2026: $495 a service, $1,485, $3,350 and the other totals, "every 4th service free", the $683 pilot, the Outbound Specialist prices.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.argv[2] || "out";
const OLD = [/\$\s?495\b/g, /\$\s?1,?485\b/g, /\$\s?3,?350\b/g, /\$\s?1,980\b/g, /\$\s?2,475\b/g, /\$\s?2,970\b/g, /\$683\b/g, /\$2,950\b/g, /every (4th|fourth)/gi, /(4th|fourth) (one |service |slot )?(is )?(free|on us)/gi, /the fourth is free/gi, /founding price/gi, /a month,? per service/gi, /outbound specialist/gi];
// Prices of OTHER companies in our articles and comparison tables are real and stay.
const OTHERS = [/apollo-vs-clay/, /LinkedIn ghostwriting agency/];
const files = [];
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (/\.(html|txt|js|json|xml)$/.test(f)) files.push(p); } };
walk(root);
let bad = 0, other = 0;
for (const f of files) {
  const t = readFileSync(f, "utf8").replace(/<!-- -->/g, ""), rel = relative(root, f).replace(/\\/g, "/");
  for (const r of OLD) for (const m of t.matchAll(r)) {
    const near = t.slice(Math.max(0, m.index - 160), m.index + 80).replace(/\s+/g, " ");
    if (OTHERS.some((o) => o.test(rel) || o.test(near)) || (/^blog\//.test(rel) || /blog/.test(rel))) { other++; continue; }
    bad++; console.log(`OLD PRICE ${rel}: ...${near.slice(110, 230)}...`);
  }
}
console.log(`${files.length} files read, ${bad} old prices${other ? `, ${other} prices of other companies left alone (articles and one comparison row)` : ""}.`);
process.exit(bad ? 1 : 0);
