"use client";

import { useState } from "react";
import p from "./Proof.module.css";

/** What clients said, each on the thing it was said on: a video, a message, a review. And the two review scores with links. */
const CLUTCH = "https://clutch.co/profile/bleed-ai";
const UPWORK = "https://www.upwork.com/freelancers/~01205b53aeda887582";
type Video = { id: string; face: string; name: string; role: string; quote: string };

function ClientVideo({ v, small }: { v: Video; small?: boolean }) {
  const [play, setPlay] = useState(false);
  return (
    <figure className={`${p.video} ${small ? p.small : ""} rv`}>
      <div className={p.screen}>
        {play ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`} title={`${v.name} on working with Bleed AI`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        ) : (
          <a href={`https://www.youtube.com/watch?v=${v.id}`} onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); setPlay(true); }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <span className={p.photo}><img src={`/images/home/client-${v.face}.webp`} alt="" width={260} height={260} loading="lazy" /></span>
            <span className={p.play} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4.500C12 7 16 9.300 20 12C15.500 15 11.500 17.300 7 19.500C6.500 14 6.500 9.500 7 4.500Z" /></svg></span>
            <span className={p.who}><b>{v.name}</b><span>{v.role}. Play the video</span></span>
          </a>
        )}
      </div>
      <blockquote>&ldquo;{v.quote}&rdquo;</blockquote>
      <figcaption>{v.name}, in the video</figcaption>
    </figure>
  );
}

export const MartijnVideo = () => <ClientVideo v={{ id: "ze3G9OwQcUg", face: "martijn", name: "Martijn Versteeg", role: "Group Effort", quote: "I think communication and speed is super relevant, and those are really good with Bleed." }} />;
export const AlbertoVideo = () => <ClientVideo small v={{ id: "8sIZ_i7SsRk", face: "alberto", name: "Alberto Castiel", role: "Minute Call", quote: "I appreciate how pragmatic the advice was. We just jumped on my email account and campaigns and made the fixes that needed to be done." }} />;

export function SpeightsMessage() {
  return (
    <figure className={`${p.message} rv`}>
      <blockquote>&ldquo;Great job on the emails boss. I have a letter of intent coming from a big player!&rdquo;</blockquote>
      <figcaption>John Speights, JAMS Media, in a message</figcaption>
    </figure>
  );
}

export function JabbirReview({ plain = false }: { plain?: boolean }) {
  return (
    <figure className={plain ? p.line : `${p.review} rv`}>
      <blockquote>&ldquo;They went above and beyond.&rdquo;</blockquote>
      <figcaption>Ahmad Jabbir, TEDx Speaker &amp; Coach, in his <a href={CLUTCH} target="_blank" rel="noopener noreferrer" className="pp-link">Clutch review</a></figcaption>
    </figure>
  );
}

const SCORES = [
  { n: "5.0", where: "Clutch", count: "5 reviews", href: CLUTCH },
  { n: "4.9", where: "Upwork", count: "70 reviews of Taha's work", href: UPWORK },
  { n: "Top 2026", where: "TechReviewer", count: "Digital marketing agencies", href: "https://techreviewer.co/companies/bleed-ai" },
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
