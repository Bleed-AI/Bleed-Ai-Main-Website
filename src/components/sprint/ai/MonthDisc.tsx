"use client";
// The month as a paper disc you turn: four jobs, then the count again. All four panels are in the HTML.
import { useState } from "react";
import type { ReactNode } from "react";

export type Job = { key: string; name: string; title: string; line: ReactNode; show: ReactNode };
const NEXT = ["Next, write", "Next, fix", "Next, ask", "Next month, check again"];

export default function MonthDisc({ jobs, months }: { jobs: Job[]; months: { did: string; see: string }[] }) {
  const [turn, setTurn] = useState(0);
  const at = turn % 4, month = Math.floor(turn / 4) + 1;
  const to = (k: number) => setTurn((t) => { const d = (k - (t % 4) + 4) % 4; return t + d; });
  return (
    <>
    <div className="av-month">
      <div className="av-discbox">
        <div className="av-disc" style={{ rotate: `${turn * -90}deg` }}>
          <svg viewBox="0 0 400 400" aria-hidden="true">
            <path d="M58 58 342 342M342 58 58 342" />
            <circle cx="200" cy="200" r="186" />
            {jobs.map((j, k) => (
              <text key={j.key} x={[322, 200, 78, 200][k]} y={[209, 341, 209, 77][k]} textAnchor="middle" style={{ rotate: `${turn * 90}deg` }} data-on={k === at || undefined}>{j.name}</text>
            ))}
          </svg>
        </div>
        <div className="av-hub"><span>Month</span><b>{month}</b></div>
        <span className="av-point" aria-hidden="true" />
      </div>
      <div className="av-jobs">
        <div className="av-tabs" role="group" aria-label="The four jobs of a month">
          {jobs.map((j, k) => <button key={j.key} type="button" aria-pressed={k === at} onClick={() => to(k)}>{j.name}</button>)}
        </div>
        <div className="av-panels">
          {jobs.map((j, k) => (
            <div key={j.key} className="av-panel" data-on={k === at}>
              <div className="av-panel-t"><h3 className="pp-h3">{j.title}</h3><p>{j.line}</p></div>
              <div className="av-show">{j.show}</div>
            </div>
          ))}
        </div>
        <button type="button" className="pp-btn is-plain is-small av-next" onClick={() => setTurn((t) => t + 1)}>{NEXT[at]}</button>
      </div>
    </div>
    <ol className="av-first" aria-label="The first three months">
      {months.map((m, k) => (
        <li key={m.did} data-on={k + 1 === Math.min(month, 3)}><h3>Month {k + 1}</h3><p>{m.did}</p><p className="av-see">{m.see}</p></li>
      ))}
    </ol>
    </>
  );
}
