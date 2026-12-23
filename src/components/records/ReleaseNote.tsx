import type { CSSProperties } from "react";
import Letter from "./Letter";
import type { Moment, Release } from "./industry";
import c from "./ReleaseNote.module.css";

/** A page of release notes read with a red pen. The dull lines stay grey, the marked ones carry the number of the email next to the page. */
export default function ReleaseNote({ log, items }: { log: Release[]; items: Moment[] }) {
  return (
    <div className={`${c.page} rv`}>
      <div className={c.sheet}>
        <p className={c.title}>Release notes</p>
        {log.map((r) => (
          <div key={r.version} className={c.release}>
            <p className={c.version}><b>{r.version}</b> {r.when}</p>
            <ul>
              {r.lines.map((l) => (
                <li key={l.text} className={l.mark ? c.hit : undefined}>
                  <span className={c.tag}>{l.tag}</span>
                  <span><span className={c.text}>{l.text}</span>{l.mark ? <i className={c.no}>{l.mark}</i> : null}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <ol className={c.notes}>
        {items.map((m, i) => (
          <li key={m.who} style={{ "--d": `${250 + i * 200}ms` } as CSSProperties}>
            <p className={c.means}><i className={c.no}>{i + 1}</i>{m.what}</p>
            <Letter m={m} />
          </li>
        ))}
      </ol>
    </div>
  );
}
