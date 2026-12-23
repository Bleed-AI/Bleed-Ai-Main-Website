import type { CSSProperties } from "react";
import { ReachedBy } from "./Door";
import type { Size } from "./industry";
import c from "./TeamSizes.module.css";

const ROW = 20, CELL = 13;
/** Three teams with one dot per person, and who signs in each. */
export default function TeamSizes({ items }: { items: Size[] }) {
  return (
    <ol className={c.sizes}>
      {items.map((s) => (
        <li key={s.n} className="rv">
          <div className={c.team}>
            <p>{s.n} people</p>
            <span className={c.dots} aria-hidden="true" style={{ "--w": `${Math.min(s.n, ROW) * CELL}px`, "--h": `${Math.ceil(s.n / ROW) * CELL}px` } as CSSProperties} />
          </div>
          <div>
            <h3>{s.who}</h3>
            <p className={c.text}>{s.text}</p>
            <ReachedBy by={s.by} />
          </div>
        </li>
      ))}
    </ol>
  );
}
