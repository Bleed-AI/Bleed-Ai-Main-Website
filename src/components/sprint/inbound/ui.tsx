"use client";

import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";

/** The one card of this page: nearly blank at the top, filled in at the bottom. It looks like what it is, a visitor record. */
export function Slip({ title, rows, live, className = "", ref }: {
  title: ReactNode; rows: { k: string; v: ReactNode }[]; /** still counting */ live?: boolean; className?: string; ref?: Ref<HTMLDivElement>;
}) {
  return (
    <div ref={ref} className={`ib-slip ${className}`}>
      <p className="ib-slip-bar"><span>Visitor</span><span className={live ? "is-live" : ""}>{live ? "On the page now" : "This visit"}</span></p>
      <div className="ib-slip-t">{title}</div>
      <dl>
        {rows.map((r) => <div key={r.k}><dt>{r.k}</dt><dd>{r.v}</dd></div>)}
      </dl>
    </div>
  );
}

/** Where the name should be. Empty and red until somebody gives it. */
export const Blank = ({ name }: { name?: string }) => (
  <span className="ib-blank"><i className="mv-red mv-slide" aria-hidden="true" />{name ? <b key={name} className="mv-swap">{name}</b> : <b>not known</b>}</span>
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
