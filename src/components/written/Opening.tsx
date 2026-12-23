"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { FREE_BUILD } from "@/lib/offer";
import { TAGLINE } from "@/lib/brand";
import { Btn } from "@/components/paper/Pieces";

const WORDS = ["marketing", "AI search", "content", "LinkedIn", "outbound", "website"];

/**
 * The first words of the site, on the same table as the story that follows. The word on the red strip runs through its list once and comes to rest on the first; a
 * paper hand draws the red line under the headline once and leaves. Only the first word is in the page as text, the others are drawn by the stylesheet, so everybody who reads the code gets one clean sentence.
 */
export default function Opening({ who, onNext }: { who: string; onNext: () => void }) {
  const root = useRef<HTMLDivElement | null>(null);
  const [i, setI] = useState(0), [prev, setPrev] = useState(-1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // "marketing" stands first and last: it holds, the other five pass once, then it stays
    let c = 0, id: ReturnType<typeof setTimeout>;
    const next = () => { if (window.scrollY < 200 && !document.hidden) { setPrev(c); c = (c + 1) % WORDS.length; setI(c); if (c === 0) return; } id = setTimeout(next, 2300); };
    id = setTimeout(next, 4200);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const el = root.current, hand = el?.querySelector<HTMLElement>(".hero-hand"), line = el?.querySelector<SVGPathElement>(".hero-line path"), end = el?.querySelector<HTMLElement>(".hero-line");
    if (!el || !hand || !line || !end || window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.scrollY > 60) return;
    line.style.strokeDashoffset = "1";
    const img = hand.querySelector("img")!; let tl: gsap.core.Timeline | null = null, gone = false;
    const go = () => {
      if (gone) return;
      const a = el.getBoundingClientRect(), b = end.getBoundingClientRect(), k = hand.offsetWidth / 560, x0 = b.left - a.left + 3 - 13 * k, y0 = b.top - a.top + b.height * 0.5 - 13 * k, p = { v: 0 };
      tl = gsap.timeline({ defaults: { ease: "none" } });
      tl.set(hand, { autoAlpha: 1, x: x0 + 260, y: y0 + 420, rotation: 12 })
        .to(hand, { x: x0, y: y0, rotation: 0, duration: 0.5, ease: "steps(6)" })
        .to(p, { v: 1, duration: 0.7, onUpdate: () => { line.style.strokeDashoffset = String(1 - p.v); gsap.set(hand, { x: x0 + p.v * (b.width - 6), y: y0 + Math.sin(p.v * 7) * 2.5, rotation: p.v * -3 }); } })
        .to(hand, { x: "+=280", y: "+=460", rotation: 14, duration: 0.5, ease: "steps(6)" }, "+=0.12")
        .set(hand, { autoAlpha: 0 });
    };
    const t = setTimeout(() => { if (img.complete) go(); else img.addEventListener("load", go, { once: true }); }, 900);
    return () => { gone = true; clearTimeout(t); tl?.kill(); line.style.strokeDashoffset = "0"; };
  }, []);

  return (
    <div ref={root} className="wi-open">
      <h1>
        <span>
          The last <span className="swap">{WORDS.map((w, k) => <span key={w} aria-hidden={k > 0 || undefined} data-on={k === i ? "1" : "0"} data-past={k === prev ? "1" : "0"} data-w={k === 0 ? undefined : w}>{k === 0 ? w : null}</span>)}</span>{" "}
          <br className="wi-br" />team{" "}
          <span className="hero-end">you&apos;ll ever hire.<svg className="hero-line" viewBox="0 0 400 14" preserveAspectRatio="none"><path pathLength={1} d="M4 9.5C70 4.8 150 3.6 224 5.4 286 6.9 344 7.6 396 4.2" /></svg></span>
        </span>
      </h1>
      <p className="pp-sub">{TAGLINE}</p>
      <div className="wi-do" style={who.length > 6 ? { flexWrap: "wrap" } : undefined}>
        <Btn href={who ? `${FREE_BUILD.href}?for=${encodeURIComponent(who)}` : FREE_BUILD.href}>{FREE_BUILD.label}</Btn>
        <a href="#written-in" className="wi-down" onClick={(e) => { e.preventDefault(); onNext(); }}>
          {who ? `See how ${who} gets into the answer` : "See how your name gets into the answer"}
          <svg width="14" height="18" viewBox="0 0 14 18" fill="none" stroke="#C4161C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7.2 1.5C6.6 6 7.3 11 7 15.8M1.6 10.6C3.6 12 5.4 13.9 7 16.2 8.5 13.8 10.3 12 12.4 10.7" /></svg>
        </a>
      </div>
      <p className="wi-what">Articles, LinkedIn, AI search and outreach, run for you every month. The first piece is free: two minutes to ask, no card.</p>
      <div className="hero-hand" aria-hidden="true">
        <svg viewBox="0 0 560 578"><path d="M334 572L556 494L3140 3490L2770 3490Z" /></svg>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/paper/hand.webp" alt="" width={560} height={578} />
      </div>
    </div>
  );
}
