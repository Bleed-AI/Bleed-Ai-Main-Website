"use client";
import { useEffect, useRef, useState } from "react";

/** True once the element has been on screen. Reduced motion: `calm` is true and everything shows its finished state. */
export function useSeen<T extends HTMLElement>(threshold = 0.35) {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  const [calm, setCalm] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setCalm(true); setSeen(true); return; }
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, seen, calm };
}
/** A small repeatable random, so the server and the browser draw the same thing. */
export function rng(seed: number) { let s = (seed * 7919 + 13) % 2147483647; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
