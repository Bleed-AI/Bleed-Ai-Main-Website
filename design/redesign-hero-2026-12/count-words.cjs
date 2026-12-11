// Counts the words a visitor reads, from the rendered DOM (nav excluded):
//   fold  = words in text nodes whose box starts above the first screen (1440 x 900)
//   first = words in the hero and the sections up to and including #how-it-works (the part this branch rebuilt)
// Also reports how many of those words sit inside example pictures (EXCLUDE selector, default "[data-example]"),
// so "copy" = words of our own pitch, "inExamples" = words drawn inside the example screens.
// Usage: [EXCLUDE="<css>"] node design/redesign-hero-2026-12/count-words.cjs <url> [<url> ...]
// For the live site before: EXCLUDE=".ps, #demos .rounded-3xl" (the hero example card and the four example panels).
// Needs puppeteer; it borrows the copy in bleedai-campaign-master (adjust PUPPETEER_FROM if that moves).
const { createRequire } = require("module");
const FROM = process.env.PUPPETEER_FROM || "C:/Users/taha0/Claude_Projects/bleedai-campaign-master/package.json";
const puppeteer = createRequire(FROM)("puppeteer");

(async () => {
  const browser = await puppeteer.launch({ headless: true });
  for (const url of process.argv.slice(2)) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });
    await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
    await page.goto(url, { waitUntil: "networkidle2", timeout: 90000 });
    await new Promise((r) => setTimeout(r, 3000));
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < total; y += 600) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await new Promise((r) => setTimeout(r, 150)); }
    await page.evaluate(() => window.scrollTo(0, 0));
    await new Promise((r) => setTimeout(r, 1500));
    const r = await page.evaluate((EX) => {
      const nav = document.querySelector("nav, header");
      const stop = document.getElementById("how-it-works");
      const words = (s) => (s.match(/[A-Za-z0-9$][A-Za-z0-9$'.,%+]*/g) || []).length;
      let fold = 0, first = 0, foldEx = 0, firstEx = 0;
      const walker = document.createTreeWalker(document.querySelector("main") || document.body, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = walker.nextNode())) {
        const el = n.parentElement;
        if (!el || (nav && nav.contains(el))) continue;
        const cs = getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity === 0) continue;
        if (el.closest("script,style,[aria-hidden='true']")) continue;
        const t = n.textContent.trim();
        if (!t) continue;
        const range = document.createRange(); range.selectNodeContents(n);
        const box = range.getBoundingClientRect();
        if (box.width === 0 || box.height === 0) continue;
        const w = words(t);
        const ex = !!el.closest(EX);
        if (box.top < 900) { fold += w; if (ex) foldEx += w; }
        if (stop && (stop.contains(el) || (stop.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_PRECEDING))) { first += w; if (ex) firstEx += w; }
      }
      return { foldCopy: fold - foldEx, foldInExamples: foldEx, firstCopy: first - firstEx, firstInExamples: firstEx, sectionsHeight: stop ? Math.round(stop.getBoundingClientRect().bottom + window.scrollY) : null };
    }, process.env.EXCLUDE || "[data-example]");
    console.log(JSON.stringify({ url, ...r }));
    await page.close();
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
