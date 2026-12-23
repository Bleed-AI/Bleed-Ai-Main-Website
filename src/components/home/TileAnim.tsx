"use client";

import { useRef } from "react";
import { useLoop } from "./useLoop";
import { PhoneLinkedin, WindowOutbound, WindowAiSearch, CardsReplies } from "./PhoneFlows";

/**
 * Moving visuals for the six "One team" tiles (round 2, Sophiya: "the static photos should move, like Mobbin's tiles").
 * Each one is built from real facts already on the page (numbers and titles from our own dashboard, post, article and
 * video; the buyer question from the hero) and loops with GSAP only while the tile is on screen. Static HTML shows the
 * finished state; reduced motion keeps it that way.
 */
const EASE = "power3.out";

const BARS = [85.2, 89.8, 55.9];
const WORDS = ["54 words", "58 words", "77 words"];

function Articles() {
  const ref = useRef<HTMLDivElement>(null);
  useLoop(ref, (tl, q) => {
    tl.set(q(".a-bar"), { scaleY: 0, transformOrigin: "50% 100%" })
      .set(q(".a-val"), { opacity: 0, y: 6 })
      .to(q(".a-bar"), { scaleY: 1, duration: 0.9, ease: EASE, stagger: { each: 0.18 } }, 0.1)
      .to(q(".a-val"), { opacity: 1, y: 0, duration: 0.35, ease: EASE, stagger: { each: 0.18 } }, 0.7)
      .to({}, { duration: 2.2 });
  });
  return (
    <div ref={ref} className="ta ta-art">
      <div className="bw-bar"><i /><i /><i /></div>
      <div className="text-[13px] font-semibold leading-[1.2] text-[color:var(--p-ink)]">How Long Should a Cold Email Be?</div>
      <div className="mt-1 text-[10px] uppercase tracking-[0.08em] text-[color:var(--p-sub)]">Microsoft inbox rate</div>
      <div className="mt-3 flex h-[96px] items-end justify-around gap-4">
        {BARS.map((b, k) => (
          <div key={b} className="flex h-full flex-1 flex-col items-center justify-end">
            <span className="a-val mb-1 text-[12px] font-semibold text-[color:var(--p-ink)]">{b}%</span>
            <div className="a-bar w-full max-w-[44px] rounded-t-[3px]" style={{ height: `${b}%`, background: k === 2 ? "var(--p-fill)" : "var(--p-red)" }} />
            <span className="mt-1 text-[10px] leading-none text-[color:var(--p-sub)]">{WORDS[k]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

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
        <svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5.5v13l11-6.5z" style={{ fill: "var(--p-on-red)" }} /></svg>
      </span>
      <span className="v-track" aria-hidden="true"><span className="v-bar" /></span>
    </div>
  );
}

export default function TileAnim({ kind }: { kind: "outbound" | "linkedin" | "articles" | "aisearch" | "video" | "replies" }) {
  switch (kind) {
    case "outbound": return <WindowOutbound />;
    case "linkedin": return <PhoneLinkedin />;
    case "articles": return <Articles />;
    case "aisearch": return <WindowAiSearch />;
    case "video": return <Video />;
    default: return <CardsReplies />;
  }
}
