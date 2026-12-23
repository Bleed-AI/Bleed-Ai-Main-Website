import type { CSSProperties } from "react";
import c from "./WeekPace.module.css";

/** Four weeks of requests as little tags on four strings, each week a few more, all of them short of the red line. */
const WEEKS = [3, 6, 9, 12];

export default function WeekPace() {
  return (
    <figure className={`${c.fig} rv`}>
      <p className={c.limit}>LinkedIn&apos;s weekly limit</p>
      <ol className={c.weeks}>
        {WEEKS.map((n, w) => (
          <li key={n}>
            <span>Week {w + 1}</span>
            <div aria-hidden="true">{Array.from({ length: n }, (_, i) => <i key={i} style={{ "--k": i + w * 3, rotate: `${((i * 5 + w * 3) % 7) - 3}deg` } as CSSProperties} />)}</div>
          </li>
        ))}
      </ol>
      <figcaption className="sv-src">How the first month goes. Not to scale.</figcaption>
    </figure>
  );
}
