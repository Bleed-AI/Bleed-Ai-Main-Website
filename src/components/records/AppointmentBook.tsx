import { Example } from "@/components/paper";
import Letter from "./Letter";
import type { Moment } from "./industry";
import c from "./AppointmentBook.module.css";

/** An open appointment book. The left page is one week of news, the right page is the letter for the day you pick. Works without JavaScript. */
export default function AppointmentBook({ items }: { items: Moment[] }) {
  return (
    <fieldset className={`${c.book} rv`}>
      <legend className="sr-only">One week of news, pick a day to read the letter</legend>
      <div className={c.left}>
        <p className={c.head}><span><b>This week</b> pick a day</span><Example /></p>
        {items.map((m, i) => (
          <label key={m.when} className={c.row}>
            <input type="radio" name="book-day" data-i={i} defaultChecked={i === 0} />
            <span className={c.day}>{m.when}</span>
            <span className={c.what}><span className={c.hl}><b>{m.who}</b> {m.what}</span></span>
          </label>
        ))}
      </div>
      <div className={c.right}>
        <span className={c.ribbon} aria-hidden="true" />
        <p className={c.head}><b>What we&apos;d write that day</b></p>
        <div className={c.panes}>
          {items.map((m, i) => <div key={m.when} className={c.pane} data-p={i}><Letter m={m} className={c.note} /></div>)}
        </div>
        <span className={c.rules} aria-hidden="true" />
      </div>
    </fieldset>
  );
}
