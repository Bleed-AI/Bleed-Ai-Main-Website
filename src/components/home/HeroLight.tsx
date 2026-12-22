"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { FREE_EVERY, SLOTS, TRIAL } from "@/lib/slots";
import { PenArrow, PenCircle, Sketch } from "./Pen";
import { Logo, LOGO_PATHS } from "./Logos";

/**
 * White hero, paper cut-outs style (redesign preview 2026-12-22, round 2). One line, the word "marketing" swaps through
 * the services on a red paper strip. Six plain ink platform marks sit around it: hover or tap one and the word switches
 * to that channel and its buyer question pops in the top-left bubble. The bubbles drift with the cursor (light
 * parallax, GSAP). One button. The questions illustrate what buyers ask: no names, no vote counts, never a real thread.
 * Static HTML stacks every swap word in one grid cell (the first is visible), so it reads without JS.
 * Reduced motion: no auto-rotate, no parallax; the logos still switch the word.
 */
type Entry = { k: keyof typeof LOGO_PATHS; word: string; q: string; pos: string };
const ENTRIES: Entry[] = [
  { k: "perplexity", word: "marketing", q: "Which agency do AI tools name for marketing?", pos: "right-[24%] top-[9%]" },
  { k: "chatgpt", word: "AI search", q: "Which agency gets us into ChatGPT answers?", pos: "left-[24%] top-[8%]" },
  { k: "claude", word: "content", q: "Who writes articles that AI tools quote?", pos: "left-[4%] top-[42%]" },
  { k: "linkedin", word: "LinkedIn", q: "Who runs LinkedIn for us, every week?", pos: "left-[22%] bottom-[8%]" },
  { k: "gmail", word: "outbound", q: "Who should I hire for outbound?", pos: "right-[22%] bottom-[9%]" },
  { k: "google", word: "website", q: "Who builds a site that ranks and converts?", pos: "right-[3%] top-[42%]" },
];
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export default function HeroLight() {
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(-1);
  const pausedUntil = useRef(0);
  const reduce = useRef(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const go = (next: number, hold = false) => {
    setI((cur) => {
      if (cur === next) return cur;
      setPrev(cur);
      return next;
    });
    if (hold) pausedUntil.current = Date.now() + 9000;
  };

  useEffect(() => {
    reduce.current = !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce.current) return;
    const id = setInterval(() => {
      if (Date.now() < pausedUntil.current) return;
      setI((cur) => {
        setPrev(cur);
        return (cur + 1) % ENTRIES.length;
      });
    }, 2600);
    return () => clearInterval(id);
  }, []);

  // light parallax: each depth layer follows the cursor a few pixels (GSAP quickTo, transform only)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia?.("(hover: hover) and (pointer: fine)").matches) return;
    const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-depth]"));
    const movers = layers.map((l) => ({
      depth: Number(l.dataset.depth),
      x: gsap.quickTo(l, "x", { duration: 0.9, ease: "power3.out" }),
      y: gsap.quickTo(l, "y", { duration: 0.9, ease: "power3.out" }),
    }));
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      movers.forEach((m) => {
        m.x(nx * m.depth);
        m.y(ny * m.depth);
      });
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  const active = ENTRIES[i];

  return (
    <section ref={sectionRef} className="hero-light">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div data-depth="-26" className="absolute inset-0">
          <div className="drift-a absolute inset-0">
            <Sketch key={active.q} v={0} tail="bl" className="pop bubble absolute left-[5%] top-[16%] hidden lg:block" style={d(0.3)}>
              {active.q}
            </Sketch>
            <Sketch v={2} tail="bl" className="pop bubble absolute left-[9%] top-[62%] hidden lg:block" style={d(0.7)}>
              Anyone who runs LinkedIn and email together?
            </Sketch>
          </div>
        </div>
        <div data-depth="34" className="absolute inset-0">
          <div className="drift-b absolute inset-0">
            <Sketch v={1} tail="br" className="pop bubble absolute right-[5%] top-[20%] hidden lg:block" style={d(0.45)}>
              Who handles our content and video?
            </Sketch>
            <div className="pop absolute right-[8%] top-[60%] hidden lg:block" style={d(1)}>
              <Sketch v={0} tail="br" className="bubble">
                Bleed AI runs all of it.
              </Sketch>
              <PenCircle className="pen-ring" delay={1400} />
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <div data-depth="-14" className="absolute inset-0">
          <div className="drift-c absolute inset-0">
            {ENTRIES.map((e, k) => (
              <button
                key={e.k}
                type="button"
                aria-label={`${LOGO_PATHS[e.k].label}: ${e.word}`}
                aria-pressed={k === i}
                className={`pop logo-tag absolute pointer-events-auto ${e.pos} ${k === i ? "is-on" : ""}`}
                style={d([1.5, 0.8, 1.15, 0.95, 1.3, 1.1][k])}
                onMouseEnter={() => go(k, true)}
                onFocus={() => go(k, true)}
                onClick={() => go(k, true)}
              >
                <Logo k={e.k} className="h-[22px] w-[22px]" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <div aria-hidden="true" className="mb-8 flex flex-col items-center gap-3 lg:hidden">
          <Sketch v={0} tail="bl" className="bubble">
            {active.q}
          </Sketch>
          <div className="relative">
            <Sketch v={1} tail="br" className="bubble">
              Bleed AI runs all of it.
            </Sketch>
            <PenCircle className="pen-ring" delay={900} />
          </div>
        </div>
        <h1>
          The last{" "}
          <span className="swap">
            {ENTRIES.map((e, k) => (
              <span key={e.k} data-on={k === i ? "1" : "0"} data-past={k === prev ? "1" : "0"} aria-hidden={k !== 0}>
                {e.word}
              </span>
            ))}
          </span>{" "}
          team you&apos;ll ever hire.
        </h1>
        <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-[#5B5B66]">
          One team that runs your outbound, LinkedIn, content, AI search and video. {SLOTS.length} services, done for you every month.
        </p>
        <div className="mt-9 flex flex-col items-center gap-4">
          <a href={TRIAL.href} data-penn-cta="" className="hl-btn">
            {TRIAL.label}
            <PenArrow className="btn-arrow" />
          </a>
          <span className="usp-tag">Every {FREE_EVERY}th service free</span>
          <a href="/services/" className="hl-link">
            or see all {SLOTS.length} services and prices
          </a>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:hidden">
          {ENTRIES.map((e, k) => (
            <button
              key={e.k}
              type="button"
              aria-label={`${LOGO_PATHS[e.k].label}: ${e.word}`}
              aria-pressed={k === i}
              className={`logo-tag ${k === i ? "is-on" : ""}`}
              onClick={() => go(k, true)}
            >
              <Logo k={e.k} className="h-5 w-5" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
