"use client";

import { useEffect, useRef, useState } from "react";
import { TornEdge } from "@/components/paper/Pieces";

/** Our own approved films. Silent on a loop while on screen, the whole film with sound on a press. Files: public/images/sprint-home. */
const F = [
  { id: "circle-back", name: "Let's circle back", line: "Two nice people. Nobody can say no.", s: "0:54" },
  { id: "tap-the-song", name: "Knock a song on your desk", line: "Why nobody gets your homepage.", s: "1:13" },
  { id: "email-credit-score", name: "Your email has a credit score", line: "And three people out of a thousand can ruin it.", s: "0:59" },
];
const P = "/images/sprint-home/";

export default function Films() {
  const root = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [i, setI] = useState(0);
  const [full, setFull] = useState(false);
  const [on, setOn] = useState(false);
  const [still, setStill] = useState(false);
  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.3 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    if (!on) v.pause();
    else if (full || !still) v.play().catch(() => {});
  }, [on, i, full, still]);
  const f = F[i];
  return (
    <section id="films" className="pp-sec is-band pp-tone-red sh-films">
      <TornEdge tone="red" seed={61} />
      <div className="pp-in sh-films-in" ref={root}>
        <div className="sh-reel">
          <div className="sh-frame">
            <video key={f.id + full} ref={vid} src={`${P}${f.id}${full ? "" : "-loop"}.mp4`} poster={`${P}${f.id}.webp`} width={576} height={720} playsInline preload="none" muted={!full} loop={!full} controls={full} aria-label={`Film: ${f.name}`} />
            {!full && <button type="button" className="sh-play" onClick={() => setFull(true)}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3l12 7l-12 7Z" /></svg>Play it with sound</button>}
          </div>
        </div>
        <div className="sh-films-w">
          <h2 className="pp-h2 sh-big2">Nobody forwards a brochure.</h2>
          <p className="pp-sub">So we make films about the world your buyers live in. You approve a script, we draw it, move it and post it. These three are ours.</p>
          <ul>
            {F.map((x, k) => (
              <li key={x.id}><button type="button" aria-pressed={k === i} onClick={() => { setI(k); setFull(false); }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${P}${x.id}.webp`} alt="" width={576} height={720} loading="lazy" />
                <span><b>{x.name}</b>{x.line}</span><i>{x.s}</i>
              </button></li>
            ))}
          </ul>
          <p><a className="pp-link" href="/linkedin-authority/">See what else we make for a founder</a></p>
        </div>
      </div>
      <TornEdge tone="red" side="bottom" seed={64} />
    </section>
  );
}
