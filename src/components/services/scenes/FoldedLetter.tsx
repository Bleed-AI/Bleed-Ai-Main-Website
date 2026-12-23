import type { CSSProperties, ReactNode } from "react";
import c from "./FoldedLetter.module.css";

/** A letter folded twice. It opens panel by panel the first time it is seen. */
export default function FoldedLetter({ panels }: { panels: [ReactNode, ReactNode, ReactNode] }) {
  return (
    <div className={`${c.letter} rv`}>
      <div className={c.p1}>{panels[0]}</div>
      <div className={c.p2}>
        <div className={c.mid}>{panels[1]}</div>
        <div className={c.p3}>{panels[2]}</div>
      </div>
    </div>
  );
}

const STROKES = ["M3 11C60 6 130 14 190 9 235 6 270 11 297 8", "M3 9C70 13 120 6 180 11 230 14 262 7 297 12", "M2 12C50 8 110 12 170 8 220 5 260 12 298 10", "M3 8C80 12 140 7 200 12 240 13 280 8 297 9"];
/** A list where every line but the last is struck out with a red pen. */
export function StruckList({ label, out, keep }: { label: string; out: string[]; keep: ReactNode }) {
  return (
    <ul className={`${c.list} rv`} aria-label={label}>
      {out.map((t, i) => (
        <li key={t} style={{ "--d": `${300 + i * 260}ms` } as CSSProperties}>
          <span><s>{t}</s><svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d={STROKES[i % 4]} pathLength={1} /></svg></span>
        </li>
      ))}
      <li className={c.keep}>{keep}</li>
    </ul>
  );
}
