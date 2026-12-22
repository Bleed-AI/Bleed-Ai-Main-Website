"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { SLOTS, TRIAL } from "@/lib/slots";
import { PenArrow, PenCircle, PenUnderline, Sketch } from "./Pen";

/**
 * White hero (redesign preview 2026-12-22, Sophiya's hero idea in the ink-and-red-pen style): one line, the word
 * "marketing" swaps through the services, sketched buyer-question bubbles and plain ink platform chips drift around it,
 * one button. The bubbles illustrate the questions buyers ask: no names, no logos, no vote counts, never a real thread.
 * Static HTML stacks every swap word in one grid cell (the first is visible), so it reads without JS.
 */
const WORDS = ["marketing", "outbound", "LinkedIn", "content", "AI search", "video", "website"];
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export default function HeroLight() {
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(-1);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setI((cur) => {
        setPrev(cur);
        return (cur + 1) % WORDS.length;
      });
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero-light">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="drift-a absolute inset-0">
          <Sketch v={0} tail="bl" className="pop bubble absolute left-[5%] top-[16%] hidden lg:block" style={d(0.3)}>
            Who should I hire for outbound?
          </Sketch>
          <Sketch v={2} tail="bl" className="pop bubble absolute left-[9%] top-[62%] hidden lg:block" style={d(0.7)}>
            Anyone who runs LinkedIn and email together?
          </Sketch>
        </div>
        <div className="drift-b absolute inset-0">
          <Sketch v={1} tail="br" className="pop bubble absolute right-[5%] top-[20%] hidden lg:block" style={d(0.45)}>
            Which agency gets us into ChatGPT answers?
          </Sketch>
          <div className="pop absolute right-[8%] top-[60%] hidden lg:block" style={d(1)}>
            <Sketch v={0} tail="br" className="bubble">
              Bleed AI runs all of it.
            </Sketch>
            <PenCircle className="pen-ring" delay={1400} />
          </div>
        </div>
        <div className="drift-c absolute inset-0 hidden lg:block">
          {[
            ["ChatGPT", "left-[24%] top-[8%]", 1],
            ["Perplexity", "right-[24%] top-[9%]", 2],
            ["Claude", "left-[4%] top-[42%]", 0],
            ["Google", "right-[3%] top-[42%]", 1],
            ["LinkedIn", "left-[22%] bottom-[8%]", 2],
            ["Gmail", "right-[22%] bottom-[9%]", 0],
          ].map(([t, pos, v], k) => (
            <Sketch key={t as string} as="span" v={v as number} className={`pop chip absolute ${pos}`} style={d([0.8, 1.15, 0.95, 1.3, 1.1, 1.5][k])}>
              {t}
            </Sketch>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <div aria-hidden="true" className="mb-8 flex flex-col items-center gap-3 lg:hidden">
          <Sketch v={0} tail="bl" className="bubble">
            Who should I hire for outbound?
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
            {WORDS.map((w, k) => (
              <span key={w} data-on={k === i ? "1" : "0"} data-past={k === prev ? "1" : "0"} aria-hidden={k !== 0}>
                {w}
              </span>
            ))}
            <PenUnderline className="swap-line" delay={500} />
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
