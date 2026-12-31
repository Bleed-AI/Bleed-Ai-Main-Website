// Talks to the showcase engine (campaign-master apps/services-page/api/showcase.js): start a run, read a run.
// Two switches, read when the site is built:
//   NEXT_PUBLIC_SHOWCASE_API      the engine, for example https://services.bleedai.com/api/showcase
//   NEXT_PUBLIC_SHOWCASE_SAMPLES  "1" on a preview: saved answers can be played (?sample=). Leave it out for bleedai.com and they are not in the build.
import type { Run } from "./types";
import { adapt } from "./adapt";
import { Gone, Offline } from "./errors";
export { Gone, Offline };

const API = (process.env.NEXT_PUBLIC_SHOWCASE_API || "").replace(/\/$/, "");
export const LIVE_HOSTS = ["bleedai.com", "www.bleedai.com"];
export const isLive = () => typeof window !== "undefined" && LIVE_HOSTS.includes(window.location.hostname);
const samples = () => process.env.NEXT_PUBLIC_SHOWCASE_SAMPLES === "1" ? import("./samples") : null;

/** ?sample=<name> on a preview: out, in, one, made-up, or a state (unreadable, not_served, limit, slow, half, fast). Never on bleedai.com. */
export function sampleName(): string | null {
  if (process.env.NEXT_PUBLIC_SHOWCASE_SAMPLES !== "1" || typeof window === "undefined" || isLive()) return null;
  const q = new URLSearchParams(window.location.search).get("sample");
  return q ?? (API ? null : "auto");
}

/** On a preview with ?sample= the saved answers are fetched while the visitor still reads the first screen. */
export const warm = () => { if (sampleName()) void samples()?.catch(() => {}); };

async function call(what: "start" | "read", body: object): Promise<unknown> {
  if (!API) throw new Error("no engine");
  const stop = new AbortController(), t = setTimeout(() => stop.abort(), 20000);
  try {
    const r = await fetch(`${API}?do=${what}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: stop.signal });
    if (r.status === 404 || r.status === 410) throw new Gone();
    const j = await r.json().catch(() => null) as { state?: string; id?: string } | null;
    if (r.status === 400) throw new Unread();
    if (!j || !(j.state || j.id)) throw new Offline();
    return j;
  } catch (e) { throw e instanceof Gone || e instanceof Unread ? e : new Offline(); }
  finally { clearTimeout(t); }
}
/** The engine could not make an address out of what was typed. */
export class Unread extends Error {}

/** `says`: what they sell in their own words. An engine that ran from it answers with `said: true`; one that cannot, ignores it. */
export async function startRun(site: string, says = ""): Promise<Run & { said?: boolean }> {
  const s = sampleName(), lib = s ? await samples() : null;
  const r = s && lib ? lib.sampleStart(s, site) : await call("start", says ? { site, says } : { site }).then((j) => ({ ...adapt(j, site), said: !!(j as { said?: boolean }).said }));
  // A company it remembers comes back as "done" with nothing in it yet: the findings are fetched with the first read.
  return r.state === "done" && r.steps.every((x) => x.state === "waiting") ? { ...r, state: "running" } : r;
}
export async function readRun(id: string): Promise<Run> {
  const lib = id.startsWith("sample-") ? await samples() : null;
  if (id.startsWith("sample-")) { if (!lib) throw new Gone(); return lib.sampleRead(id); }
  return adapt(await call("read", { id }));
}
export const playsSamples = () => sampleName() === "auto";

/* ---------------------------------------------------------------- the address */
const MAIL = /^(gmail|googlemail|outlook|hotmail|live|yahoo|icloud|proton|protonmail|aol|gmx)\./;
export type Typed = { ok: true; host: string } | { ok: false; why: "empty" | "mail" | "shape" };
/** Takes what people paste: a full link, www, a path, an email address of their company. */
export function readAddress(raw: string): Typed {
  let t = raw.trim().replace(/[\s"'<>]+/g, "");
  if (!t) return { ok: false, why: "empty" };
  const at = t.lastIndexOf("@");
  if (at > -1) t = t.slice(at + 1);
  t = t.replace(/^[a-z]+:\/*/i, "").replace(/^www\./i, "").replace(/[/?#:].*$/, "").replace(/\.+$/, "").toLowerCase();
  if (at > -1 && MAIL.test(t)) return { ok: false, why: "mail" };
  if (!/^[^\s.]+(\.[^\s.]+)+$/.test(t) || /\.\d+$/.test(t) || t.length > 100) return { ok: false, why: "shape" };
  try { new URL(`https://${t}`); } catch { return { ok: false, why: "shape" }; }
  return { ok: true, host: t };
}

/* ---------------------------------------------------------------- coming back */
export interface Kept { id: string; host: string; company?: string; at: number; stop: number; build?: string; sent?: boolean; fixed?: string; ownQ?: string }
const KEY = "showcase-run", DAYS = 30;
export function keep(k: Kept) { try { localStorage.setItem(KEY, JSON.stringify(k)); } catch { /* private window: this visit only */ } }
export function kept(): Kept | null {
  try {
    const k = JSON.parse(localStorage.getItem(KEY) || "null") as Kept | null;
    return k && k.id && k.host && Date.now() - k.at < DAYS * 864e5 ? k : null;
  } catch { return null; }
}
export function forget() { try { localStorage.removeItem(KEY); } catch { /* nothing kept */ } }
