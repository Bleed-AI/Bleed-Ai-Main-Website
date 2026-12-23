"use client";

import { useEffect } from "react";

/** Adds .in to every .rv block the first time it is seen. Blocks are visible by default; the CSS hides them only when scripting is on. */
export default function HomeMotion() {
  // Pictures further down wait until the page has opened, then load quietly, so nobody scrolls into an empty box.
  // Not on data saver, and not the full size dashboards that sit behind a closed "see the dashboard".
  useEffect(() => {
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const warm = () => document.querySelectorAll<HTMLImageElement>("img[loading='lazy']").forEach((i) => { if (!i.closest("details:not([open])")) i.loading = "eager"; });
    const w = window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number };
    const later = () => (w.requestIdleCallback ? w.requestIdleCallback(warm, { timeout: 2000 }) : setTimeout(warm, 600));
    if (document.readyState === "complete") later(); else window.addEventListener("load", later, { once: true });
    window.addEventListener("scroll", warm, { once: true, passive: true }); // somebody moves: do not wait for the rest of the page
    return () => { window.removeEventListener("load", later); window.removeEventListener("scroll", warm); };
  }, []);
  useEffect(() => {
    document.documentElement.classList.add("rv-ok"); // failsafe in CSS only fires when this never ran
    const els = Array.from(document.querySelectorAll<HTMLElement>(".rv"));
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return null;
}
