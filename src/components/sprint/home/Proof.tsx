"use client";

import { useRef, useState } from "react";
import { useScene } from "./kit";

/** Only lines with a row in PROOF-AND-CREDIBILITY.md or research D. Rows listed in pages/home.md section 5. */
const VIDS = [
  { id: "ze3G9OwQcUg", img: "/images/outbound/client-martijn.webp", name: "Martijn Versteeg", co: "Group Effort", q: "I think communication and speed is super relevant and those are really good with Bleed." },
  { id: "8sIZ_i7SsRk", img: "/images/outbound/client-alberto.webp", name: "Alberto Castiel", co: "Minute Call" },
  { id: "zYmFS6kOFsY", img: "/images/outbound/client-ahmad.webp", name: "Ahmad Jabbir", co: "TEDx speaker and coach" },
];

function Vid({ v }: { v: (typeof VIDS)[number] }) {
  const [on, setOn] = useState(false);
  return (
    <figure className="sh-vid">
      <div>
        {on ? <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`} title={`${v.name} talks about working with us`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /> : (
          <button type="button" onClick={() => setOn(true)} aria-label={`Play the video of ${v.name}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={v.img} alt="" loading="lazy" /><span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3l12 7l-12 7Z" /></svg></span>
          </button>
        )}
      </div>
      <figcaption>{v.q && <q>{v.q}</q>}<b>{v.name}</b>{v.co}</figcaption>
    </figure>
  );
}

/** One real client, day by day. Sits right after the building, before the example buyer. */
export function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { step } = useScene(ref, [300, 600, 600, 700], { threshold: 0.3 });
  return (
    <section id="one-client" className="pp-sec sh-story">
      <div className="pp-in">
        <h2 className="pp-h2 sh-big2 rv">What one article did in 13 days</h2>
        <div ref={ref} className={`sh-days s${step}`}>
          <h3>A real client, a health software company near Dallas</h3>
          <ol>
            <li><b>Day 1</b><p>They were still deciding. We sent one finished article instead of another email.</p></li>
            <li><b>Day 2</b><p>It was live on their own site, with their edits.</p></li>
            <li><b>Day 3</b><p>They paid for their first month.</p></li>
            <li className="is-last"><b>Day 13</b><p>We asked four AI assistants the question it answers. Before, none named them.</p>
              <div className="sh-tally" role="img" aria-label="Perplexity named them 3 times out of 3, Google AI 2 out of 3, ChatGPT and Claude 0">
                {[["perplexity.png", 3], ["google.png", 2], ["chatgpt.png", 0], ["claude.png", 0]].map(([s, n]) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <span key={s}><img src={`/images/brand/${s}`} alt="" width={22} height={22} />{[0, 1, 2].map((k) => <i key={k} className={k < Number(n) ? "is-hit" : ""} />)}</span>
                ))}
              </div>
            </li>
          </ol>
          <p className="sh-honest">ChatGPT and Claude still don&apos;t, and on their other questions nothing has moved yet. One page moves one question.</p>
        </div>
      </div>
    </section>
  );
}

export default function Proof() {
  const climb = useRef<HTMLDivElement>(null);
  const c = useScene(climb, [500, 260, 260, 260, 260], { threshold: 0.6 });
  const rank = ["72+", "41", "19", "6", "2", "1"][c.step];
  return (
    <section id="results-section" className="pp-sec sh-proof">
      <div className="pp-in">
        <h2 className="pp-h2 sh-big2 rv">And now some people who aren&apos;t made up</h2>
        <div className="sh-nums">
          <figure className="sh-dash">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/sprint-home/campaign-numbers.webp" width={1086} height={148} alt="From the campaign's own dashboard: 11,436 sequences started, 8.32% reply rate, 952 replies, 55.57% positive, 529 people" loading="lazy" />
            <figcaption><b>529</b><span>people wrote back interested, from one email campaign for a software trial. The strip is its own dashboard.</span></figcaption>
          </figure>
          <div className="sh-climb" ref={climb}><b className={c.done ? "is-top" : ""}>{rank === "72+" ? "72+" : `#${rank}`}</b><span>A software company&apos;s listing, for one search on a big marketplace. Outside the top 72 to first, a week after we rewrote it.</span></div>
          <div className="sh-dec"><b>102</b><span>people interested in one December, for a company that sells event tickets.</span></div>
        </div>

        <div className="sh-vids">{VIDS.map((v) => <Vid key={v.id} v={v} />)}</div>
      </div>
    </section>
  );
}
