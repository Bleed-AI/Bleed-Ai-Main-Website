"use client";

import { useRef } from "react";
import { useLoop } from "./useLoop";
import { WindowOutbound, CardsReplies } from "./PhoneFlows";
import { ArticlePaper, CheckPaper, PostPaper } from "./Papers";

/**
 * Moving visuals for the six "One team" tiles.
 * Each one is built from real facts already on the page (numbers and titles from our own dashboard, post, article and
 * video; the buyer question from the hero) and loops with GSAP only while the tile is on screen. Static HTML shows the
 * finished state; reduced motion keeps it that way.
 */
const EASE = "power3.out";

function Video() {
  const ref = useRef<HTMLDivElement>(null);
  useLoop(ref, (tl, q) => {
    tl.set(q(".v-bar"), { scaleX: 0, transformOrigin: "0% 50%" })
      .set(q(".v-play"), { scale: 1 })
      .to(q(".v-play"), { scale: 0.86, duration: 0.2, ease: EASE }, 0.2)
      .to(q(".v-play"), { scale: 1, duration: 0.35, ease: "back.out(2.4)" }, 0.4)
      .to(q(".v-bar"), { scaleX: 1, duration: 6, ease: "none" }, 0.5)
      .to({}, { duration: 0.6 });
  });
  return (
    <div ref={ref} className="ta ta-vid">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/home/tile-video.webp" alt="A video we made, Claude Code plus Clay used as an API" loading="lazy" width={900} height={675} />
      <span className="v-play" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5.5v13l11-6.5z" fill="#fff" /></svg>
      </span>
      <span className="v-track" aria-hidden="true"><span className="v-bar" /></span>
    </div>
  );
}

export default function TileAnim({ kind }: { kind: "outbound" | "linkedin" | "articles" | "aisearch" | "video" | "replies" }) {
  switch (kind) {
    case "outbound": return <WindowOutbound />;
    case "linkedin": return <PostPaper />;
    case "articles": return <ArticlePaper />;
    case "aisearch": return <CheckPaper />;
    case "video": return <Video />;
    default: return <CardsReplies />;
  }
}
