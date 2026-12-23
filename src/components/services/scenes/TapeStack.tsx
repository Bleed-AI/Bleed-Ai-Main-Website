import type { CSSProperties } from "react";
import c from "./TapeStack.module.css";

/** Published videos as a pile of tapes on their side, title on the spine. */
const TAPES: [day: string, title: string][] = [
  ["10 December", "Guessed email addresses: more than a third bounced"],
  ["5 December", "It follows the person they point you to"],
  ["3 December", "Same 60 companies, three databases, three different answers"],
  ["28 November", "Sure, it sends. Unsure, it asks."],
];

export default function TapeStack() {
  return (
    <ol className={c.pile}>
      {TAPES.map(([day, title], i) => (
        <li key={title} className={`${c.tape} rv`} style={{ "--x": `${[3, 0, 5, 1.5][i]}%`, "--r": `${[-1.1, 0.5, -0.3, 0][i]}deg`, "--d": `${(TAPES.length - 1 - i) * 110}ms` } as CSSProperties}>
          <span className={c.label}><b>{title}</b><time>{day} 2026</time></span>
        </li>
      ))}
    </ol>
  );
}
