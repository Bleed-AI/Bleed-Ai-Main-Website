"use client";

// What a page can learn about somebody who says nothing: how long, how far, where they stopped, what they pressed.
// It lives in this tab's memory and fills the two slips on the page. Nothing here is stored or sent.

import { useEffect, useSyncExternalStore } from "react";

export type Seen = { secs: number; read: number; spot: string; pressed: string };
const NONE: Seen = { secs: 0, read: 0, spot: "", pressed: "" };
const SPOTS: Record<string, string> = { try: "the calculator", page: "the new page", post: "the post", visitors: "the visitors", plan: "the price", questions: "the questions" };

let now: Seen = NONE;
const dwell: Record<string, number> = {};
const subs = new Set<() => void>();
const get = () => now;
const none = () => NONE;
const sub = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
const put = (p: Partial<Seen>) => { now = { ...now, ...p }; subs.forEach((f) => f()); };

export const useSeenSoFar = () => useSyncExternalStore(sub, get, none);

/** One of these on the page. */
export function useWatch() {
  useEffect(() => {
    const id = setInterval(() => {
      if (document.hidden) return;
      const main = document.getElementById("main"), mid = window.innerHeight / 2;
      if (!main) return;
      const r = main.getBoundingClientRect();
      for (const k of Object.keys(SPOTS)) {
        const b = document.getElementById(k)?.getBoundingClientRect();
        if (b && b.top < mid && b.bottom > mid) dwell[k] = (dwell[k] ?? 0) + 1;
      }
      const top = Object.entries(dwell).sort((a, b) => b[1] - a[1])[0];
      put({ secs: now.secs + 1, read: Math.max(now.read, Math.min(1, (window.innerHeight - r.top) / r.height)), spot: top ? SPOTS[top[0]] : "" });
    }, 1000);
    const press = (e: Event) => {
      const t = (e.target as Element | null)?.closest?.("[data-press]") as HTMLElement | null;
      if (t?.dataset.press) put({ pressed: t.dataset.press });
    };
    document.addEventListener("click", press);
    document.addEventListener("input", press);
    return () => { clearInterval(id); document.removeEventListener("click", press); document.removeEventListener("input", press); };
  }, []);
}

export const timeWords = (s: number) => (s < 60 ? `${s} second${s === 1 ? "" : "s"}` : `${Math.floor(s / 60)} min ${s % 60}`);
export const readWords = (p: number) => (p < 0.2 ? "only the top" : p < 0.4 ? "a third of it" : p < 0.7 ? "half of it" : p < 0.9 ? "most of it" : "all of it");
