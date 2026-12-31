// Saved answers of the engine, so the screen can be built, walked and shown without it. Real runs of campaign-master room 02
// (samples/*.json), except `made-up`, which is invented for tests and says so. Nothing here is used on bleedai.com.
import type { Run, Step } from "./types";
import { Gone, Offline } from "./errors";
import { adapt } from "./adapt";
import madeUp from "./samples/made-up.json";
import prodcel from "./samples/prodcel.com.json";
import armstrong from "./samples/armstrongmachining.com.json";
import pixelfree from "./samples/pixelfreestudio.com.json";

const ALL: Record<string, Run> = { "made-up": adapt(madeUp), out: adapt(pixelfree), in: adapt(armstrong), one: adapt(prodcel) };
/** When each step starts working and is done, in seconds after the start. */
const PACE: Record<string, [number, number]> = { company: [0, 5], question: [5, 9], named: [9, 24], build: [24, 27], skeleton: [27, 33] };
const born = new Map<string, number>();

export function sampleStart(name: string, site: string): Run {
  const blank = { id: "", host: site, steps: [] };
  if (name === "unreadable" || name === "not_served" || name === "limit") return { ...blank, id: name === "limit" ? "" : `sample-${name}`, state: name === "limit" ? "limit" : "running" };
  const key = ALL[name] ? name : Object.keys(ALL).find((k) => ALL[k].host === site) ?? (new URLSearchParams(window.location.search).get("of") || "out");
  const id = `sample-${key}-${name === "slow" || name === "half" || name === "fast" ? name : "play"}-${Date.now()}`;
  return { ...blank, id: name === "cached" ? id.replace(/-play-\d+$/, "-play-1") : id, host: ALL[key].host, state: name === "cached" ? "done" : "running" };
}
export async function sampleRead(id: string): Promise<Run> {
  if (typeof navigator !== "undefined" && !navigator.onLine) { throw new Offline(); }
  if (id === "sample-unreadable" || id === "sample-not_served") {
    if (!born.has(id)) born.set(id, Date.now());
    const state = Date.now() - born.get(id)! > 1800 ? (id.slice(7) as "unreadable" | "not_served") : "running";
    if (state !== "running") born.delete(id);
    return { id, host: "", state, steps: [] };
  }
  const m = id.match(/^sample-(.+)-(play|slow|half|fast)-(\d+)$/), full = ALL[m?.[1] ?? ""];
  if (!m || !full) { throw new Gone(); }
  const sec = ((Date.now() - Number(m[3])) / 1000) * (m[2] === "fast" ? 12 : m[2] === "slow" ? 0.35 : 1);
  const steps = full.steps.map((s): Step => {
    const [a, b] = PACE[s.key];
    if (m[2] === "half" && s.key === "named") return sec < b ? { key: s.key, state: sec < a ? "waiting" : "working" } : { key: s.key, state: "skipped" };
    if (sec >= b) return s;
    if (sec < a) return { key: s.key, state: "waiting" };
    const d = s.data as Record<string, unknown> | undefined;
    if (s.key === "company" && sec > a + 2 && d?.quotes) return { key: s.key, state: "working", data: { quotes: (d.quotes as unknown[]).slice(0, 2) } };
    if (s.key === "named" && Array.isArray(d?.assistants)) return { key: s.key, state: "working", data: { ...d, tally: undefined, you: undefined, assistants: (d!.assistants as unknown[]).slice(0, Math.floor((sec - a) / 3.6)) } };
    return { key: s.key, state: "working" };
  });
  const done = steps.every((s) => s.state === "done" || s.state === "skipped");
  return { ...full, id, steps, pick: sec >= PACE.build[1] ? full.pick : undefined, state: done ? "done" : "running" };
}
