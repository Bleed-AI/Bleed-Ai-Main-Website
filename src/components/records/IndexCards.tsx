import type { CSSProperties } from "react";
import { Example } from "@/components/paper";
import { DoorArt } from "./Door";
import type { Industry } from "./industry";
import c from "./IndexCards.module.css";

const DOOR_WORDS: Record<string, string> = { Email: "Email", LinkedIn: "LinkedIn", Post: "Post", Phone: "Phone" };

/** One index card per kind of buyer: when to write, who signs, which doors we use, and three companies that would be on it. */
export default function IndexCards({ items }: { items: Industry["segments"] }) {
  return (
    <div className={c.drawer}>
      {items.map((s, i) => (
        <article key={s.name} className={`${c.card} rv`} style={{ "--at": i, "--rot": `${[-0.35, 0.3, -0.2][i % 3]}deg` } as CSSProperties}>
          <h3 className={c.tab}>{s.name}</h3>
          <div className={c.top}>
            <p className={c.when}>Write when {s.when.charAt(0).toLowerCase() + s.when.slice(1)}</p>
            <div className={c.meta}>
              <p><span>Who signs</span>{s.signs}</p>
              <p><span>Doors we use, in order</span></p>
              <ol>{s.doors.map((d) => <li key={d}><DoorArt kind={d} />{DOOR_WORDS[d]}</li>)}</ol>
            </div>
          </div>
          <div className={c.rows}>
            <p className={c.cap}>Would be on this card<Example /></p>
            <ul>{s.rows.map((r) => <li key={r.who}><b>{r.who}</b><span>{r.what}</span><span className={c.to}>{r.to}</span></li>)}</ul>
          </div>
        </article>
      ))}
    </div>
  );
}
