import { Example, Stamp } from "@/components/paper";
import Letter from "./Letter";
import type { Moment } from "./industry";
import c from "./DeadlinePad.module.css";

/** A tear-off calendar counting down to a deadline. Pick a day and the pages before it come off. Works without JavaScript. */
export default function DeadlinePad({ items }: { items: Moment[] }) {
  return (
    <fieldset className={`${c.set} rv`}>
      <legend className="sr-only">Days until the rule applies, pick one to see what we do</legend>
      <div className={c.pad}>
        <span className={c.bar} aria-hidden="true"><i /><i /></span>
        <div className={c.pages}>
          {items.map((m, i) => (
            <div key={m.when} className={c.page} data-p={i}>
              <p className={c.cap}>Days until the rule applies<Example /></p>
              <p className={c.num}>{m.when}</p>
              <p className={c.what}><b>{m.who}.</b> {m.what}</p>
              <span className={c.stamp}><Stamp>{m.status}</Stamp></span>
            </div>
          ))}
          <div className={`${c.page} ${c.old}`} aria-hidden="true"><p className={c.cap}>Days until the rule applies</p><p className={c.num}>91</p></div>
        </div>
      </div>
      <div className={c.tabs}>
        {items.map((m, i) => <label key={m.when}><input type="radio" name="pad-day" data-i={i} defaultChecked={i === 0} /><span>{m.when} days</span></label>)}
      </div>
      <div className={c.notes}>
        {items.map((m, i) => <div key={m.when} className={c.note} data-l={i}><Letter m={m} /></div>)}
      </div>
    </fieldset>
  );
}
