"use client";

import { useState, type CSSProperties } from "react";
import DATA from "./answer-board.json";
import c from "./AnswerBoard.module.css";

/** Five of our 20 buyer questions, 20 answers each: one slip is an answer, one line is a company it named, red is the company named most.
    Counted from the same answers as /blog/ai-search-citation-study-2026/. */
type Job = { job: string; top: number; names: number; ask: string; g: number[][][] };
const JOBS = DATA as unknown as Job[];
const AI = [["ChatGPT", "chatgpt"], ["Claude", "claude"], ["Perplexity", "perplexity"], ["Google AI", "google"]] as const;
const DAYS = ["3 Nov", "11 Nov", "2 Dec", "7 Dec", "Again"];
const LONG = [92, 70, 84, 61, 96, 76, 58, 88, 66, 80];

export default function AnswerBoard() {
  const [on, setOn] = useState(0);
  const [moved, setMoved] = useState(false);
  const j = JOBS[on];
  return (
    <figure className={c.fig}>
      <div className={c.side}>
        <p className={c.say}>We asked four assistants who to hire for</p>
        <div className={c.jobs} role="group" aria-label="Pick a job">
          {JOBS.map((x, i) => <button key={x.job} type="button" aria-pressed={i === on} onClick={() => { setOn(i); setMoved(true); }}><span>{x.job}</span><b>{x.top}<span className="sr-only"> of 20 answers</span></b></button>)}
        </div>
        <div className={c.score} aria-live="polite">
          <p className={c.big}>{j.top}<small> of 20</small></p>
          <p className={c.line}>answers named the same company. {j.names} different names came up in all 20.</p>
          <p className={c.read}>{j.top >= 13 ? "One company has this question. If you sold this, we would go narrower, to a trade or a city." : j.top >= 10 ? "One name is ahead, and half the answers leave it out." : "No company has this question yet."}</p>
        </div>
      </div>
      <div className={`${c.sheet} rv`} data-moved={moved || undefined}>
        <table key={on} className={c.table}>
          <caption className="sr-only">Companies named in each answer to &ldquo;{j.ask}&rdquo;</caption>
          <thead><tr><th scope="col"><span className="sr-only">Day</span></th>{AI.map(([name, file]) => (
            <th scope="col" key={file}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/brand/${file}.png`} alt="" width={26} height={26} /><span>{name}</span>
            </th>))}</tr></thead>
          <tbody>{j.g.map((row, r) => (
            <tr key={r}><th scope="row">{r === 4 && <span className="sr-only">7 Dec, </span>}{DAYS[r]}</th>{row.map(([n, top], k) => (
              <td key={k}><span className={`${c.slip} ${n ? "" : c.none}`} style={{ "--w": `${(r * 4 + k) * 22}ms`, "--t": `${[-0.9, 0.7, -0.4, 1.1, 0.3][(r * 3 + k) % 5]}deg` } as CSSProperties}>
                {n ? Array.from({ length: n }, (_, i) => <i key={i} aria-hidden="true" className={i === 0 && top ? c.top : undefined} style={{ width: `${LONG[(i * 3 + r + k) % 10]}%` }} />) : <em>no one</em>}
                <span className="sr-only">{n ? `${n} companies${top ? ", the most named one among them" : ""}` : "no company named"}</span>
              </span></td>
            ))}</tr>
          ))}</tbody>
        </table>
      </div>
      <figcaption className={`${c.src} sv-src`}>Our own reading, 3 November to 7 December 2026. One slip is one answer, one line is one company it named, and red is the one named most.</figcaption>
    </figure>
  );
}
