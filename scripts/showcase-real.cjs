#!/usr/bin/env node
// Real companies through the real engine, with the time to every finding and pictures: node scripts/showcase-real.cjs <base> <out dir> <width> site1 site2 ...
const path = require("path"), fs = require("fs"), R = "C:/Users/taha0/Claude_Projects/bleedai-campaign-master/node_modules/", pp = require(R + "puppeteer");
const [base, out, w, ...sites] = process.argv.slice(2), W = Number(w), wait = (ms) => new Promise((r) => setTimeout(r, ms)); fs.mkdirSync(out, { recursive: true });
(async () => {
  const b = await pp.launch({ headless: "new", args: ["--no-sandbox"], protocolTimeout: 60000 });
  await Promise.all(sites.map(async (site) => {
    const p = await (await b.createBrowserContext()).newPage(), T = {}, errs = []; p.on("pageerror", (e) => errs.push(e.message.slice(0, 160)));
    await p.setViewport({ width: W, height: W > 500 ? 900 : 844, isMobile: W < 500, hasTouch: W < 500 }); await p.goto(`${base}/free-build/`, { waitUntil: "load" }); await p.waitForSelector(".sc[data-ready]");
    await p.type('input[name="website"]', site); const t0 = Date.now(); await p.keyboard.press("Enter");
    const at = (k) => { T[k] ??= ((Date.now() - t0) / 1000).toFixed(1); }, shot = (n) => p.screenshot({ path: path.join(out, `${site}-${n}-${W}.jpg`), type: "jpeg", quality: 76 });
    const next = () => p.evaluate(() => document.querySelector("[data-next]")?.click()), until = async (k, sel, ms) => { try { await p.waitForSelector(sel, { timeout: ms }); at(k); return true; } catch { errs.push("never: " + k); return false; } };
    try {
      if (await until("sells", "[data-next]:not([disabled])", 60e3)) {
        await wait(900); await shot("0"); await next(); if (await until("question", ".is-at .sc-ask.is-in", 60e3)) { await wait(2200); await shot("1"); }
        await next(); await wait(1500); if (await p.$(".is-at .sc-wait")) await shot("2w"); if (await until("names", ".is-at .sc-names, .is-at .sc-none", 120e3)) { await wait(4600); await shot("2"); }
        await next(); if (await until("pick", ".is-at .sc-picks em", 60e3)) { await wait(1300); await shot("3"); } await next(); if (await until("draft", ".is-at :is(.sc-page,.sc-two,.sc-li)", 60e3)) { await wait(1300); await shot("4"); } await next(); await wait(1500); await shot("5");
      } else await shot("state");
    } catch (e) { errs.push(e.message.slice(0, 160)); await shot("state").catch(() => {}); }
    console.log(site, JSON.stringify(T), "|", (await p.evaluate(() => document.querySelector(".sc-sum")?.innerText || document.querySelector(".sc h1").innerText)).replace(/\s+/g, " ").slice(0, 500), errs.length ? "| ERR " + errs.join("; ") : "");
  })); await b.close();
})();
