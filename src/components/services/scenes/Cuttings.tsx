import type { CSSProperties } from "react";
import c from "./Cuttings.module.css";

/** 105 small job ads cut out of a page, one per employer: 87 independent ones on cream, the other 18 darker. Decoration, the numbers stand in the text. */
const GROUPS = new Set([4, 11, 17, 23, 30, 34, 41, 47, 52, 58, 63, 70, 76, 81, 87, 92, 97, 101]);
const COUNT = 105;

export default function Cuttings() {
  return (
    <figure className={`${c.fig} rv`}>
      <div className={c.wall} aria-hidden="true">
        {Array.from({ length: COUNT }, (_, i) => (
          <span key={i} data-g={GROUPS.has(i) || undefined} style={{ "--r": `${((i * 37) % 9) - 4}deg`, "--y": `${((i * 29) % 7) - 3}px`, "--h": `${34 + ((i * 53) % 13)}px`, "--k": (i * 61) % COUNT, "--w": `${48 + ((i * 41) % 40)}%` } as CSSProperties}><i /><i /><i /></span>
        ))}
      </div>
      <figcaption className={c.key}><span><i /> 87 independent practices</span><span><i data-g /> 18 others</span></figcaption>
    </figure>
  );
}
