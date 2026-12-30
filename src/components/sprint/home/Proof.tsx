"use client";

import { useRef, useState } from "react";
import { useScene } from "./kit";

/** Only lines with a row in PROOF-AND-CREDIBILITY.md. Rows listed in pages/home.md section 5. */

/** A client's marketplace listing. OFF until that client says yes (ROUND-2 rule 4). Two readings exist, 72+ and 1: never show steps between them. */
const SHOW_LISTING = false;

const VIDS = [
  { id: "ze3G9OwQcUg", img: "/images/outbound/client-martijn.webp", name: "Martijn Versteeg", co: "Group Effort" },
  { id: "8sIZ_i7SsRk", img: "/images/outbound/client-alberto.webp", name: "Alberto Castiel", co: "Minute Call" },
  { id: "zYmFS6kOFsY", img: "/images/outbound/client-ahmad.webp", name: "Ahmad Jabbir", co: "TEDx speaker" },
];
const NOTES = [
  { pre: "Great job on the emails boss. I have a ", hl: "letter of intent coming from a big player!", post: "", name: "John Speights", co: "JAMS Media" },
  { pre: "Great job, Taha! We can ", hl: "scale easily", post: " with this campaign. You're always great to work with.", name: "Jayanthi Raja", co: "Rebus AI" },
];

function Vid({ v }: { v: (typeof VIDS)[number] }) {
  const [on, setOn] = useState(false);
  return (
    <figure className={`sh-vid ${on ? "is-on" : ""}`}>
      <div>
        {on ? <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`} title={`${v.name} talks about working with us`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /> : (
          <button type="button" onClick={() => setOn(true)} aria-label={`Play the video of ${v.name}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={v.img} alt="" loading="lazy" width={260} height={260} /><span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3l12 7l-12 7Z" /></svg></span>
          </button>
        )}
      </div>
      <figcaption><b>{v.name}</b>{v.co}</figcaption>
    </figure>
  );
}

/** 952 marks, one for each reply. 529 of them turn red. cols x rows is always 952. */
function Marks({ cols, rows, className }: { cols: number; rows: number; className: string }) {
  const cell = (k: number) => `M${Math.floor(k / rows) + 0.14} ${(k % rows) + 0.16}h.7v.66h-.7Z`;
  const all = Array.from({ length: 952 }, (_, k) => k);
  return (
    <svg className={`sh-marks ${className}`} viewBox={`0 0 ${cols} ${rows}`} aria-hidden="true" focusable="false">
      <path d={all.map(cell).join("")} fill="#CFC8B8" />
      <path className="is-hit" d={all.slice(0, 529).map(cell).join("")} fill="#C4161C" />
    </svg>
  );
}

export default function Proof() {
  const ref = useRef<HTMLDivElement>(null);
  const { step } = useScene(ref, [450, 900], { threshold: 0.4 });
  return (
    <section id="results-section" className="pp-sec sh-proof">
      <div className="pp-in">
        <h2 className="pp-h2 sh-big2">What clients say, and what we counted</h2>
        <div className="sh-people">
          <figure className="sh-first">
            <Vid v={VIDS[0]} />
            <blockquote>&ldquo;I think communication and speed is super relevant and those are really good with Bleed.&rdquo;</blockquote>
          </figure>
          {VIDS.slice(1).map((v) => <Vid key={v.id} v={v} />)}
        </div>
        <ul className="sh-notes" aria-label="Messages from clients">
          {NOTES.map((n) => <li key={n.name}><blockquote>&ldquo;{n.pre}<span className="pp-mark">{n.hl}</span>{n.post}&rdquo;</blockquote><p><b>{n.name}</b>{n.co}</p></li>)}
        </ul>
        <div ref={ref} className={`sh-count2 s${step}`}>
          <div><b>529</b><p>of 952 people who wrote back were interested. One email campaign for a software trial, 11,436 people written to.</p></div>
          <div className="sh-marks-w" role="img" aria-label="952 marks, one for each reply. 529 are red: interested."><Marks cols={56} rows={17} className="is-wide" /><Marks cols={34} rows={28} className="is-tall" /></div>
        </div>
        <p className="sh-one">A health software company had picked a plan and stalled. We sent one finished article. It was live on their own blog the next day, and they paid for their first month the day after that. <a className="pp-link" href="/get-recommended-by-ai/">What the AI assistants did with it</a></p>
        {SHOW_LISTING && <p className="sh-one">A software company&apos;s listing on a big marketplace: outside the top 72 to first for one search, five days after our new wording went up.</p>}
      </div>
    </section>
  );
}
