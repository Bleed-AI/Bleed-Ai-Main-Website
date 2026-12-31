// Talks to the showcase engine (campaign-master apps/services-page/api/showcase.js): start a run, read a run.
// Without an address for the engine (NEXT_PUBLIC_SHOWCASE_API) the screen plays one of three saved answers, and says so.
import type { Run } from "./types";
import { sampleRead, sampleStart, SAMPLE_HOSTS } from "./samples";

const API = (process.env.NEXT_PUBLIC_SHOWCASE_API || "").replace(/\/$/, "");
export const LIVE_HOSTS = ["bleedai.com", "www.bleedai.com"];
export const isLive = () => typeof window !== "undefined" && LIVE_HOSTS.includes(window.location.hostname);

export class Offline extends Error {}
export class Gone extends Error {}

/** ?sample=<name> on a preview: plays a saved answer or a state (unreadable, not_served, limit, slow, half, gone). Never on bleedai.com. */
export function sampleName(): string | null {
  if (typeof window === "undefined" || isLive()) return null;
  const q = new URLSearchParams(window.location.search).get("sample");
  return q ?? (API ? null : "auto");
}

async function call(url: string, init?: RequestInit): Promise<Run> {
  const stop = new AbortController(), t = setTimeout(() => stop.abort(), 20000);
  let r: Response;
  try { r = await fetch(url, { ...init, signal: stop.signal }); }
  catch { throw new Offline(); }
  finally { clearTimeout(t); }
  if (r.status === 404 || r.status === 410) throw new Gone();
  const j = await r.json().catch(() => null) as Run | null;
  if (j && j.state && !j.steps) j.steps = [];
  if (j && (j.id || j.state)) return j; // a 429 or 422 still carries its state
  throw new Offline();
}
/** `again` asks the engine to look afresh instead of using what it remembers. */
export async function startRun(site: string): Promise<Run> {
  const s = sampleName();
  const j = s ? sampleStart(s, site) : await call(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ site }) });
  return { ...j, id: j.id || "", host: j.host || site, state: j.state || "running", steps: j.steps || [] };
}
export async function readRun(id: string): Promise<Run> {
  if (id.startsWith("sample-")) return sampleRead(id);
  return call(`${API}?id=${encodeURIComponent(id)}`);
}
export const playsSamples = () => sampleName() === "auto";
export { SAMPLE_HOSTS };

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
export interface Kept { id: string; host: string; company?: string; at: number; stop: number; build?: string; sent?: boolean }
const KEY = "showcase-run", DAYS = 30;
export function keep(k: Kept) { try { localStorage.setItem(KEY, JSON.stringify(k)); } catch { /* private window: this visit only */ } }
export function kept(): Kept | null {
  try {
    const k = JSON.parse(localStorage.getItem(KEY) || "null") as Kept | null;
    return k && k.id && k.host && Date.now() - k.at < DAYS * 864e5 ? k : null;
  } catch { return null; }
}
export function forget() { try { localStorage.removeItem(KEY); } catch { /* nothing kept */ } }
