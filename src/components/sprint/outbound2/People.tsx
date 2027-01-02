"use client";
import { useEffect, useMemo, useState } from "react";
import { rng, useSeen } from "../outbound/useSeen";
/** The same 60 companies looked up in one, two and three people databases: 39, 43, 47 (our own count, also on the present page). Which figure is which is drawn. */
const TOOLS = [{ t: "One database", n: 39 }, { t: "Two", n: 43 }, { t: "Three", n: 47 }, { t: "Then by hand", n: 60 }];
export default function People() {
  const { ref, seen, calm } = useSeen<HTMLDivElement>(0.4), [k, setK] = useState(2);
  useEffect(() => { if (!seen || calm) return; setK(0); const a = [900, 1600, 2500].map((ms, i) => setTimeout(() => setK(i + 1), ms)); return () => a.forEach(clearTimeout); }, [seen, calm]);
  const spot = useMemo(() => { const r = rng(5), a = Array.from({ length: 60 }, (_, i) => i); for (let j = 59; j > 0; j--) { const m = Math.floor(r() * (j + 1)); [a[j], a[m]] = [a[m], a[j]]; } return a; }, []);
  return (
    <div ref={ref} className="ow-people">
      <div>
        <h3>Three together still miss 13.</h3>
        <p>We looked up 60 companies. One database knew who to write to at 39 of them, three got to 47. The last 13 we look for by hand.</p>
        <div className="ow-chips" role="group" aria-label="Where we looked">{TOOLS.map((x, i) => <button key={x.t} type="button" aria-pressed={k === i} onClick={() => setK(i)}>{x.t}</button>)}</div>
      </div>
      <div><svg className="ow-crowd" viewBox="0 0 480 180" role="img" aria-label={`${TOOLS[k].t}: ${k === 3 ? "13 left to look for by hand" : `${TOOLS[k].n} of 60 found`}`}>{spot.map((id, i) => { const on = id < TOOLS[Math.min(k, 2)].n, hand = k === 3 && id >= 47; return <g key={i} transform={`translate(${(i % 15) * 32 + 6} ${Math.floor(i / 15) * 45 + 2})`} className={on ? "in" : hand ? "hand" : ""} style={{ transitionDelay: `${(i % 15) * 14}ms` }}><path d="M10 15.5a6 6 0 1 0-.1-12 6 6 0 0 0 .1 12ZM0 38c.4-12 4-18 10-18s9.600 6 10 18Z" /></g>; })}</svg>
      <p className="ow-count" aria-live="polite"><b>{k === 3 ? 13 : TOOLS[k].n}</b> {k === 3 ? "to look for by hand" : "of 60 found"}</p></div>
    </div>
  );
}
