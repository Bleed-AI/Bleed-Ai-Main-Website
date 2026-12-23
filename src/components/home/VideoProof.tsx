"use client";

import { useState } from "react";

/** Three clients on video. Each quote is what the person says in that video, without the ums. The covers are our own copies, the player loads only when someone presses play. */
const VIDEOS = [
  { id: "ze3G9OwQcUg", name: "Martijn Versteeg", role: "Group Effort", quote: "Communication and speed is super relevant, and those are really good with Bleed. And what I found is I don't need to worry about anything." },
  { id: "8sIZ_i7SsRk", name: "Alberto Castiel", role: "Minute Call", quote: "I appreciate how pragmatic the advice was. We just jumped on my email account and campaigns and made the fixes that needed to be done." },
  { id: "zYmFS6kOFsY", name: "Ahmad Jabbir", role: "TEDx Speaker & Coach", quote: "He literally showed me and gave me a lot of practical tips, and went above and beyond in every single segment of the journey to make sure that my spam rate is reduced." },
];

export default function VideoProof() {
  const [on, setOn] = useState<string | null>(null);
  return (
    <div className="hm-videos">
      {VIDEOS.map((v, i) => (
        <figure key={v.id} className="pp-sheet hm-video rv" style={{ "--rot": `${[-0.7, 0.5, -0.4][i]}deg`, "--d": `${i * 90}ms` } as React.CSSProperties}>
          <span className="pp-tape" aria-hidden="true" />
          <div className="hm-thumb">
            {on === v.id ? (
              <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`} title={`${v.name} on working with BleedAI`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
            ) : (
              <button type="button" onClick={() => setOn(v.id)} aria-label={`Play the video from ${v.name}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/home/video-${v.id.toLowerCase()}.webp`} alt={`${v.name} testimonial`} width={720} height={405} loading="lazy" />
                <span className="hm-play" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><path d="M7.6 4.6C7.4 9.5 7.5 14.6 7.8 19.5 12 17.3 16 14.7 19.8 11.9 15.9 9.2 11.9 6.8 7.6 4.6Z" /></svg></span>
              </button>
            )}
          </div>
          <blockquote>&ldquo;{v.quote}&rdquo;</blockquote>
          <figcaption><b>{v.name}</b>{v.role}</figcaption>
        </figure>
      ))}
    </div>
  );
}
