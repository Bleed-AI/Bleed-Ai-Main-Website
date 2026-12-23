import { DoorArt } from "./Door";
import type { Moment } from "./industry";
import c from "./Letter.module.css";

/** A slip of paper with who gets the letter, which way it goes and the first line of it. */
export default function Letter({ m, className = "" }: { m: Moment; className?: string }) {
  return (
    <div className={`${c.slip} ${className}`}>
      <p className={c.to}><span>To</span> {m.to}{m.by && <span className={c.by}><DoorArt kind={m.by} />{m.by}</span>}</p>
      <p className={c.line}>{m.line}</p>
    </div>
  );
}
