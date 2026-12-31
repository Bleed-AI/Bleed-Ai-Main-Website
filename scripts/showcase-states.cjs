#!/usr/bin/env node
// The states of the free build showcase, each driven and checked: node scripts/showcase-states.cjs <base url> <out dir> [only,these] [width]
// Every write is blocked and counted. Prints one line per state, exit 1 when one fails.
const path = require("path"), fs = require("fs"), R = "C:/Users/taha0/Claude_Projects/bleedai-campaign-master/node_modules/", pp = require(R + "puppeteer");
const [base, out, only = "", W = "1440"] = process.argv.slice(2), w = Number(W), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
fs.mkdirSync(out, { recursive: true });
const text = (p) => p.evaluate(() => document.querySelector(".sc").innerText), has = async (p, t, ms = 9000) => { await p.waitForFunction((t) => document.querySelector(".sc")?.innerText.includes(t), { timeout: ms }, t).catch(() => { throw new Error(`"${t}" not on screen`); }); };
const start = async (p, site = "acme.com") => { await p.click('input[name="website"]'); await p.type('input[name="website"]', site); await p.keyboard.press("Enter"); };
const press = (p, t) => p.evaluate((t) => { const b = [...document.querySelectorAll(".sc button, .sc summary, .sc label")].find((x) => x.innerText.trim() === t && !x.closest("[inert]")); if (!b) throw new Error("no button " + t); b.click(); }, t);
const next = async (p) => { await p.waitForSelector("[data-next]:not([disabled])", { timeout: 20000 }); await p.evaluate(() => document.querySelector("[data-next]").click()); await sleep(1000); };
const stop = (p) => p.evaluate(() => document.querySelector(".sc").dataset.stop);
const T = {
  empty: ["fast", async (p) => { await p.focus('input[name="website"]'); await p.keyboard.press("Enter"); await has(p, "Type your website first."); }],
  gmail: ["fast", async (p) => { await start(p, "someone@gmail.com"); await has(p, "That's an email address"); }],
  workmail: ["fast", async (p) => { await start(p, "sam@acme.com"); await has(p, "Your own words"); }],
  link: ["fast", async (p) => { await start(p, "https://www.acme.com/about?x=1#team"); await has(p, "Your own words"); }],
  unreadable: ["unreadable", async (p) => { await start(p); await has(p, "We couldn't open"); await p.type('.sc-send input[name="name"]', "Sam"); await p.type('.sc-send input[name="email"]', "sam@acme.com"); await press(p, "Finish mine, free"); await has(p, "Preview site: nothing was sent"); }],
  cached: ["cached", async (p) => { await start(p); await next(p); await next(p); await has(p, "come up today", 6000); }],
  not_served: ["not_served", async (p) => { await start(p); await has(p, "We'd like a person to look at this one."); if (/israel|insur|serve|not a fit/i.test(await text(p))) throw new Error("says why"); }],
  limit: ["limit", async (p) => { await start(p); await has(p, "Today's live looks are used up."); await press(p, "An article"); }],
  none: ["fast", async (p) => { await press(p, "No website yet?"); await has(p, "No website yet? That's fine."); await press(p, "Finish mine, free"); await has(p, "One line is enough."); }],
  half: ["half", async (p) => { await start(p); await next(p); await next(p); await has(p, "didn’t answer in time", 40000); await next(p); await has(p, "make this first", 20000); }],
  fix: ["fast", async (p) => { await start(p); await has(p, "Not right? Fix it"); await press(p, "Not right? Fix it"); await p.type(".sc-fix-two input", "night crews to warehouses"); await press(p, "Use this"); await has(p, "You sell night crews to warehouses."); }],
  own: ["fast", async (p) => { await start(p); await next(p); await has(p, "They’d ask it another way"); await press(p, "They’d ask it another way"); await p.type(".sc-ask-edit textarea", " And how fast?"); await press(p, "Use this"); await has(p, "Your words."); }],
  swap: ["fast-in", async (p) => { await start(p); for (let i = 0; i < 3; i++) await next(p); await has(p, "Our pick"); await p.click('input[value="outbound"]'); await has(p, "Then we make this first: 25 buyers for you."); await next(p); await has(p, "Five kinds of buyer"); await next(p); await has(p, "25 buyers"); }],
  send: ["fast", async (p) => { await start(p); for (let i = 0; i < 5; i++) await next(p); await press(p, "Finish mine, free"); await has(p, "An email we can reply to."); await p.type('.is-at input[name="name"]', "Sam"); await p.type('.is-at input[name="email"]', "sam@acme.com"); await p.evaluate(() => { const b = document.querySelector('.is-at button[type="submit"]'); b.click(); b.click(); }); await has(p, "Got it. The team is on it."); }],
  offsend: ["fast", async (p) => { await start(p); for (let i = 0; i < 5; i++) await next(p); await p.type('.is-at input[name="name"]', "Sam"); await p.type('.is-at input[name="email"]', "sam@acme.com"); await p.setOfflineMode(true); await press(p, "Finish mine, free"); await has(p, "That didn’t reach us."); await p.setOfflineMode(false); if (await p.$eval('.is-at input[name="name"]', (e) => e.value) !== "Sam") throw new Error("typed text lost"); await press(p, "Finish mine, free"); await has(p, "Got it."); }],
  offline: ["out", async (p) => { await start(p); await sleep(1500); await p.setOfflineMode(true); await has(p, "Your connection dropped.", 15000); await p.setOfflineMode(false); await has(p, "You sell", 25000); }],
  reload: ["fast", async (p) => { await start(p); await next(p); await next(p); await sleep(400); await p.reload({ waitUntil: "load" }); await has(p, "Here's who they named", 15000); if (await stop(p) !== "2") throw new Error("not at the names"); }],
  later: ["fast", async (p) => { await start(p); await next(p); await next(p); await sleep(400); await p.evaluate(() => sessionStorage.clear()); await p.reload({ waitUntil: "load" }); await has(p, "is still on the table."); await press(p, "Carry on"); await has(p, "Here's who they named", 15000); }],
  back: ["fast", async (p) => { await start(p); await next(p); await next(p); await p.goBack(); await sleep(900); if (await stop(p) !== "1") throw new Error("back went to " + await stop(p)); await p.goForward(); await sleep(900); if (await stop(p) !== "2") throw new Error("forward went to " + await stop(p)); }],
  follow: ["fast", async (p) => { await start(p); await p.waitForFunction(() => document.querySelector(".sc").dataset.stop === "2", { timeout: 40000 }); await sleep(9000); if (await stop(p) !== "2") throw new Error("it went past the names by itself"); }],
  stay: ["fast", async (p) => { await start(p); await p.waitForFunction(() => [...document.querySelectorAll(".sc button")].some((b) => b.innerText === "Stay here"), { timeout: 20000 }); await press(p, "Stay here"); await sleep(9000); if (await stop(p) !== "0") throw new Error("it moved on"); }],
  exit: ["fast", async (p) => { await start(p); await p.evaluate(() => document.dispatchEvent(new MouseEvent("mouseout", { bubbles: true, clientY: -1 }))); await sleep(300); if (await p.$("dialog.sc-exit[open]")) throw new Error("shown too early"); await next(p); await next(p); await has(p, "Here's who they named"); await sleep(500); const out = () => p.evaluate(() => document.dispatchEvent(new MouseEvent("mouseout", { bubbles: true, clientY: -1 }))); await out(); await p.waitForSelector("dialog.sc-exit[open]", { timeout: 4000 }); await p.type("#sc-exit-e", "sam@acme.com"); await p.keyboard.press("Enter"); await has(p, "on its way"); await p.keyboard.press("Escape"); await sleep(300); await out(); await sleep(300); if (await p.$("dialog.sc-exit[open]")) throw new Error("shown twice"); }],
  focus: ["fast", async (p) => { await start(p); await next(p); await next(p); await sleep(600); for (let i = 0; i < 40; i++) { await p.keyboard.press("Tab"); if (await p.evaluate(() => !!document.activeElement?.closest(".sc-spot:not(.is-at)"))) throw new Error("focus went to a sheet out of view"); } }],
};
(async () => {
  const b = await pp.launch({ headless: "new", args: ["--no-sandbox"], protocolTimeout: 60000 }), list = Object.keys(T).filter((k) => !only || only.split(",").includes(k)); let bad = 0, writes = 0;
  await Promise.all(Array.from({ length: 3 }, async () => { for (let k; (k = list.shift());) {
    const c = await b.createBrowserContext(), p = await c.newPage(), errs = [], t = Date.now(); p.on("pageerror", (e) => errs.push(e.message.slice(0, 160)));
    p.on("request", (q) => { if (q.method() !== "GET" && !/__nextjs|_next/.test(q.url())) writes++; });
    await p.setViewport({ width: w, height: w > 500 ? 900 : 844, isMobile: w < 500, hasTouch: w < 500 });
    try { await p.goto(`${base}/free-build/?sample=${T[k][0].split("-")[0]}${T[k][0].includes("-") ? "&of=" + T[k][0].split("-")[1] : ""}`, { waitUntil: "load", timeout: 60000 }); await p.waitForSelector(".sc[data-ready]", { timeout: 30000 }); await T[k][1](p); if (errs.length) throw new Error("page error: " + errs[0]); console.log("ok  ", k, ((Date.now() - t) / 1000).toFixed(0) + "s"); }
    catch (e) { bad++; console.log("BAD ", k, e.message.split("\n")[0].slice(0, 200)); }
    await sleep(500); await p.screenshot({ path: path.join(out, `state-${k}-${w}.jpg`), type: "jpeg", quality: 72 }).catch(() => {}); await c.close();
  } })); await b.close();
  console.log(`${bad} failed, ${writes} writes left the page`); process.exit(bad || writes ? 1 : 0);
})();
