"use client";

import { useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { Mark } from "@/components/paper";
import c from "./NoteLine.module.css";

/**
 * Four connection notes pegged on a string. They swing a little when the pointer brushes past, like washing on a line.
 * Each note is a damped spring; the loop only runs while something is still moving.
 */
const NOTES: { text: ReactNode; to: string; plain?: boolean }[] = [
  { text: <>saw your post on <Mark>the foundation tests with three soil conditions</Mark>. good to connect.</>, to: "The technology chief of a construction robotics company" },
  { text: <>saw your post <Mark>comparing zero-shot detection methods and networks</Mark>. good to connect.</>, to: "The technology chief of a factory robotics company" },
  { text: <>saw your post on <Mark>idp platforms getting squeezed</Mark>. good to connect.</>, to: "The revenue chief of a document software company" },
  { text: <>would love to connect.</>, to: "Everybody else", plain: true },
];
const Line = ({ className }: { className: string }) => (
  <svg className={className} viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 6C260 58 740 62 1000 4" /></svg>
);

export default function NoteLine() {
  const notes = useRef<(HTMLLIElement | null)[]>([]);
  const state = useRef(NOTES.map(() => ({ a: 0, v: 0 })));
  const raf = useRef(0);
  const last = useRef(0);
  const still = useRef(false);

  useEffect(() => {
    still.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return () => cancelAnimationFrame(raf.current);
  }, []);

  const step = () => {
    let busy = false;
    state.current.forEach((s, k) => {
      s.v = (s.v - s.a * 0.022) * 0.962; s.a += s.v;
      if (Math.abs(s.a) < 0.03 && Math.abs(s.v) < 0.01) s.a = s.v = 0; else busy = true;
      notes.current[k]?.style.setProperty("--a", `${s.a.toFixed(2)}deg`);
    });
    raf.current = busy ? requestAnimationFrame(step) : 0;
  };
  const brush = (e: PointerEvent) => {
    const dx = last.current ? e.clientX - last.current : 0; last.current = e.clientX;
    const k = notes.current.findIndex((n) => n?.contains(e.target as Node));
    if (still.current || k < 0 || !dx) return;
    const s = state.current[k];
    s.v = Math.max(-1.1, Math.min(1.1, s.v - dx * 0.016));
    if (!raf.current) raf.current = requestAnimationFrame(step);
  };

  return (
    <figure className={`${c.stage} rv`} onPointerMove={brush} onPointerLeave={() => { last.current = 0; }}>
      <Line className={c.long} />
      <ul className={c.notes}>
        {NOTES.map((n, k) => (
          <li key={n.to} ref={(el) => { notes.current[k] = el; }} className={`${c.note} ${n.plain ? c.plain : ""}`} style={{ "--k": k, "--tilt": `${[-1.6, 1.1, -0.7, 2][k]}deg` } as CSSProperties}>
            <span className={c.peg} aria-hidden="true" />
            <p className={c.text}><i>[first name],</i> {n.text}</p>
            <p className={c.to}>{n.to}</p>
          </li>
        ))}
      </ul>
      <Line className={`${c.short} ${c.one}`} /><Line className={`${c.short} ${c.two}`} />
      <figcaption className="sv-src">Sent from our founder&apos;s own profile, September and October 2026. We picked three that got a yes. The marked part is something they had really posted.</figcaption>
    </figure>
  );
}
