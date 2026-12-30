"use client";
import { useSeen } from "./useSeen";

/** Month one on a wall calendar. Black is ours, the red pen is what we need from you. A normal month, days can move. */
type Note = { at: number; span: number; t: string; end?: boolean };
type Bar = { a: number; b: number; t: string; k: "ink" | "warm" | "red" };
const WEEKS: { you?: Note; bars: Bar[]; more?: Note }[] = [
  { you: { at: 1, span: 2, t: "One call, 30 minutes" }, more: { at: 4, span: 2, t: "Yes or no to the names", end: true }, bars: [{ a: 1, b: 5, t: "We build the list and throw companies out", k: "ink" }, { a: 2, b: 5, t: "New inboxes warm up", k: "warm" }] },
  { you: { at: 4, span: 2, t: "Yes or no to the emails", end: true }, bars: [{ a: 1, b: 5, t: "LinkedIn invitations start", k: "ink" }, { a: 1, b: 5, t: "Still warming up", k: "warm" }] },
  { bars: [{ a: 1, b: 5, t: "LinkedIn goes on", k: "ink" }, { a: 1, b: 5, t: "First emails go out, replies get answered", k: "red" }] },
  { you: { at: 1, span: 2, t: "Take any calls" }, more: { at: 4, span: 2, t: "Read the results with us", end: true }, bars: [{ a: 1, b: 5, t: "LinkedIn", k: "ink" }, { a: 1, b: 5, t: "Emails and replies", k: "red" }] },
];
export default function FirstMonth() {
  const { ref, seen } = useSeen<HTMLDivElement>(0.3);
  const note = (n: Note) => (
    <p className={`you ${n.end ? "is-end" : ""}`} style={{ gridColumn: `${n.at} / span ${n.span}` }}>{n.t}
      <svg viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true"><path pathLength={1} vectorEffect="none" d="M28 12C90 0 196 4 195 30 194 56 8 60 5 32 3 8 100 1 172 11" /></svg></p>
  );
  return (
    <div ref={ref} className={`ox-cal ${seen ? "on" : ""}`}>
      <div className="ox-caltop"><b>Month one</b><span><i />What we need from you</span></div>
      <ol>
        {WEEKS.map((w, i) => (
          <li key={i} style={{ "--w": i } as React.CSSProperties}>
            <h3>Week {i + 1}</h3>
            <div className={`wk ${w.more ? "is-two" : ""} ${w.you ? "" : "is-none"}`}>
              {[1, 2, 3, 4, 5].map((d) => <i key={d} style={{ gridColumn: d }} aria-hidden="true">{["M", "T", "W", "T", "F"][d - 1]}</i>)}
              {w.you && note(w.you)}{w.more && note(w.more)}
              {w.bars.map((b, k) => <span key={b.t} className={`bar is-${b.k}`} style={{ gridColumn: `${b.a} / ${b.b + 1}`, gridRow: k + 3 }}>{b.t}</span>)}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
