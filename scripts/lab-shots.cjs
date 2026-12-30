#!/usr/bin/env node
// Pictures for the homepage options board: node scripts/lab-shots.cjs <base url> [section/version ...] [--check <dir>]
// Writes public/images/lab/<section>-<version>.webp. With --check it also saves full 1440 and 390 pictures there and prints page errors and sideways scroll.
const path = require("path"), fs = require("fs"), R = "C:/Users/taha0/Claude_Projects/bleedai-campaign-master/node_modules/";
const pp = require(R + "puppeteer"), sharp = require(R + "sharp");
const args = process.argv.slice(2), ci = args.indexOf("--check"), dir = ci > -1 ? args.splice(ci, 2)[1] : null, base = args.shift().replace(/\/$/, "");
const src = fs.readFileSync(path.join(__dirname, "../src/components/lab/map.tsx"), "utf8"), all = [...src.matchAll(/^\s*"([a-z]+\/[A-Za-z0-9]+)":/gm)].map((m) => m[1]);
const list = args.length ? args : all, out = path.join(__dirname, "../public/images/lab"), wait = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  if (dir) fs.mkdirSync(dir, { recursive: true });
  const queue = [...list]; let bad = 0;
  await Promise.all(Array.from({ length: 3 }, async () => {
    const b = await pp.launch({ headless: "new", args: ["--no-sandbox"], protocolTimeout: 40000 }); // a browser of its own: tabs in one browser starve each other
    for (let id; (id = queue.shift()); ) for (const w of dir ? [1440, 390] : [1440]) {
      const p = await b.newPage(), errs = []; p.on("pageerror", (e) => errs.push(e.message.slice(0, 160))); p.on("console", (m) => m.type() === "error" && !/404|favicon|net::/.test(m.text()) && errs.push(m.text().slice(0, 160)));
      try {
        await p.setViewport({ width: w, height: w > 500 ? 900 : 844 }); await p.goto(`${base}/lab/home/${id}/?bare=1`, { waitUntil: "load", timeout: 30000 });
        await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 800) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 90)); } scrollTo(0, 0); }); await wait(2200);
        const m = await p.evaluate(() => ({ h: document.documentElement.scrollHeight, over: document.documentElement.scrollWidth - innerWidth }));
        if (w === 1440) await sharp(Buffer.from(await p.screenshot())).resize(960).webp({ quality: 80 }).toFile(path.join(out, id.replace("/", "-") + ".webp"));
        if (dir) await p.screenshot({ path: path.join(dir, `${id.replace("/", "-")}-${w}.jpg`), type: "jpeg", quality: 72, fullPage: true });
        const ok = !errs.length && m.over <= 0; if (!ok) bad++; console.log(ok ? "ok  " : "BAD ", id, w, "height", m.h, m.over > 0 ? "SIDEWAYS " + m.over : "", errs.slice(0, 2).join(" | "));
      } catch (e) { bad++; console.log("BAD ", id, w, e.message.slice(0, 140)); } await p.close();
    } await b.close(); }));
  console.log(bad ? bad + " problems" : "all fine"); process.exit(bad ? 1 : 0);
})();
