import type { CSSProperties } from "react";
import { Door } from "./Door";
import type { Moment } from "./industry";
import c from "./DispatchBoard.module.css";

/** A dispatch board: one strip per company, freshest news first. Each strip opens to the email it leads to. Works without JavaScript. */
export default function DispatchBoard({ items }: { items: Moment[] }) {
  return (
    <figure className={`${c.board} rv`}>
      <figcaption className={c.head}><b>On the board today</b><span>open a strip to read the email</span></figcaption>
      <div className={c.cols} aria-hidden="true"><span>Seen</span><span>Company and news</span><span>Goes to</span><span>Reached by</span></div>
      <ol className={c.rows}>
        {items.map((m, i) => (
          <li key={m.who} className={c.slot} style={{ "--d": `${i * 120}ms` } as CSSProperties}>
            <details name="board" open={i === 0}>
              <summary className={c.strip}>
                <span className={c.when}>{m.when}{m.when !== "Today" && <span className="sr-only"> ago</span>}</span>
                <span className={c.what}><b>{m.who}</b> {m.what}</span>
                <span className={c.to}><span className="sr-only">Goes to </span>{m.to}</span>
                {m.by && <span className={c.by}><Door kind={m.by} /></span>}
              </summary>
              <p className={c.clip}>{m.line}</p>
            </details>
          </li>
        ))}
      </ol>
    </figure>
  );
}
