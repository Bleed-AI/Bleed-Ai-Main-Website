import type { CSSProperties } from "react";
import { ReachedBy } from "./Door";
import type { Folder } from "./industry";
import c from "./IndexCards.module.css";

/** Three folders in a drawer. One lies open, the other two show their tab and open when picked. Works without JavaScript. */
export default function IndexCards({ items }: { items: Folder[] }) {
  return (
    <div className={`${c.drawer} rv`}>
      {items.map((f, i) => (
        <details key={f.name} name="folder" open={i === 0} className={c.folder} style={{ "--at": i } as CSSProperties}>
          <summary><span className={c.tab}>{f.name}</span></summary>
          <div className={c.card}>
            <div className={c.top}>
              <p className={c.when}>{f.when}</p>
              <div>
                <p className={c.signs}><span>Who signs</span>{f.signs}</p>
                <ReachedBy by={f.by} />
              </div>
            </div>
            <p className={c.cap}>Who we&apos;d write to</p>
            <ul>{f.rows.map((r) => <li key={r.who}><b>{r.who}</b><span>{r.what}</span><span className={c.to}><span className="sr-only">Email goes to </span>{r.to}</span></li>)}</ul>
          </div>
        </details>
      ))}
    </div>
  );
}
