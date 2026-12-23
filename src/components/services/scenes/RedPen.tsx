import type { CSSProperties, ReactNode } from "react";
import c from "./RedPen.module.css";

/** A printed copy of a page with red loops drawn on it, and the notes that belong to them. Coordinates are in the picture's own pixels. */
export type PenNote = { at: [number, number]; loops: string[]; was: ReactNode; now: ReactNode };

export default function RedPen({ src, alt, width, height, notes }: { src: string; alt: string; width: number; height: number; notes: PenNote[] }) {
  return (
    <div className={c.wrap}>
      <div className={`${c.print} rv`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
        <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
          {notes.map((n, i) => (
            <g key={i} data-n={i + 1} style={{ "--d": `${300 + i * 420}ms` } as CSSProperties}>
              {n.loops.map((d) => <g key={d}><path d={d} className={c.rim} pathLength={1} /><path d={d} className={c.pen} pathLength={1} /></g>)}
              <g className={c.num}><path d={`M${n.at[0] - 21} ${n.at[1] - 19}l41 -3 3 40 -43 3z`} /><text x={n.at[0]} y={n.at[1] + 9} textAnchor="middle">{i + 1}</text></g>
            </g>
          ))}
        </svg>
      </div>
      <ol className={c.notes}>
        {notes.map((n, i) => (
          <li key={i} data-n={i + 1}><i aria-hidden="true">{i + 1}</i><div><p>{n.was}</p><p className={c.now}><b>Now:</b> {n.now}</p></div></li>
        ))}
      </ol>
    </div>
  );
}
