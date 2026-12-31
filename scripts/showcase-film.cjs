#!/usr/bin/env node
// A screen recording of the whole path, one minute, with a visible pointer: node scripts/showcase-film.cjs <base> <out.mp4> [sample=out]
// It plays a saved real answer at the pace the real engine had (first finding 5 s, names 24 s), so the wait in the film is the wait a visitor has.
const { spawn, execFileSync } = require("child_process"), fs = require("fs"), R = "C:/Users/taha0/Claude_Projects/bleedai-campaign-master/node_modules/", pp = require(R + "puppeteer"), ff = require(R + "ffmpeg-static");
const [base, out, sample = "out"] = process.argv.slice(2), wait = (ms) => new Promise((r) => setTimeout(r, ms)), W = 1440, H = 900;
(async () => {
  const b = await pp.launch({ headless: "new", args: ["--no-sandbox", `--window-size=${W},${H}`], protocolTimeout: 60000 }), p = await b.newPage(); await p.setViewport({ width: W, height: H });
  await p.goto(`${base}/free-build/?sample=${sample}`, { waitUntil: "networkidle2", timeout: 60000 }); await p.waitForSelector(".sc[data-ready]");
  await p.evaluate(() => { const c = document.createElement("div"); c.id = "ptr"; c.innerHTML = '<svg width="30" height="30" viewBox="0 0 24 24"><path d="M5 2l14 11-6.6.9 3.8 7-2.7 1.4-3.7-7L5 20z" fill="#17171A" stroke="#fff" stroke-width="1.6"/></svg>'; c.style.cssText = "position:fixed;left:0;top:0;z-index:99999;pointer-events:none;transition:transform .8s cubic-bezier(.3,0,.2,1);transform:translate(900px,560px)"; document.body.append(c); });
  const c = await p.createCDPSession(), frames = []; let dir = out + ".frames"; fs.mkdirSync(dir, { recursive: true });
  c.on("Page.screencastFrame", async (f) => { const n = frames.length; frames.push(f.metadata.timestamp); fs.writeFileSync(`${dir}/${String(n).padStart(5, "0")}.jpg`, Buffer.from(f.data, "base64")); await c.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {}); });
  await c.send("Page.startScreencast", { format: "jpeg", quality: 88, maxWidth: W, maxHeight: H, everyNthFrame: 1 });
  const to = async (sel) => { const r = await p.evaluate((s) => { const e = [...document.querySelectorAll(s)].find((x) => !x.closest("[inert]")); if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.x + b.width * .6, y: b.y + b.height * .55 }; }, sel); if (!r) throw new Error("nothing at " + sel); await p.evaluate((r) => { document.getElementById("ptr").style.transform = `translate(${r.x}px,${r.y}px)`; }, r); await wait(950); return r; };
  const click = async (sel) => { const r = await to(sel); await p.mouse.click(r.x, r.y); };
  const site = sample === "out" ? "pixelfreestudio.com" : sample === "in" ? "armstrongmachining.com" : "prodcel.com";
  await wait(2200); await to('input[name="website"]'); await p.type('input[name="website"]', site, { delay: 85 }); await wait(400); await click(".sc-first .k-btn");
  await p.waitForSelector("[data-next]:not([disabled])", { timeout: 30000 }); await wait(3600); await click("[data-next]"); await p.waitForSelector(".is-at .sc-ask.is-in", { timeout: 30000 }); await wait(3600); await click("[data-next]");
  await p.waitForSelector(".is-at .sc-names", { timeout: 60000 }); await wait(7000); await click("[data-next]"); await p.waitForSelector(".is-at .sc-picks em", { timeout: 30000 }); await wait(4200); await click("[data-next]");
  await p.waitForSelector(".is-at :is(.sc-page,.sc-two,.sc-li)", { timeout: 30000 }); await wait(3600); await p.evaluate(() => window.scrollTo({ top: 330, behavior: "smooth" })); await wait(2600); await click("[data-next]"); await wait(4500);
  await c.send("Page.stopScreencast"); await wait(300); await b.close();
  const list = frames.map((t, i) => `file '${dir}/${String(i).padStart(5, "0")}.jpg'\nduration ${Math.max(0.01, (frames[i + 1] ?? t + 1) - t).toFixed(4)}`).join("\n"); fs.writeFileSync(dir + "/list.txt", list);
  execFileSync(ff, ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", dir + "/list.txt", "-vf", "fps=30,format=yuv420p", "-c:v", "libx264", "-crf", "21", "-preset", "medium", "-movflags", "+faststart", out]);
  console.log(out, frames.length, "frames", (frames[frames.length - 1] - frames[0]).toFixed(1) + "s", (fs.statSync(out).size / 1e6).toFixed(1) + " MB");
})().catch((e) => { console.log("FAILED", e.message); process.exit(1); });
