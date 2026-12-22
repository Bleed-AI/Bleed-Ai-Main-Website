"use client";

import { useEffect } from "react";

/** Adds .in to every .rv block the first time it is seen. Blocks are visible by default; the CSS hides them only when scripting is on. */
export default function HomeMotion() {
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
