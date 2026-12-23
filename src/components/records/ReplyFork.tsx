import type { CSSProperties } from "react";
import { Example } from "@/components/paper";
import c from "./ReplyFork.module.css";

export type Way = { label: string; says: string; next: string };

/** One reply, four possible answers, and what happens after each. */
export default function ReplyFork({ items }: { items: Way[] }) {
  return (
    <div className={c.fork}>
      <div className={`${c.mail} rv`} aria-hidden="true">
        <svg viewBox="0 0 200 150"><path className={c.back} d="M12 34 188 31 190 138 11 141Z" /><path className={c.slip} d="M34 6 166 4 168 96 35 98Z" /><path className={c.txt} d="M52 26H146M52 42H150M52 58H118" /><path className={c.front} d="M12 34 100 98 188 31 190 138 11 141Z" /></svg>
      </div>
      <svg className={c.lines} viewBox="0 0 100 400" preserveAspectRatio="none" aria-hidden="true">{items.map((_, i) => <path key={i} d={`M0 200C52 200 40 ${50 + i * 100} 100 ${50 + i * 100}`} />)}</svg>
      <ol className={c.ways}>
        {items.map((w, i) => (
          <li key={w.label} className="rv" style={{ "--d": `${i * 90}ms` } as CSSProperties}>
            <h3>{w.label}</h3>
            <p className={c.says}>&ldquo;{w.says}&rdquo; <Example /></p>
            <p className={c.next}>{w.next}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
