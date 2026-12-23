"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import c from "./CutSheet.module.css";

/**
 * One long sheet with five pieces on it. The scissors run along the line once by themselves; after that the visitor holds
 * them. Without scripts the sheet lies there already cut.
 */
function Play() {
  return <svg viewBox="0 0 20 20"><path d="M5.6 3.4C9.4 5.6 13.2 7.8 16.6 10.2 13 12.4 9.5 14.6 5.4 16.7 5.8 12.3 5.4 7.8 5.6 3.4Z" /></svg>;
}
type Piece = { kind: string; date: string; status: ReactNode; mini: ReactNode };
const PIECES: Piece[] = [
  { kind: "An article", date: "31 October", status: <a href="/blog/cold-email-length-microsoft-spam/">Live on our site</a>,
    mini: <span className={c.page}><b>How Long Should a Cold Email Be? We Found a Cliff at Microsoft</b><i /><i /><i /><i /></span> },
  { kind: "A carousel, 7 slides", date: "2 November", status: "Published on LinkedIn",
    mini: <span className={c.fan}><i /><i /><b><span>Your cold email is probably <em>too long</em> for Outlook.</span></b></span> },
  { kind: "A chart video, 25 seconds", date: "16 November", status: <>Made, not posted yet<br /><a href="/services/video/">Watch it</a></>,
    mini: <span className={c.chart}>{[85.2, 89.8, 55.9, 9.5, 3.1].map((v) => <i key={v} style={{ "--v": `${v}%` } as CSSProperties} />)}<Play /></span> },
  { kind: "A words-only video, 23 seconds", date: "16 November", status: "Made, not posted yet",
    mini: <span className={c.words}><b>89.8%</b>into the Outlook inbox at 58 words<Play /></span> },
  { kind: "5 slides from the chart video", date: "16 November", status: "Made, not posted yet",
    mini: <span className={c.slides}><i /><i /><i /><i /><b><span>Stay under <em>77 words</em>.</span></b></span> },
];

export default function CutSheet() {
  const [at, setAt] = useState<number | null>(null); // null until the visitor takes the scissors
  const cut = at ?? 100, loose = (i: number) => cut >= (i + 1) * 20 - 3, n = PIECES.filter((_, i) => loose(i)).length;
  return (
    <figure className={`${c.fig} rv`} data-held={at !== null || undefined} style={{ "--at": cut, "--shut": cut % 10 ? "14deg" : "0deg" } as CSSProperties}>
      <div className={c.head}>
        <p className={c.big}>One test</p>
        <p>1 September 2026. We sent emails of six lengths to 84 test inboxes. At 58 words, 89.8% landed in the inbox at Microsoft.</p>
      </div>
      <div className={c.lane}>
        <input id="scissors" type="range" min={0} max={100} step={5} value={cut} onChange={(e) => setAt(+e.target.value)} aria-label="Cut the sheet into pieces" aria-valuetext={`${n} of 5 pieces cut`} />
        <span className={c.run} aria-hidden="true">
          <span className={c.sc}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={c.under} src="/images/paper/scissor-under.webp" alt="" width={420} height={322} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={c.top} src="/images/paper/scissor-top.webp" alt="" width={420} height={322} />
          </span>
        </span>
      </div>
      <ol className={c.pieces}>
        {PIECES.map((p, i) => (
          <li key={p.kind} data-on={at !== null && !loose(i) ? "sheet" : undefined} style={{ "--i": i, "--y": `${[30, 52, 24, 46, 34][i]}px`, "--r": `${[-2.2, 1.6, -1.1, 2.4, -1.7][i]}deg`, "--x": `${[-5, 5, -3, 6, -4][i]}px` } as CSSProperties}>
            <span className={c.mini} aria-hidden="true">{p.mini}</span>
            <span className={c.say}><b>{p.kind}</b><span>{p.date}</span><span>{p.status}</span></span>
          </li>
        ))}
      </ol>
      <figcaption className={`sv-src ${c.cap}`}><span className={c.hint}>Take the scissors and cut it again. </span>All five are ours, made in 2026 from that one test.</figcaption>
    </figure>
  );
}
