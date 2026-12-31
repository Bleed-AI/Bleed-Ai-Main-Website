#!/usr/bin/env node
// Pictures of the free build showcase, every stop at 1440 and 390: node scripts/showcase-shots.cjs <base url> <out dir> [sample=out] [widths=1440,390] [stops=start,0,1,2w,2,3,4,5]
const path = require("path"), fs = require("fs"), R = "C:/Users/taha0/Claude_Projects/bleedai-campaign-master/node_modules/", pp = require(R + "puppeteer");
const [base, out, sample = "out", ws = "1440,390", want = "start,0w,0,1,2w,2,3,4,5"] = process.argv.slice(2), wait = (ms) => new Promise((r) => setTimeout(r, ms));
fs.mkdirSync(out, { recursive: true });
(async () => {
  const b = await pp.launch({ headless: "new", args: ["--no-sandbox"], protocolTimeout: 60000 }); let bad = 0;
  try { for (const w of ws.split(",").map(Number)) {
    const p = await (await b.createBrowserContext()).newPage(), errs = [];
    p.on("pageerror", (e) => errs.push(e.message.slice(0, 200))); p.on("console", (m) => m.type() === "error" && !/404|favicon|net::/.test(m.text()) && errs.push(m.text().slice(0, 200)));
    await p.setViewport({ width: w, height: w > 500 ? 900 : 844, isMobile: w < 500, hasTouch: w < 500, deviceScaleFactor: 1 });
    await p.goto(`${base}/free-build/?sample=${sample}`, { waitUntil: "load", timeout: 60000 }); await p.waitForSelector(".sc[data-ready]", { timeout: 30000 }); await wait(900);
    const over = () => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    const shot = async (n, full) => { const o = await over(); if (o > 0) { bad++; console.log("SIDEWAYS", n, w, o); } await p.screenshot({ path: path.join(out, `${sample}-${n}-${w}.jpg`), type: "jpeg", quality: 76, fullPage: !!full && process.env.FULL === "1" }); };
    const list = want.split(","), has = (k) => list.includes(k);
    if (has("start")) await shot("start", true);
    await p.type('input[name="website"]', "yourcompany.com"); await p.keyboard.press("Enter");
    if (has("0w")) { await wait(900); await shot("0w"); }
    const open = (i) => p.waitForFunction((i) => { const x = document.querySelectorAll(".sc-row button")[i]; return x && !x.disabled; }, { timeout: 40000 }, i);
    await open(0); await p.waitForSelector("[data-next]:not([disabled])"); await wait(1500); if (has("0")) await shot("0", true);
    const next = () => p.evaluate(() => document.querySelector("[data-next]").click());
    await next(); await p.waitForSelector(".is-at .sc-ask.is-in", { timeout: 40000 }); await wait(2600); if (has("1")) await shot("1", true);
    await next(); await wait(3200); if (has("2w") && await p.$(".is-at .sc-wait")) await shot("2w", true);
    await p.waitForSelector(".is-at .sc-names, .is-at .sc-none", { timeout: 60000 }); if (has("2")) { await wait(4600); await shot("2", true); }
    await next(); await wait(1700); if (has("3")) { await p.waitForSelector(".is-at .sc-picks .is-on", { timeout: 40000 }); await wait(500); await shot("3", true); }
    await next(); await wait(1500); if (has("4")) { await p.waitForSelector(".is-at :is(.sc-page,.sc-two,.sc-li)", { timeout: 40000 }); await wait(1300); await shot("4", true); }
    await next(); await wait(1500); if (has("5")) await shot("5", true);
    if (errs.length) { bad++; console.log("ERRORS", w, [...new Set(errs)].join(" | ")); }
  } } finally { await b.close(); }
  console.log(bad ? `${bad} problems` : "no page errors, no sideways scroll"); process.exit(bad ? 1 : 0);
})().catch((e) => { console.log("FAILED", e.message); process.exit(2); });
