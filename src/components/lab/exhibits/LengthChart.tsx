import { LENGTHS } from "./data";
import "./exhibits.css";
/** The chart of our article on email length: the cliff at Microsoft. REAL, test of 1 September 2026. */
export default function LengthChart({ title = "Shorter emails got in. At 84 words, Microsoft shut the door." }: { title?: string }) {
  return (
    <div className="x xg" role="img" aria-label={`Share of test emails that reached the Microsoft inbox: ${LENGTHS.map((l) => `${l.words} words ${l.ms}%`).join(", ")}.`}>
      <b className="xg-t">{title}</b>
      <div className="xg-bars" aria-hidden="true">{LENGTHS.map((l) => <div key={l.words}><span>{l.ms ? `${l.ms < 10 ? l.ms : Math.round(l.ms)}%` : "0"}</span><i style={{ height: `${Math.max(l.ms, 0.8)}%` }} className={l.ms < 10 ? "is-out" : ""} /><small>{l.words}</small></div>)}</div>
      <p>Words in the email, and the share that reached the Microsoft inbox. 58 and 77 had little or nothing for sale.</p>
    </div>
  );
}
