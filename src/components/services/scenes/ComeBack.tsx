import type { CSSProperties } from "react";
import c from "./ComeBack.module.css";

/** 962 names from three readings of the same questions: 117 came up every time, 200 twice, 645 once. Data: /blog/ai-search-citation-study-2026/. */
const ALL = 962, THREE = 117, TWO = 200, COLS = 37;
// Spread them evenly but not in a pattern the eye can follow.
const mix = (i: number) => { let h = Math.imul(i + 7, 2654435761); h = Math.imul(h ^ (h >>> 15), 2246822519); return (h ^ (h >>> 13)) >>> 0; };
const order = Array.from({ length: ALL }, (_, i) => i).sort((a, b) => mix(a) - mix(b));
const three = new Set(order.slice(0, THREE)), two = new Set(order.slice(THREE, THREE + TWO));

export default function ComeBack() {
  return (
    <figure className={`${c.fig} rv`}>
      <svg viewBox={`0 0 ${COLS * 14} ${Math.ceil(ALL / COLS) * 14}`} role="img" aria-label="962 squares, one for each name. 117 came up in all three readings, 200 in two, 645 in only one.">
        {Array.from({ length: ALL }, (_, i) => {
          const x = (i % COLS) * 14, y = Math.floor(i / COLS) * 14;
          return <rect key={i} className={three.has(i) ? c.on : two.has(i) ? c.mid : c.off} style={{ "--t": `${((i * 53) % 17) * 25}ms` } as CSSProperties} x={x + 2} y={y + 2} width={10} height={10} rx={1.2} transform={`rotate(${((i * 37) % 11) - 5} ${x + 7} ${y + 7})`} />;
        })}
      </svg>
      <figcaption><span><i className={c.kOn} aria-hidden="true" />117 came up all three times</span><span><i className={c.kMid} aria-hidden="true" />200 twice</span><span><i className={c.kOff} aria-hidden="true" />645 once</span></figcaption>
    </figure>
  );
}
