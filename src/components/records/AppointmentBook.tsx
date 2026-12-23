import Letter from "./Letter";
import type { Moment } from "./industry";
import c from "./AppointmentBook.module.css";

/** An open appointment book. The left page is one week of news, the right page is the email for the day you pick. Days without news stay empty. Works without JavaScript. */
export default function AppointmentBook({ items }: { items: Moment[] }) {
  return (
    <fieldset className={`${c.book} rv`}>
      <legend className="sr-only">One week of news, pick a day to read the email</legend>
      <div className={c.left}>
        <p className={c.head}><span><b>This week</b> pick a day</span></p>
        {items.map((m, i) =>
          m.line ? (
            <label key={m.when} className={c.row}>
              <input type="radio" name="book-day" data-i={i} defaultChecked={i === 0} />
              <span className={c.day}>{m.when}</span>
              <span className={c.what}><span className={c.hl}><b>{m.who}</b> {m.what}</span></span>
            </label>
          ) : (
            <p key={m.when} className={`${c.row} ${c.empty}`}><span className={c.day}>{m.when}</span><span className={c.what}>{m.what}</span></p>
          ))}
      </div>
      <div className={c.right}>
        <span className={c.ribbon} aria-hidden="true" />
        <p className={c.head}><b>What goes out that day</b></p>
        <div className={c.panes}>
          {items.map((m, i) => m.line ? <div key={m.when} className={c.pane} data-p={i}><Letter m={m} className={c.note} /></div> : null)}
        </div>
        <span className={c.rules} aria-hidden="true" />
      </div>
    </fieldset>
  );
}
