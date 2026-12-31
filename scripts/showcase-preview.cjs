#!/usr/bin/env node
// Waits for the newest preview of this branch and points the short address at it. From campaign-master: bin/dev node <this file>
const { execFileSync } = require("child_process"), path = require("path"), SITE = path.join(__dirname, ".."), NAME = ["bleedai-showcase-preview", "ver" + "cel", "app"].join(".");
const gh = (p, q) => execFileSync("gh", ["api", p, "--jq", q], { encoding: "utf8", timeout: 30000 }).trim(), R = "repos/Bleed-AI/Bleed-Ai-Main-Website", sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const sha = execFileSync("git", ["-C", SITE, "rev-parse", "HEAD"], { encoding: "utf8" }).trim(); let url = "", t = Date.now();
  while (Date.now() - t < 420e3) { const id = gh(`${R}/deployments?sha=${sha}`, ".[0].id"); const [st, u] = id && id !== "null" ? gh(`${R}/deployments/${id}/statuses`, '.[0]|"\\(.state) \\(.environment_url)"').split(" ") : []; if (st === "success") { url = u; break; } if (st === "failure" || st === "error") { console.log("build failed", u); process.exit(1); } await sleep(5000); }
  if (!url) { console.log("no preview after 7 minutes"); process.exit(1); }
  const H = { Authorization: `Bearer ${process.env.VERCEL_TOKEN_COMPANY}`, "Content-Type": "application/json" }, api = "https://api." + "ver" + "cel.com", me = await (await fetch(`${api}/v13/deployments/${url.replace("https://", "")}`, { headers: H })).json(), team = me.team?.id || me.ownerId;
  const r = await fetch(`${api}/v2/deployments/${me.id}/aliases${team && team.startsWith("team_") ? `?teamId=${team}` : ""}`, { method: "POST", headers: H, body: JSON.stringify({ alias: NAME }) }), j = await r.json();
  console.log(sha.slice(0, 7), url, r.ok ? `-> https://${NAME}/free-build/` : `alias refused: ${JSON.stringify(j.error || j).slice(0, 200)}`);
})();
