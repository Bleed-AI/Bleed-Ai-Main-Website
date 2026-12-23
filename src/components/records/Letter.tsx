import { Door } from "./Door";
import type { By } from "./industry";
import c from "./Letter.module.css";

/** A slip of paper with an email on it: who gets it, how it reaches them and what it says. */
export default function Letter({ m, className = "" }: { m: { to: string; by?: By; line: string }; className?: string }) {
  return (
    <div className={`${c.slip} ${className}`}>
      <p className={c.to}><span>To</span> {m.to}{m.by && <span className={c.by}><Door kind={m.by} /></span>}</p>
      <p className={c.line}>{m.line}</p>
    </div>
  );
}
