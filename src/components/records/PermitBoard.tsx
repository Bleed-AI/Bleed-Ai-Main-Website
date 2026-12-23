import { Example, Stamp } from "@/components/paper";
import Letter from "./Letter";
import type { Moment } from "./industry";
import c from "./PermitBoard.module.css";

/** Three public papers pinned to a board. Pick one and it comes to the front with its letter underneath. Works without JavaScript. */
export default function PermitBoard({ items }: { items: Moment[] }) {
  return (
    <fieldset className={`${c.set} rv`}>
      <legend className="sr-only">Three public papers, pick one to read the letter</legend>
      <div className={c.board}>
        {items.map((m, i) => (
          <label key={m.form} className={c.permit} data-n={i}>
            <input type="radio" name="permit" data-i={i} defaultChecked={i === 0} aria-label={`${m.form}, ${m.who}`} />
            <span className={c.pin} aria-hidden="true" />
            <span className={c.top}><b>{m.form}</b><Example /></span>
            <span className={c.box}><i>Work</i>{m.what}</span>
            <span className={c.box}><i>Who</i>{m.who}</span>
            <span className={c.box}><i>Decided</i>{m.when}</span>
            <span className={c.stamp}><Stamp>{m.status}</Stamp></span>
          </label>
        ))}
      </div>
      <div className={c.panes}>
        {items.map((m, i) => <div key={m.form} className={c.pane} data-p={i}><Letter m={m} className={c.note} /></div>)}
      </div>
      <p className={c.hint}>Pick another paper to read its letter.</p>
    </fieldset>
  );
}
