import { ReachedBy } from "./Door";
import type { Plan } from "./industry";
import c from "./WallPlanner.module.css";

/** Grid line of a week: 16 weeks before sits on line 1, the deadline on line 17. */
const line = (week: number) => 17 - week;

/** Sixteen weeks up to a deadline and two after it. A red bar is when we write to that group, a hatched one is when we stay quiet. */
export default function WallPlanner({ items }: { items: Plan[] }) {
  return (
    <div className={`${c.wall} rv`}>
      <div className={c.axis} aria-hidden="true">
        <div className={c.weeks}>
          {[16, 12, 8, 4].map((w) => <span key={w} style={{ gridColumn: `${line(w)} / span 4` }}>{w === 16 ? "16 weeks" : w}</span>)}
        </div>
      </div>
      <ol className={c.rows}>
        {items.map((r) => (
          <li key={r.who}>
            <div className={c.label}>
              <b>{r.who}</b>
              <p>{r.text}</p>
              {r.to && <p className={c.to}>To: {r.to}</p>}
              {r.by.length > 0 && <ReachedBy by={r.by} />}
            </div>
            <div>
              <p className={c.span}>{r.weeks}</p>
              <div className={c.track} aria-hidden="true"><span className={r.quiet ? c.quiet : c.bar} style={{ gridColumn: `${line(r.from)} / ${line(r.until)}` }} /></div>
            </div>
          </li>
        ))}
      </ol>
      <p className={c.end}><i aria-hidden="true" /> The day the rule applies</p>
    </div>
  );
}
