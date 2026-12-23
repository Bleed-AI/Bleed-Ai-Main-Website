import type { CSSProperties } from "react";
import c from "./Tally.module.css";

/** Pencil strokes in bundles of five. Every stroke stands for 25. The wobble is the same on every load. */
const ROWS: { n: string; v: number; what: string; why: string }[] = [
  { n: "2,619", v: 2619, what: "job posts read", why: "Sales and marketing jobs, posted in the week before" },
  { n: "1,543", v: 1543, what: "different companies", why: "Plenty of them were hiring for more than one" },
  { n: "672", v: 672, what: "with fewer than 300 people", why: "The size we can help" },
  { n: "246", v: 246, what: "that fit what we sell", why: "They sell to other companies, and a good email could reach their buyers" },
];

function Bundle({ count, seed }: { count: number; seed: number }) {
  let s = (seed * 7919 + 17) % 2147483647;
  const r = (a: number) => ((s = (s * 16807) % 2147483647) / 2147483647 - 0.5) * a;
  const up = Math.min(count, 4);
  return (
    <svg viewBox="0 0 44 40" className={c.bundle} aria-hidden="true">
      {Array.from({ length: up }, (_, i) => { const x = 8 + i * 8.4; return <path key={i} d={`M${(x + r(2.4)).toFixed(1)} ${(4 + r(3)).toFixed(1)}Q${(x + r(3)).toFixed(1)} 20 ${(x - 1 + r(2.4)).toFixed(1)} ${(35 + r(3)).toFixed(1)}`} />; })}
      {count === 5 && <path d={`M${(1.5 + r(1.5)).toFixed(1)} ${(29 + r(4)).toFixed(1)}Q21 ${(20 + r(3)).toFixed(1)} ${(41 + r(2)).toFixed(1)} ${(9 + r(4)).toFixed(1)}`} />}
    </svg>
  );
}

export default function Tally() {
  return (
    <figure className={c.fig}>
      <ol className={c.rows}>
        {ROWS.map((row, k) => {
          const n = Math.round(row.v / 25);
          return (
            <li key={row.n} className={`${c.row} rv`} data-last={k === ROWS.length - 1 || undefined}>
              <p className={c.n}>{row.n}</p>
              <p className={c.what}><b>{row.what}</b><span>{row.why}</span></p>
              <div className={c.marks}>{Array.from({ length: Math.ceil(n / 5) }, (_, i) => <span key={i} style={{ "--m": i } as CSSProperties}><Bundle count={Math.min(5, n - i * 5)} seed={k * 40 + i + 3} /></span>)}</div>
            </li>
          );
        })}
      </ol>
      <figcaption className="sv-src">One stroke is 25. First pass, 29 June 2026.</figcaption>
    </figure>
  );
}
