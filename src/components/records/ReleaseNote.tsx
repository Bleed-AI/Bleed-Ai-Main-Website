import type { CSSProperties } from "react";
import { Example } from "@/components/paper";
import Letter from "./Letter";
import type { Moment } from "./industry";
import c from "./ReleaseNote.module.css";

/** A page of release notes read with a red pen: what each line says about the company, and the letter it leads to. */
export default function ReleaseNote({ items }: { items: Moment[] }) {
  return (
    <div className={`${c.page} rv`}>
      <span className={c.sheet} aria-hidden="true" />
      <p className={c.head}><b>Release notes, version 4.0</b><Example /></p>
      <p className={c.side}>What we read in it</p>
      {items.map((m, i) => (
        <div key={m.who} className={`${c.item} ${m.line ? "" : c.quiet}`} style={{ "--d": `${350 + i * 260}ms` } as CSSProperties}>
          <p className={c.log}><span>{m.when}</span><span className={c.pen}>{m.who}</span></p>
          <div className={c.note}>
            <p className={c.means}>{m.what}</p>
            {m.line && <Letter m={m} />}
          </div>
        </div>
      ))}
    </div>
  );
}
