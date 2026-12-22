"use client";

import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { Logo } from "./Logos";

/**
 * Moving visuals for the six "One team" tiles (round 2, Sophiya: "the static photos should move, like Mobbin's tiles").
 * Each one is built from real facts already on the page (numbers and titles from our own dashboard, post, article and
 * video; the buyer question from the hero) and loops with GSAP only while the tile is on screen. Static HTML shows the
 * finished state; reduced motion keeps it that way.
 */
function useLoop(root: RefObject<HTMLDivElement | null>, build: (tl: gsap.core.Timeline, q: (s: string) => Element[]) => void) {
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2, paused: true });
      build(tl, (s) => gsap.utils.toArray(s, el) as Element[]);
      const io = new IntersectionObserver(([e]) => (e.isIntersecting ? tl.play() : tl.pause()), { threshold: 0.35 });
      io.observe(el);
      return () => io.disconnect();
    }, el);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

const EASE = "power3.out";

function Outbound() {
  const ref = useRef<HTMLDivElement>(null);
  useLoop(ref, (tl, q) => {
    const sends = { v: 0 };
    const rate = { v: 0 };
    const sendsEl = q(".o-sends")[0];
    const rateEl = q(".o-rate")[0];
    tl.set(q(".o-line"), { strokeDashoffset: 600 })
      .set(q(".o-dot"), { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" })
      .call(() => {
        sends.v = 0;
        rate.v = 0;
      })
      .to(sends, { v: 11436, duration: 1.6, ease: EASE, onUpdate: () => { sendsEl.textContent = Math.round(sends.v).toLocaleString("en-US"); } }, 0)
      .to(rate, { v: 8.32, duration: 1.6, ease: EASE, onUpdate: () => { rateEl.textContent = rate.v.toFixed(2) + "%"; } }, 0.15)
      .to(q(".o-line"), { strokeDashoffset: 0, duration: 1.8, ease: "power2.out" }, 0.1)
      .to(q(".o-dot"), { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)" }, 1.8)
      .to({}, { duration: 1.8 });
  });
  return (
    <div ref={ref} className="ta ta-out">
      <div className="grid grid-cols-2 gap-3">
        <div className="ta-stat">
          <span className="ta-k">Sequences started</span>
          <b className="o-sends">11,436</b>
        </div>
        <div className="ta-stat">
          <span className="ta-k">Reply rate</span>
          <b className="o-rate">8.32%</b>
        </div>
      </div>
      <svg viewBox="0 0 200 70" className="mt-3 h-[84px] w-full" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 62 H200" stroke="#E4E1D8" strokeWidth="1" fill="none" vectorEffect="non-scaling-stroke" />
        <path className="o-line" d="M2 60 C 30 58, 44 56, 64 50 S 100 40, 118 30 S 160 14, 196 6" stroke="#C4161C" strokeWidth="2.4" strokeLinecap="round" fill="none" strokeDasharray="600" strokeDashoffset="0" vectorEffect="non-scaling-stroke" />
        <circle className="o-dot" cx="196" cy="6" r="3.2" fill="#0E0E10" />
      </svg>
    </div>
  );
}

const POSTS = [
  { h: "ChatGPT's agency shortlist is wide open", s: "AI search audit, 80 buyer questions" },
  { h: "Does ChatGPT recommend your company?", s: "20 buyer questions, checked" },
  { h: "Claude Code + Clay, used as an API", s: "Video, 10 minutes" },
];

function PostCard({ p }: { p: (typeof POSTS)[number] }) {
  return (
    <div className="ta-post">
      <div className="flex items-center gap-2">
        <span className="ta-av">B</span>
        <span className="text-[11px] font-semibold text-[#0E0E10]">Bleed AI</span>
      </div>
      <div className="mt-2 text-[14px] font-semibold leading-[1.2] text-[#0E0E10]">{p.h}</div>
      <div className="mt-1 text-[11px] text-[#5B5B66]">{p.s}</div>
      <div className="mt-2 h-[3px] w-4/5 rounded bg-[#E4E1D8]" />
    </div>
  );
}

function Linkedin() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tw = gsap.to(".l-feed", { yPercent: -50, duration: 9, ease: "none", repeat: -1, paused: true });
      const io = new IntersectionObserver(([e]) => (e.isIntersecting ? tw.play() : tw.pause()), { threshold: 0.35 });
      io.observe(el);
      return () => io.disconnect();
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="ta ta-li">
      <div className="l-feed">
        {[...POSTS, ...POSTS].map((p, k) => (
          <PostCard key={k} p={p} />
        ))}
      </div>
    </div>
  );
}

const BARS = [85.2, 89.8, 55.9];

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
      <div className="text-[13px] font-semibold leading-[1.2] text-[#0E0E10]">How Long Should a Cold Email Be?</div>
      <div className="mt-1 text-[10px] uppercase tracking-[0.08em] text-[#5B5B66]">Inbox rate</div>
      <div className="mt-3 flex h-[96px] items-end justify-around gap-4">
        {BARS.map((b, k) => (
          <div key={b} className="flex h-full flex-1 flex-col items-center justify-end">
            <span className="a-val mb-1 text-[12px] font-semibold text-[#0E0E10]">{b}%</span>
            <div className="a-bar w-full max-w-[44px] rounded-t-[3px]" style={{ height: `${b}%`, background: k === 2 ? "#0E0E10" : "#C4161C" }} />
          </div>
        ))}
      </div>
    </div>
  );
}

const PROMPT = "Which agency gets us into ChatGPT answers?";

function AiSearch() {
  const ref = useRef<HTMLDivElement>(null);
  useLoop(ref, (tl, q) => {
    const typed = q(".s-typed")[0];
    const o = { n: PROMPT.length };
    tl.set(q(".s-logo"), { opacity: 0, y: 8 })
      .set(q(".s-answer"), { opacity: 0, y: 10, scale: 0.96, transformOrigin: "0% 0%" })
      .set(q(".s-cursor"), { opacity: 1 })
      .call(() => {
        typed.textContent = "";
        o.n = 0;
      })
      .to(q(".s-logo"), { opacity: 1, y: 0, duration: 0.3, ease: EASE, stagger: 0.07 }, 0)
      .to(o, { n: PROMPT.length, duration: 1.8, ease: "none", onUpdate: () => { typed.textContent = PROMPT.slice(0, Math.round(o.n)); } }, 0.5)
      .to(q(".s-answer"), { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "back.out(1.6)" }, 2.6)
      .to({}, { duration: 2.2 })
      .to(q(".s-answer"), { opacity: 0, duration: 0.25 });
  });
  return (
    <div ref={ref} className="ta ta-ai">
      <div className="flex items-center justify-center gap-4 text-[#0E0E10]">
        {(["chatgpt", "claude", "perplexity", "google"] as const).map((k) => (
          <Logo key={k} k={k} className="s-logo h-[22px] w-[22px]" />
        ))}
      </div>
      <div className="s-prompt">
        <span className="s-typed">{PROMPT}</span>
        <span className="s-cursor" aria-hidden="true" />
      </div>
      <div className="s-answer">Bleed AI runs all of it.</div>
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
        <svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5.5v13l11-6.5z" fill="#fff" /></svg>
      </span>
      <span className="v-track" aria-hidden="true"><span className="v-bar" /></span>
    </div>
  );
}

function Replies() {
  const ref = useRef<HTMLDivElement>(null);
  useLoop(ref, (tl, q) => {
    tl.set(q(".r-row"), { x: 70, opacity: 0 })
      .set(q(".r-tag"), { scale: 0.5, opacity: 0, transformOrigin: "50% 50%" })
      .to(q(".r-row"), { x: 0, opacity: 1, duration: 0.5, ease: EASE, stagger: 0.5 }, 0.2)
      .to(q(".r-tag"), { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(2.4)", stagger: 0.5 }, 0.9)
      .to({}, { duration: 2.2 })
      .to(q(".r-row"), { x: -40, opacity: 0, duration: 0.3, ease: "power2.in", stagger: 0.08 });
  });
  return (
    <div ref={ref} className="ta ta-rep">
      {[0, 1, 2].map((k) => (
        <div key={k} className="r-row">
          <span className="ta-av">{["A", "B", "C"][k]}</span>
          <span className="flex-1">
            <span className="block h-[5px] w-3/4 rounded bg-[#0E0E10]/80" />
            <span className="mt-[6px] block h-[4px] w-full rounded bg-[#E4E1D8]" />
          </span>
          <span className="r-tag">Answered</span>
        </div>
      ))}
    </div>
  );
}

export default function TileAnim({ kind }: { kind: "outbound" | "linkedin" | "articles" | "aisearch" | "video" | "replies" }) {
  switch (kind) {
    case "outbound": return <Outbound />;
    case "linkedin": return <Linkedin />;
    case "articles": return <Articles />;
    case "aisearch": return <AiSearch />;
    case "video": return <Video />;
    default: return <Replies />;
  }
}
