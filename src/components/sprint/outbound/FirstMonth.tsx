"use client";
import { useSeen } from "./useSeen";

/** Thirty days on a paper ruler, two lanes. A plan of a normal month, not a promise of dates. */
const WE = [
  { a: 1, b: 3, t: "Learn who your best customers are" },
  { a: 2, b: 15, t: "New domains and inboxes warm up", quiet: true },
  { a: 3, b: 9, t: "Build the list, throw companies out" },
  { a: 9, b: 14, t: "Write the emails" },
  { a: 7, b: 30, t: "LinkedIn requests go out" },
  { a: 15, b: 30, t: "Emails go out, replies get answered", red: true },
];
const YOU = [
  { a: 1, b: 2, t: "One call, 30 minutes" },
  { a: 5, b: 6, t: "Yes or no to the names and the LinkedIn note" },
  { a: 13, b: 14, t: "Yes or no to the emails" },
  { a: 17, b: 28, t: "Take the calls" },
  { a: 29, b: 30, t: "Read the results with us" },
];
export default function FirstMonth() {
  const { ref, seen } = useSeen<HTMLDivElement>(0.3);
  const lane = (name: string, rows: { a: number; b: number; t: string; quiet?: boolean; red?: boolean }[], cls: string) => (
    <div className={`ox-lane ${cls}`}>
      <h3>{name}</h3>
      <ol>{rows.map((r, i) => (
        <li key={r.t} className={`${r.quiet ? "is-quiet" : ""} ${r.red ? "is-red" : ""}`} style={{ "--a": r.a, "--b": r.b + 1, "--i": i, "--end": r.a > 18 ? 1 : 0 } as React.CSSProperties} data-late={r.a > 18 ? "" : undefined}>
          <span className="bar" /><b>{r.t}</b><em>{r.b - r.a <= 1 ? `Day ${r.a}` : `Day ${r.a} to ${r.b}`}</em>
        </li>))}
      </ol>
    </div>
  );
  return (
    <div ref={ref} className={`ox-month pp-sheet ${seen ? "on" : ""}`}>
      <div className="ox-ruler" aria-hidden="true">{Array.from({ length: 30 }, (_, i) => <i key={i} className={(i + 1) % 5 === 0 || i === 0 ? "big" : ""}>{(i + 1) % 5 === 0 || i === 0 ? i + 1 : ""}</i>)}</div>
      {lane("We do", WE, "is-we")}
      {lane("You do", YOU, "is-you")}
    </div>
  );
}
