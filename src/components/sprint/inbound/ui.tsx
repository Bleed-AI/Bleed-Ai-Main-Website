"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** The torn top of a slip, as if pulled off a pad. */
export const SlipEdge = () => (
  <svg className="ib-slip-edge" viewBox="0 0 400 10" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 10V4l9 2 11-4 13 3 12-2 15 3 9-3 14 2 13-3 11 4 14-3 12 2 15-3 10 3 13-2 12 3 14-4 11 3 13-2 14 3 10-3 13 2 15-3 11 4 13-3 12 2 14-3 12 3 13-2 11 3 14-3 9 2 13-3 12 4 11-3 6 1V10Z" fill="#fff" />
  </svg>
);

/** A paper slip from the enquiry pad: blank in the first screen, filled in further down. */
export function Slip({ title, rows, foot, className = "", style, stamp }: {
  title: ReactNode; rows: { k: string; v: ReactNode; blank?: boolean }[]; foot?: ReactNode; className?: string; style?: CSSProperties; stamp?: ReactNode;
}) {
  return (
    <div className={`ib-slip ${className}`} style={style}>
      <SlipEdge />
      <div className="ib-slip-t">{title}</div>
      <dl>
        {rows.map((r) => (
          <div key={r.k}>
            <dt>{r.k}</dt>
            <dd className={r.blank ? "is-blank" : ""}>{r.v}</dd>
          </div>
        ))}
      </dl>
      {foot}
      {stamp}
    </div>
  );
}

/** Two states: seen once, and whether it is on screen now. */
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
