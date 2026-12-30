"use client";
import { useCallback, useEffect, useState } from "react";
import { SECTIONS, pickOf } from "./registry";
/** The chosen version of every section. Kept in this browser and in the link, so a set of choices can be sent to someone. "" = leave the section out. */
export type Picks = Record<string, string>;
const KEY = "lab-home-picks";
export const defaults = (): Picks => Object.fromEntries(SECTIONS.map((s) => [s.id, pickOf(s)]));
export const toQuery = (p: Picks) => SECTIONS.map((s) => `${s.id}.${p[s.id] || "none"}`).join("_");
function fromQuery(q: string): Picks {
  const out: Picks = {};
  for (const part of q.split("_")) { const [s, v] = part.split("."); const sec = SECTIONS.find((x) => x.id === s); if (sec && (v === "none" || sec.versions.some((x) => x.id === v))) out[s] = v === "none" ? "" : v; }
  return out;
}
export function usePicks() {
  const [picks, setPicks] = useState<Picks>(defaults), [ready, setReady] = useState(false);
  useEffect(() => {
    let p = defaults();
    const q = new URLSearchParams(location.search).get("pick");
    try { if (q === "hers") p = Object.fromEntries(SECTIONS.map((s) => [s.id, s.versions[0].hers ? "hers" : ""])); else if (q) p = { ...p, ...fromQuery(q) }; else p = { ...p, ...fromQuery(localStorage.getItem(KEY) || "") }; } catch {}
    setPicks(p); setReady(true);
  }, []);
  const choose = useCallback((s: string, v: string) => setPicks((old) => { const p = { ...old, [s]: v }; try { localStorage.setItem(KEY, toQuery(p)); } catch {} return p; }), []);
  const reset = useCallback(() => { const p = defaults(); try { localStorage.removeItem(KEY); } catch {} setPicks(p); }, []);
  return { picks, choose, reset, ready };
}
