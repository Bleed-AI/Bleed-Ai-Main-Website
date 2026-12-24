"use client";

import { useEffect, useRef } from "react";

/** One honest line. The words sharpen one by one as it scrolls into view (blur to sharp). Reduced motion: plain text. */
const TEXT = "Nobody can buy you a place in an AI answer, and we won't pretend to. What we can do is the work that earns one: pages worth quoting, mentions on sites the assistants trust, and a monthly check of what they really say.";

export default function HonestLine() {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("span[data-w]"));
    let raf = 0;
    const calc = () => {
      raf = 0;
      const r = el.getBoundingClientRect(), vh = innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.5 + r.height * 0.6)));
      words.forEach((w, i) => { const k = Math.min(1, Math.max(0, p * words.length * 1.15 - i)); w.style.filter = `blur(${((1 - k) * 6).toFixed(1)}px)`; w.style.opacity = String(0.3 + 0.7 * k); });
    };
    const f = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc(); addEventListener("scroll", f, { passive: true }); addEventListener("resize", f);
    return () => { removeEventListener("scroll", f); removeEventListener("resize", f); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return (
    <p ref={ref} className="gl-honest" aria-label={TEXT}>
      {TEXT.split(" ").map((w, i) => <span key={i} data-w aria-hidden="true">{w} </span>)}
    </p>
  );
}
