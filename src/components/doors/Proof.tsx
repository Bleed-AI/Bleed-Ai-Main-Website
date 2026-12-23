"use client";

import { useState } from "react";
import p from "./Proof.module.css";

/** Client videos as photo prints that play in place, and the two review scores with their links. */
const VIDEOS = [
  { id: "ze3G9OwQcUg", name: "Martijn Versteeg", role: "Group Effort", quote: "Over 100 opportunities in December alone. The targeting was precise - these were real companies that matched our ICP exactly." },
  { id: "8sIZ_i7SsRk", name: "Alberto Castiel", role: "Minute Call", quote: "The email deliverability setup alone was worth it - we were hitting spam before Bleed AI rebuilt our infrastructure. Night and day difference." },
  { id: "zYmFS6kOFsY", name: "Ahmad Jabbir", role: "TEDx Speaker & Coach", quote: "From a 40% spam rate to near-zero. The technical understanding Taha brings to cold email is genuinely unlike any other agency I've used." },
];

const Print = ({ v }: { v: (typeof VIDEOS)[number] }) => {
  const [play, setPlay] = useState(false);
  return (
    <li className={`${p.item} rv`}>
      <div className={`${p.print} ${play ? p.playing : ""}`}>
        {play ? (
          <iframe src={`https://www.youtube.com/embed/${v.id}?autoplay=1&rel=0`} title={`${v.name} talks about working with Bleed AI`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        ) : (
          <a href={`https://www.youtube.com/watch?v=${v.id}`} className={p.open} aria-label={`Play the video: ${v.name}, ${v.role}`} onClick={(e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); setPlay(true); }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://img.youtube.com/vi/${v.id}/maxresdefault.jpg`} alt="" width={1280} height={720} loading="lazy" decoding="async" />
            <span className={p.play} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4.500C12 7 16 9.300 20 12C15.500 15 11.500 17.300 7 19.500C6.500 14 6.500 9.500 7 4.500Z" /></svg></span>
          </a>
        )}
      </div>
      <figure className={p.said}>
        <blockquote>&ldquo;{v.quote}&rdquo;</blockquote>
        <figcaption><b>{v.name}</b>, {v.role}</figcaption>
      </figure>
    </li>
  );
};

export function VideoPrints() {
  return <ul className={p.row}>{VIDEOS.map((v) => <Print key={v.id} v={v} />)}</ul>;
}

const SCORES = [
  { n: "5.0", where: "Clutch", count: "5 reviews", href: "https://clutch.co/profile/bleed-ai" },
  { n: "4.9", where: "Upwork", count: "70 reviews", href: "https://www.upwork.com/freelancers/~01205b53aeda887582" },
];

export function Scores() {
  return (
    <ul className={p.scores}>
      {SCORES.map((s) => (
        <li key={s.where}>
          <a href={s.href} target="_blank" rel="noopener noreferrer">
            <b>{s.n}</b>
            <span><u>{s.where}</u>{s.count}<span className="sr-only"> (opens in a new tab)</span></span>
          </a>
        </li>
      ))}
    </ul>
  );
}
