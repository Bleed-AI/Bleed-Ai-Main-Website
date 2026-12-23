"use client";

import { useState } from "react";

/** Three clients on video. Each quote is what the person says in that video, without the ums. The player loads only when someone presses play. */
const VIDEOS = [
  { id: "ze3G9OwQcUg", img: "martijn", len: "3:40", name: "Martijn Versteeg", role: "Group Effort", big: true, quote: "I've quite some experience working with remote partners, and I think communication and speed is super relevant, and those are really good with Bleed." },
  { id: "8sIZ_i7SsRk", img: "alberto", len: "1:11", name: "Alberto Castiel", role: "Minute Call", quote: "I appreciate how pragmatic the advice was. We just jumped on my email account and campaigns and made the fixes that needed to be done." },
  { id: "zYmFS6kOFsY", img: "ahmad", len: "1:07", name: "Ahmad Jabbir", role: "TEDx Speaker & Coach", quote: "He literally showed me and gave me a lot of practical tips, and went above and beyond in every single segment of the journey to make sure that my spam rate is reduced." },
];

export default function VideoProof() {
  const [on, setOn] = useState<string | null>(null);
  return (
    <div className="hm-videos">
      {VIDEOS.map((v, i) => (
        <figure key={v.id} className={`pp-sheet hm-video rv ${v.big ? "is-lead" : ""}`} style={{ "--rot": `${[-0.4, 0.6, -0.5][i]}deg`, "--d": `${i * 90}ms` } as React.CSSProperties}>
          {on === v.id ? (
            <div className="hm-thumb"><iframe ref={(el) => el?.focus()} src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`} title={`${v.name} on working with BleedAI`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /></div>
          ) : (
            <button type="button" className="hm-who" onClick={() => setOn(v.id)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <span className="hm-face"><img src={`/images/home/client-${v.img}.webp`} alt={`${v.name} testimonial`} width={260} height={260} loading="lazy" /><span className="hm-play" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M7.6 4.6C7.4 9.5 7.5 14.6 7.8 19.5 12 17.3 16 14.7 19.8 11.9 15.9 9.2 11.9 6.8 7.6 4.6Z" /></svg></span></span>
              <span className="hm-id"><b>{v.name}</b>{v.role}<u>Watch, {v.len}</u></span>
            </button>
          )}
          {v.big && <p className="hm-lead-q">&ldquo;I <span>don&apos;t need to worry</span> about anything, and you actually challenge me.&rdquo;</p>}
          <blockquote>&ldquo;{v.quote}&rdquo;</blockquote>
        </figure>
      ))}
    </div>
  );
}
