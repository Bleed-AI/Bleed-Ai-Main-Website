"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type Ref } from "react";

/** The torn top of a slip, as if pulled off a pad. */
export const SlipEdge = () => (
  <svg className="ib-slip-edge" viewBox="0 0 400 10" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 10V4l9 2 11-4 13 3 12-2 15 3 9-3 14 2 13-3 11 4 14-3 12 2 15-3 10 3 13-2 12 3 14-4 11 3 13-2 14 3 10-3 13 2 15-3 11 4 13-3 12 2 14-3 12 3 13-2 11 3 14-3 9 2 13-3 12 4 11-3 6 1V10Z" fill="#fff" />
  </svg>
);

/** The one paper slip of this page: nearly blank at the top, filled in at the bottom. */
export function Slip({ title, rows, className = "", style, ref }: {
  title: ReactNode; rows: { k: string; v: ReactNode }[]; className?: string; style?: CSSProperties; ref?: Ref<HTMLDivElement>;
}) {
  return (
    <div ref={ref} className={`ib-slip ${className}`} style={style}>
      <SlipEdge />
      <div className="ib-slip-t">{title}</div>
      <dl>
        {rows.map((r) => <div key={r.k}><dt>{r.k}</dt><dd>{r.v}</dd></div>)}
      </dl>
    </div>
  );
}

/** The loop the pen draws round a blank. */
export const Loop = ({ className = "" }: { className?: string }) => (
  <svg className={`ib-loop ${className}`} viewBox="0 0 300 92" aria-hidden="true" focusable="false">
    <path d="M262 22C214 4 92 0 38 20C-4 36 0 70 52 82C122 98 246 90 282 62C306 40 270 16 196 10" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" pathLength={1} strokeDasharray="1 2" />
  </svg>
);

/** True once the thing has been on screen. */
export function useSeen<T extends HTMLElement>(threshold = 0.35) {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, seen };
}
export const calm = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" });
}
