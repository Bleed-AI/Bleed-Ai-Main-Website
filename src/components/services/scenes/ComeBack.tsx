import type { CSSProperties } from "react";
import c from "./ComeBack.module.css";

/** 341 scraps, one per company named in the first reading; the 146 that were named again stay dark. Data: /blog/ai-search-citation-study-2026/. */
const ALL = 341, BACK = 146, COLS = 22;
// Spread the ones that came back evenly but not in a pattern the eye can follow.
const order = Array.from({ length: ALL }, (_, i) => [i, (i * 7919 + 131) % 1009] as const).sort((a, b) => a[1] - b[1]).map(([i]) => i);
const back = new Set(order.slice(0, BACK));

export default function ComeBack() {
  return (
    <figure className={`${c.fig} rv`}>
      <svg viewBox={`0 0 ${COLS * 22} ${Math.ceil(ALL / COLS) * 22}`} role="img" aria-label="341 squares, one for each company named the first time. 146 are dark: they were named again eight days later.">
        {Array.from({ length: ALL }, (_, i) => {
          const t = ((i * 37) % 11) - 5;
          return <rect key={i} className={back.has(i) ? c.on : c.off} style={{ "--t": `${((i * 53) % 17) * 25}ms` } as CSSProperties} x={(i % COLS) * 22 + 3} y={Math.floor(i / COLS) * 22 + 3} width={16} height={16} rx={1.6} transform={`rotate(${t} ${(i % COLS) * 22 + 11} ${Math.floor(i / COLS) * 22 + 11})`} />;
        })}
      </svg>
      <figcaption><span><i className={c.kOn} aria-hidden="true" />146 named again</span><span><i className={c.kOff} aria-hidden="true" />195 gone</span></figcaption>
    </figure>
  );
}
