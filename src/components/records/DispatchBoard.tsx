import type { CSSProperties } from "react";
import { Example } from "@/components/paper";
import { DoorArt } from "./Door";
import type { Moment } from "./industry";
import c from "./DispatchBoard.module.css";

/** A dispatch board: one strip per company, sorted by how fresh the news is. The first strip has its letter clipped under it. */
export default function DispatchBoard({ items }: { items: Moment[] }) {
  return (
    <figure className={`${c.board} rv`}>
      <figcaption className={c.head}><b>On the board today</b><Example /></figcaption>
      <div className={c.cols} aria-hidden="true"><span>Seen</span><span>Company and news</span><span>Goes to</span><span>By</span></div>
      <ol className={c.rows}>
        {items.map((m, i) => (
          <li key={m.who} className={c.slot} style={{ "--d": `${i * 110}ms` } as CSSProperties}>
            <div className={`${c.strip} ${i === 0 ? c.first : ""}`}>
              <span className={c.when}>{m.when}<span className="sr-only">{m.when === "Today" ? "" : " ago"}</span></span>
              <span className={c.what}><b>{m.who}</b> {m.what}</span>
              <span className={c.to}><span className="sr-only">Goes to </span>{m.to}</span>
              <span className={c.by}><DoorArt kind={m.by} /><span className="sr-only">by </span>{m.by}</span>
            </div>
            {i === 0 && <p className={c.clip}><span>The letter opens with</span> {m.line}</p>}
          </li>
        ))}
      </ol>
    </figure>
  );
}
