"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { FREE_EVERY, SLOTS, TRIAL } from "@/lib/slots";
import { PenArrow, PenCircle, Sketch } from "./Pen";
import { Logo, LOGO_PATHS } from "./Logos";

/**
 * White hero, paper cut-outs style (redesign preview 2026-12-22, round 2). One line, the word "marketing" swaps through
 * the services on a red paper strip on its own timer. Six plain ink platform marks sit around it. The hero reacts to the
 * cursor: bubbles and tags drift with it (light parallax) and the tags lean toward it with a soft magnetic pull and a
 * slight tilt (GSAP). Not clickable. Touch and reduced motion: static. One button. The questions illustrate what buyers ask: no names, no vote counts, never a real thread.
 * Static HTML stacks every swap word in one grid cell (the first is visible), so it reads without JS.
 * Reduced motion: no auto-rotate, no parallax.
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
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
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
    // soft magnetic pull on the logo tags: near the cursor they lean toward it (up to 16px) and tilt a few degrees
    const mags = Array.from(el.querySelectorAll<HTMLElement>(".mag")).map((m) => ({
      m,
      x: gsap.quickTo(m, "x", { duration: 0.6, ease: "power3.out" }),
      y: gsap.quickTo(m, "y", { duration: 0.6, ease: "power3.out" }),
      r: gsap.quickTo(m, "rotation", { duration: 0.6, ease: "power3.out" }),
    }));
    const onMove = (e: PointerEvent) => {
      mags.forEach((g) => {
        const b = (g.m.parentElement as HTMLElement).getBoundingClientRect();
        const dx = e.clientX - (b.left + b.width / 2);
        const dy = e.clientY - (b.top + b.height / 2);
        const dist = Math.hypot(dx, dy);
        const k = dist < 200 ? 1 - dist / 200 : 0;
        g.x(dist ? (dx / dist) * 16 * k : 0);
        g.y(dist ? (dy / dist) * 16 * k : 0);
        g.r((dx / 200) * 8 * k);
      });
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      movers.forEach((m) => {
        m.x(nx * m.depth);
        m.y(ny * m.depth);
      });
    };
    const onLeave = () => {
      mags.forEach((g) => {
        g.x(0);
        g.y(0);
        g.r(0);
      });
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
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
              <span key={e.k} className={`pop logo-tag absolute ${e.pos}`} style={d([1.5, 0.8, 1.15, 0.95, 1.3, 1.1][k])}>
                <span className="mag">
                  <Logo k={e.k} className="h-[46px] w-[46px]" />
                </span>
              </span>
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
          <a href="/services/" className="hl-link">
            or see all {SLOTS.length} services and prices
          </a>
        </div>
      </div>
    </section>
  );
}
