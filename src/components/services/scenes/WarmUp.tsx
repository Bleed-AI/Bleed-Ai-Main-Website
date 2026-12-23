import type { CSSProperties } from "react";
import c from "./WarmUp.module.css";

/** Fourteen days of a new inbox warming up: a slowly growing pile of envelopes a day, then the first real one. */
const PILE = [1, 1, 2, 2, 3, 3, 4, 5, 5, 6, 7, 8, 9, 10];

export default function WarmUp() {
  return (
    <figure className={c.fig}>
      <div className={`${c.days} rv`} aria-hidden="true">
        {PILE.map((n, d) => (
          <span key={d} className={c.day} style={{ "--k": d } as CSSProperties}>
            {Array.from({ length: n }, (_, i) => <i key={i} style={{ rotate: `${((d * 7 + i * 5) % 5) - 2}deg` }} />)}
          </span>
        ))}
        <span className={`${c.day} ${c.go}`} style={{ "--k": 15 } as CSSProperties}><i /></span>
      </div>
      <figcaption className={c.cap}><span>Two weeks of warm up</span><b>First email to a buyer</b></figcaption>
    </figure>
  );
}
