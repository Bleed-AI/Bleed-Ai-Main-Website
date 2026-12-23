import type { CSSProperties, ReactNode } from "react";
import c from "./ReelCuts.module.css";

/** A recording as a strip of film, to scale: nine chapters, and the two stretches that were cut out as vertical shorts. */
const TOTAL = 260, STARTS = [0, 26, 39, 59, 99, 136, 158, 191, 227];
const SHORTS = [
  { from: 99, to: 132, when: "1:39 to 2:12", title: "How we build a B2B list", long: "33 seconds" },
  { from: 227, to: 256, when: "3:47 to 4:16", title: "The ending, on its own", long: "29 seconds" },
];
const pc = (s: number) => `${((s / TOTAL) * 100).toFixed(2)}%`;

export default function ReelCuts({ children }: { children: ReactNode }) {
  return (
    <figure className={`${c.fig} rv`}>
      <div className={c.reel} role="img" aria-label="A strip of film 4 minutes 20 long, split into nine chapters. Two stretches are cut out of it.">
        <div className={c.frames}>
          {STARTS.map((s, i) => <span key={s} className={c.frame} style={{ left: pc(s), width: pc((STARTS[i + 1] ?? TOTAL) - s) }}><i>{i + 1}</i></span>)}
          {SHORTS.map((s) => <span key={s.from} className={c.hole} style={{ left: pc(s.from), width: pc(s.to - s.from) }} />)}
        </div>
      </div>
      <p className={c.ends} aria-hidden="true"><span>0:00</span><span>4:20</span></p>
      <div className={c.under}>
      <ul className={c.shorts}>
        {SHORTS.map((s, i) => (
          <li key={s.from} style={{ "--mid": pc((s.from + s.to) / 2), "--r": `${[-2, 1.8][i]}deg`, "--d": `${i * 260 + 350}ms` } as CSSProperties}>
            <span className={c.tall}><b>{s.title}</b><span>{s.long}</span></span>
            <span className={c.when}>{s.when}</span>
          </li>
        ))}
      </ul>
      <div className={c.side}>{children}</div>
      </div>
    </figure>
  );
}
