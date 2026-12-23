"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { SLOTS, TRIAL } from "@/lib/slots";
import { TAGLINE } from "@/lib/brand";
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
  const visible = useRef(true);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!visible.current) return;
      setI((cur) => {
        setPrev(cur);
        return (cur + 1) % ENTRIES.length;
      });
    }, 2600);
    return () => clearInterval(id);
  }, []);

  // visibility: the swap timer, the drift and the cursor work all stop while the hero is off screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      el.classList.toggle("is-off", !e.isIntersecting);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // cursor parallax: layers travel about 20-32px, icons lean toward the cursor (up to 22px) and tilt; rAF-throttled,
  // rects cached (refreshed on scroll/resize), everything inside one gsap.context
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia?.("(hover: hover) and (pointer: fine)").matches) return;
    const ctx = gsap.context(() => {
      const movers = Array.from(el.querySelectorAll<HTMLElement>("[data-depth]")).map((l) => ({
        depth: Number(l.dataset.depth),
        x: gsap.quickTo(l, "x", { duration: 1.1, ease: "power3.out" }),
        y: gsap.quickTo(l, "y", { duration: 1.1, ease: "power3.out" }),
      }));
      const mags = Array.from(el.querySelectorAll<HTMLElement>(".mag")).map((m) => ({
        host: m.parentElement as HTMLElement,
        cx: 0,
        cy: 0,
        x: gsap.quickTo(m, "x", { duration: 0.7, ease: "elastic.out(1, 0.6)" }),
        y: gsap.quickTo(m, "y", { duration: 0.7, ease: "elastic.out(1, 0.6)" }),
        r: gsap.quickTo(m, "rotation", { duration: 0.7, ease: "elastic.out(1, 0.6)" }),
      }));
      let box = { left: 0, top: 0, width: 1, height: 1 };
      let dirty = true;
      let last: PointerEvent | null = null;
      let raf = 0;
      const measure = () => {
        const r = el.getBoundingClientRect();
        box = { left: r.left, top: r.top, width: r.width, height: r.height };
        mags.forEach((g) => {
          const b = g.host.getBoundingClientRect();
          g.cx = b.left + b.width / 2;
          g.cy = b.top + b.height / 2;
        });
        dirty = false;
      };
      const frame = () => {
        raf = 0;
        if (!last || !visible.current) return;
        if (dirty) measure();
        const nx = (last.clientX - box.left) / box.width - 0.5;
        const ny = (last.clientY - box.top) / box.height - 0.5;
        movers.forEach((m) => {
          m.x(nx * m.depth);
          m.y(ny * m.depth);
        });
        mags.forEach((g) => {
          const dx = last!.clientX - g.cx;
          const dy = last!.clientY - g.cy;
          const dist = Math.hypot(dx, dy);
          const k = dist < 260 ? 1 - dist / 260 : 0;
          g.x(dist ? (dx / dist) * 22 * k : 0);
          g.y(dist ? (dy / dist) * 22 * k : 0);
          g.r((dx / 260) * 10 * k);
        });
      };
      const onMove = (e: PointerEvent) => {
        last = e;
        if (!raf) raf = requestAnimationFrame(frame);
      };
      const onLeave = () => {
        last = null;
        movers.forEach((m) => {
          m.x(0);
          m.y(0);
        });
        mags.forEach((g) => {
          g.x(0);
          g.y(0);
          g.r(0);
        });
      };
      const dirtyUp = () => {
        dirty = true;
      };
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      window.addEventListener("scroll", dirtyUp, { passive: true });
      window.addEventListener("resize", dirtyUp);
      return () => {
        if (raf) cancelAnimationFrame(raf);
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
        window.removeEventListener("scroll", dirtyUp);
        window.removeEventListener("resize", dirtyUp);
      };
    }, el);
    return () => ctx.revert();
  }, []);

  // once, just after the page opens: the paper hand draws the red line under the headline and leaves
  useEffect(() => {
    const el = sectionRef.current, hand = el?.querySelector<HTMLElement>(".hero-hand"), line = el?.querySelector<SVGPathElement>(".hero-line path"), end = el?.querySelector<HTMLElement>(".hero-line");
    if (!el || !hand || !line || !end || window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.scrollY > 200) return;
    line.style.strokeDashoffset = "1";
    const img = hand.querySelector("img")!; let tl: gsap.core.Timeline | null = null, gone = false;
    const go = () => {
      if (gone) return;
      const a = el.getBoundingClientRect(), b = end.getBoundingClientRect(), k = hand.offsetWidth / 560, x0 = b.left - a.left + 3 - 13 * k, y0 = b.top - a.top + b.height * 0.5 - 13 * k, p = { v: 0 };
      tl = gsap.timeline({ defaults: { ease: "none" } });
      tl.set(hand, { autoAlpha: 1, x: x0 + 260, y: y0 + 420, rotation: 12 })
        .to(hand, { x: x0, y: y0, rotation: 0, duration: 0.5, ease: "steps(6)" })
        .to(p, { v: 1, duration: 0.75, ease: "steps(9)", onUpdate: () => { line.style.strokeDashoffset = String(1 - p.v); gsap.set(hand, { x: x0 + p.v * (b.width - 6), y: y0 + Math.sin(p.v * 7) * 2.5, rotation: p.v * -3 }); } })
        .to(hand, { x: "+=280", y: "+=460", rotation: 14, duration: 0.5, ease: "steps(6)" }, "+=0.12")
        .set(hand, { autoAlpha: 0 });
    };
    const t = setTimeout(() => { if (img.complete) go(); else img.addEventListener("load", go, { once: true }); }, 1100);
    return () => { gone = true; clearTimeout(t); tl?.kill(); line.style.strokeDashoffset = "0"; };
  }, []);

  const active = ENTRIES[i];

  return (
    <section ref={sectionRef} className="hero-light">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div data-depth="-56" className="absolute inset-0">
          <div className="drift-a absolute inset-0">
            <Sketch key={active.q} v={0} tail="bl" className="pop bubble b-tl absolute left-[5%] top-[16%] hidden lg:block" style={d(0.3)}>
              {active.q}
            </Sketch>
            <Sketch v={2} tail="bl" className="pop bubble b-bl absolute left-[9%] top-[62%] hidden lg:block" style={d(0.7)}>
              Anyone who runs LinkedIn and email together?
            </Sketch>
          </div>
        </div>
        <div data-depth="64" className="absolute inset-0">
          <div className="drift-b absolute inset-0">
            <Sketch v={1} tail="br" className="pop bubble b-tr absolute right-[5%] top-[20%] hidden lg:block" style={d(0.45)}>
              Who handles our content and video?
            </Sketch>
            <div className="pop b-br absolute right-[8%] top-[60%] hidden lg:block" style={d(1)}>
              <span className="ex-label">Example</span>
              <Sketch v={0} tail="br" className="bubble">
                Bleed AI runs all of it.
              </Sketch>
              <PenCircle className="pen-ring" delay={1400} />
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <div data-depth="-40" className="absolute inset-0">
          <div className="drift-c absolute inset-0">
            {ENTRIES.map((e, k) => (
              <span key={e.k} className={`pop logo-tag absolute i-${e.k} ${e.pos}`} style={d([0.2, 0.1, 0.3, 0.15, 0.35, 0.25][k])}>
                <span className="mag">
                  <Logo k={e.k} eager className="h-[46px] w-[46px]" />
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 lg:hidden">
        {(
          [
            ["chatgpt", "left-[6%] top-[3%]"],
            ["perplexity", "right-[6%] top-[3%]"],
            ["linkedin", "left-[8%] bottom-[4%]"],
            ["gmail", "right-[8%] bottom-[4%]"],
          ] as const
        ).map(([k, pos], n) => (
          <span key={k} className={`pop absolute ${pos}`} style={d(0.1 + n * 0.1)}>
            <Logo k={k} eager className="h-[38px] w-[38px]" />
          </span>
        ))}
      </div>

      <div className="hero-hand" aria-hidden="true">
        <svg viewBox="0 0 560 578"><path d="M334 572L556 494L1500 1590L1130 1590Z" /></svg>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/paper/hand.webp" alt="" width={560} height={578} />
      </div>
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <div aria-hidden="true" className="mb-8 flex flex-col items-center gap-3 lg:hidden">
          <div className="flex min-h-[88px] items-end">
            <Sketch v={0} tail="bl" className="bubble">
              {active.q}
            </Sketch>
          </div>
          <div className="relative">
            <span className="ex-label">Example</span>
            <Sketch v={1} tail="br" className="bubble">
              Bleed AI runs all of it.
            </Sketch>
            <PenCircle className="pen-ring" delay={900} />
          </div>
        </div>
        <h1>
          {/* one clean sentence for search engines and screen readers; the swapping words are only for eyes */}
          <span className="sr-only">The last marketing team you&apos;ll ever hire.</span>
          <span aria-hidden="true">
          The last{" "}
          <span className="swap">
            {ENTRIES.map((e, k) => (
              <span key={e.k} data-on={k === i ? "1" : "0"} data-past={k === prev ? "1" : "0"} data-w={k === 0 ? undefined : e.word}>
                {k === 0 ? e.word : null}
              </span>
            ))}
          </span>{" "}
          team{" "}
          <span className="hero-end">
            you&apos;ll ever hire.
            <svg className="hero-line" viewBox="0 0 400 14" preserveAspectRatio="none"><path pathLength={1} d="M4 9.5C70 4.8 150 3.6 224 5.4 286 6.9 344 7.6 396 4.2" /></svg>
          </span>
          </span>
        </h1>
        <p className="pp-sub mt-6 max-w-[600px]">{TAGLINE}</p>
        <div className="mt-9 flex flex-col items-center gap-4">
          <a href={TRIAL.href} data-penn-cta="" className="hl-btn">
            {TRIAL.label}
            <PenArrow className="btn-arrow" />
          </a>
          <a href="/services/" className="hl-link">
            or see all {SLOTS.length} services
          </a>
        </div>
      </div>
    </section>
  );
}
