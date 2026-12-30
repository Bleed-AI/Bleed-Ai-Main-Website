"use client";
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import type { Mood, PennRig } from "./rig";
import calm from "./img/calm.webp"; import curious from "./img/curious.webp"; import happy from "./img/happy.webp"; import thinking from "./img/thinking.webp"; import reading from "./img/reading.webp"; import proud from "./img/proud.webp"; import waving from "./img/waving.webp"; import celebrating from "./img/celebrating.webp"; import sleepy from "./img/sleepy.webp"; import sleeping from "./img/sleeping.webp"; import startled from "./img/startled.webp"; import concerned from "./img/concerned.webp";
import "./body.css";

/** Pictures of the same 3D Penn, for the first moments and for browsers that cannot draw him. */
const STILL: Record<Mood, { src: string }> = { calm, curious, happy, thinking, reading, proud, waving, celebrating, sleepy, sleeping, startled, concerned };

export type PennHandle = { rig: () => PennRig | null; el: () => HTMLSpanElement | null };
/** Penn himself, at any size. A still picture first, the live one takes over when the page is idle and he is on screen. `follow` makes him watch the pointer. */
const PennBody = forwardRef<PennHandle, { mood?: Mood; follow?: boolean; talking?: boolean; alt?: string; className?: string; eager?: boolean; onReady?: () => void }>(function PennBody({ mood = "calm", follow = true, talking = false, alt = "Penn, BleedAI's AI agent, a round red felt character", className = "", eager = false, onReady }, ref) {
  const box = useRef<HTMLSpanElement>(null), cv = useRef<HTMLCanvasElement>(null), rig = useRef<PennRig | null>(null), moodRef = useRef(mood), talkRef = useRef(talking), ready = useRef(onReady);
  const [on, setOn] = useState(false); moodRef.current = mood; talkRef.current = talking; ready.current = onReady;
  useImperativeHandle(ref, () => ({ rig: () => rig.current, el: () => box.current }), []);
  useEffect(() => { rig.current?.set(mood); }, [mood, on]);
  useEffect(() => { rig.current?.talk(talking); }, [talking, on]);
  useEffect(() => {
    const el = box.current!, c = cv.current!, calm = matchMedia("(prefers-reduced-motion: reduce)").matches; let dead = false, raf = 0, last = 0, seen = false, begun = false;
    const loop = (t: number) => { raf = 0; if (dead || !rig.current) return; rig.current.tick(last ? (t - last) / 1000 : 0.016); last = t; if (seen && !document.hidden) raf = requestAnimationFrame(loop); };
    const go = () => { if (!raf && rig.current && seen && !document.hidden && !calm) { last = 0; raf = requestAnimationFrame(loop); } };
    const begin = () => { if (begun) return; begun = true; const run = () => import("./rig").then(({ PennRig: R }) => {
      if (dead) return; try { rig.current = new R(c, { still: calm }); } catch { return; } // no WebGL: the still picture stays
      const r = rig.current; r.size(c.clientWidth, c.clientHeight); r.set(moodRef.current); r.talk(talkRef.current); if (calm) r.settle(); else r.tick(0.016); setOn(true); ready.current?.(); go();
    }).catch(() => {}); const w = window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }; if (eager || !w.requestIdleCallback) run(); else w.requestIdleCallback(run, { timeout: 2500 }); };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) { begin(); go(); } }, { rootMargin: "80px" }); io.observe(el); if (eager) begin(); // drawn before he is shown
    const ro = new ResizeObserver(() => rig.current?.size(c.clientWidth, c.clientHeight)); ro.observe(el);
    const move = (e: PointerEvent) => { if (!rig.current || calm || e.pointerType === "touch") return; const b = el.getBoundingClientRect(), dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height * 0.45); rig.current.lookAt({ x: Math.max(-1, Math.min(1, dx / 420)), y: Math.max(-1, Math.min(1, -dy / 340)) }); };
    const gone = () => rig.current?.lookAt(null), vis = () => go();
    if (follow) { window.addEventListener("pointermove", move, { passive: true }); document.documentElement.addEventListener("pointerleave", gone); }
    document.addEventListener("visibilitychange", vis);
    return () => { dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); window.removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", gone); document.removeEventListener("visibilitychange", vis); rig.current?.dispose(); rig.current = null; };
  }, [follow, eager]);
  return (
    <span ref={box} className={`pbody ${className}`} data-live={on ? "1" : "0"} role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {!on && <img src={STILL[mood].src} alt="" width={600} height={540} draggable={false} />}
      <canvas ref={cv} aria-hidden="true" />
    </span>
  );
});
export default PennBody;
