"use client";
import { useEffect, useRef } from "react";
import { Btn, TextLink } from "@/components/paper";
import { ASK, CALL } from "../outbound/data";
import { END, PARTS } from "./parts";
import type { OutboundWorld } from "./world";

/**
 * The opening and the whole service in one look. Words first: everything here is readable before the 3D file is asked for. A still of the same scene holds the
 * place until then, and stays when there is no WebGL. With motion switched off the page shows seven stills and their words, one under the other (stage.css).
 */
const BEATS = 7, IMG = "/images/outbound2";
export default function Stage() {
  const track = useRef<HTMLElement | null>(null), cv = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const el = track.current, c = cv.current; if (!el || !c || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = c.parentElement!, off = new AbortController(), o = { signal: off.signal, passive: true } as const; let w: OutboundWorld | null = null, live = false, dead = false, raf = 0, seen = true, last = 0, now = -1;
    const pins = [...el.querySelectorAll<HTMLElement>("[data-pin]")], beats = [...el.querySelectorAll<HTMLElement>("[data-beat]")], dots = [...el.querySelectorAll<HTMLElement>("[data-dot]")];
    const span = () => (el.offsetHeight - innerHeight) / (BEATS + 0.25), at = () => Math.max(0, Math.min(BEATS, -el.getBoundingClientRect().top / span()));
    const read = () => { const p = at(), i = Math.round(p); el.style.setProperty("--out", String(Math.max(0, 1 - p * 2.6))); el.classList.toggle("is-in", p > 0.3); if (i !== now) { now = i; beats.forEach((b, k) => b.classList.toggle("on", k + 1 === i)); dots.forEach((d, k) => (k + 1 === i ? d.setAttribute("aria-current", "step") : d.removeAttribute("aria-current"))); } if (w) w.target = p; };
    const tag = el.querySelector<HTMLElement>("[data-tag]")!;
    const pin = () => { if (!w) return; const g = w.tag(); tag.style.opacity = g ? "var(--out)" : "0"; if (g) tag.style.transform = `translate(${g.x.toFixed(1)}px,${g.y.toFixed(1)}px) translate(-50%,-100%)`; pins.forEach((a, i) => { const q = w!.label(i); a.style.transform = `translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px) translate(-50%,0)`; }); };
    const tick = (t: number) => { raf = 0; if (!w) return; w.tick(last ? (t - last) / 1000 : 0.016); last = t; if (w.target < 0.6) pin(); go(); };
    const go = () => { if (w && live && seen && !document.hidden && !raf) raf = requestAnimationFrame(tick); else if (!seen || document.hidden) last = 0; };
    const jump = (i: number) => scrollTo({ top: scrollY + el.getBoundingClientRect().top + span() * i + 2, behavior: "smooth" });
    read(); addEventListener("scroll", read, o); addEventListener("resize", read, o); document.addEventListener("visibilitychange", go, o);
    dots.forEach((d, i) => d.addEventListener("click", () => jump(i + 1), { signal: off.signal }));
    pins.forEach((a, i) => { a.addEventListener("click", (e) => { if (!w) return; e.preventDefault(); jump(i + 1); }, { signal: off.signal }); a.addEventListener("pointerenter", () => { if (w) { w.hover = i; w.play(i); } }, o); a.addEventListener("pointerleave", () => { if (w) w.hover = -1; }, o); });
    box.addEventListener("pointermove", (e) => { if (!w || e.pointerType !== "mouse") return; const r = box.getBoundingClientRect(); w.pointer = { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: ((e.clientY - r.top) / r.height) * 2 - 1 }; }, o);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); }); io.observe(box);
    const start = async () => {
      try { const { OutboundWorld } = await import("./world"); await document.fonts?.load("700 40px 'Plus Jakarta Sans'").catch(() => {}); if (dead) return; const keep = new URLSearchParams(location.search).has("stills"); const made = await OutboundWorld.make(c, { keep }); if (dead) { made.dispose(); return; } 
        w = made; const size = () => { const h = el.querySelector<HTMLElement>(".ow-hero")!; w!.size(box.clientWidth, box.clientHeight, undefined, h.offsetTop + h.offsetHeight); pin(); }; size(); const ro = new ResizeObserver(size); ro.observe(box); off.signal.addEventListener("abort", () => ro.disconnect()); read(); await w.ready(); if (dead) return; w.tick(0.016); pin(); if (keep) (window as unknown as { __ow: OutboundWorld }).__ow = w; el.dataset.gl = "yes"; live = true; go(); } catch { el.dataset.gl = "no"; }
    };
    c.addEventListener("webglcontextlost", (e) => { e.preventDefault(); cancelAnimationFrame(raf); raf = 0; w = null; el.dataset.gl = "no"; }, { signal: off.signal });
    // the words have been painted; only now ask for the 3D file
    const idle = window.requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 200)), when = () => idle(() => { if (!dead) void start(); }, { timeout: 1200 }); if (document.readyState === "complete") when(); else addEventListener("load", when, { once: true, signal: off.signal });
    return () => { dead = true; cancelAnimationFrame(raf); io.disconnect(); off.abort(); w?.dispose(); };
  }, []);
  return (
    <header ref={track} className="ow-track" id="top">
      <div className="ow-stage">
        <div className="ow-scene">
          <canvas ref={cv} aria-hidden="true" />
        </div>
        <div className="ow-hero pp-in">
          <h1 className="pp-h1">Book meetings with buyers you picked.</h1>
          <div>
            <p className="pp-sub">We find them, reach them by email and on LinkedIn, and stay on the replies until there&rsquo;s a call.</p>
            <div className="ow-acts"><Btn href={ASK.href}>{ASK.label}</Btn><TextLink href={CALL.href}>{CALL.label}</TextLink></div>
            <p className="pp-small ow-free">Free, no card. By name, with the reason for each one and three finished emails.</p>
          </div>
        </div>
        <picture className="ow-still"><source media="(max-width: 899px)" width={559} height={605} srcSet={`${IMG}/whole-phone.webp`} /><img className="ow-poster" src={`${IMG}/whole.webp`} width={1479} height={540} alt="A small model of outbound: a town of companies, a job ad under a lens, an envelope, a LinkedIn tile, Penn answering, and a bar chart, standing round a meeting table. A red figure, your buyer, sits at it with you." fetchPriority="high" /></picture>
        <nav className="ow-pins" aria-label="The six parts of outbound">{PARTS.map((x, i) => <a key={x.id} data-pin="" href={`#${x.id}`}><b>{i + 1}</b><span>{x.pin}</span><em>{x.pinShort}</em></a>)}</nav>
        <p className="ow-tag" data-tag="" aria-hidden="true">Your buyer</p>
        <ol className="ow-beats">
          {PARTS.map((x, i) => (
            <li key={x.id} data-beat="">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${IMG}/part-${i + 1}.webp`} width={900} height={760} alt="" loading="lazy" />
              <div><p className="ow-n">{i + 1}</p><p className="ow-h">{x.beat}</p><p className="ow-l">{x.line}</p><a className="pp-link" href={`#${x.id}`}>{x.more}</a>{(i === 1 || i === 2 || i === 4) && <p className="ow-eg">Example</p>}</div>
            </li>
          ))}
          <li data-beat="">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${IMG}/part-7.webp`} width={900} height={760} alt="" loading="lazy" />
            <div><p className="ow-h">{END.beat}</p><p className="ow-l">{END.line}</p><Btn href={ASK.href}>{ASK.label}</Btn></div>
          </li>
        </ol>
        <div className="ow-dots" role="group" aria-label="Go to a part">{[...PARTS.map((x) => x.pin), "The call"].map((t, i) => <button key={t} type="button" data-dot=""><span>{t}</span></button>)}</div>
      </div>
    </header>
  );
}
