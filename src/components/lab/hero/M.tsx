"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { css, FreeButton, reduced, Scene } from "../kit/kit";
import { ARTICLES, COUNT, FILMS, POSTS, type Piece } from "../team/made";
import "./new.css";
import "./M.css";

/** M. TWO MONTHS OF WORK. The visitor stands inside a round wall of what three people really made for our own marketing (counts and sources: team/made.ts). It turns by itself,
 *  follows a drag, and a film plays when you point at it. Nothing here is a made-up example. Built 2027-01-01. */
const H = 262, GAP = 14, wide = (p: Piece) => (p.kind === "articles" ? (H * 16) / 9 : H * 0.8);
function rows(n: number) { // deal the pieces so that articles, films and posts sit next to each other, then fill n rows to the same length
  /* two cards that are nearly empty stay out */ const q = [[...ARTICLES], [...FILMS], POSTS.filter((p) => !/p-(guarantee|roman-urdu)\.webp$/.test(p.src))], all: Piece[] = [], want = q.map((x) => x.length), had = [0, 0, 0], total = want.reduce((a, b) => a + b, 0);
  for (let i = 0; i < total; i++) { let b = 0, low = 9; q.forEach((x, k) => { const r = (had[k] + 0.5) / want[k]; if (x.length && r < low) { low = r; b = k; } }); had[b]++; all.push(q[b].shift()!); }
  const out = Array.from({ length: n }, () => ({ w: 0, p: [] as Piece[] })); all.forEach((p) => { const r = out.reduce((a, b) => (b.w < a.w ? b : a)); r.p.push(p); r.w += wide(p) + GAP; }); return out;
}
function Tile({ p, turn, r, i, on }: { p: Piece; turn: number; r: number; i: number; on: boolean }) {
  const film = p.kind === "films";
  return <figure className="heroM-t" data-src={p.src} data-turn={turn} data-on={on || undefined} style={css({ width: `${wide(p)}px`, height: `${H}px`, marginLeft: `${-wide(p) / 2}px`, "--i": i, transform: `rotateY(${turn}deg) translateZ(${-r}px)` })}>
    <img src={p.src} alt="" draggable={false} decoding="async" />{film && on && !reduced() && <video src={p.src.replace(".webp", ".mp4")} muted loop playsInline autoPlay />}</figure>;
}
export default function HeroM() {
  const R = useMemo(() => rows(2), []), [hot, setHot] = useState(""), ring = useRef<HTMLDivElement | null>(null), box = useRef<HTMLDivElement | null>(null), radius = Math.max(...R.map((x) => x.w)) / (2 * Math.PI);
  useEffect(() => {
    const el = ring.current, host = box.current; if (!el || !host) return; const lines = Array.from(el.children) as HTMLElement[]; let a = 0, v = reduced() ? 0 : 26, raf = 0, last = 0, drag: number | null = null, seen = true; const base = reduced() ? 0 : 2.6;
    const draw = () => lines.forEach((l, k) => { l.style.transform = `rotateY(${k % 2 ? -a * 0.8 - 20 : a}deg)`; }); draw();
    // which piece is under the pointer: worked out here, because a browser does not find pieces that stand behind their own frame
    const at = { x: 0, y: 0, in: false }; let looked = 0; const look = (now: number) => { if (now - looked < 90) return; looked = now; if (!at.in || drag !== null) return setHot(""); for (let k = 0; k < lines.length; k++) { const ang = k % 2 ? -a * 0.8 - 20 : a; for (const f of Array.from(lines[k].children) as HTMLElement[]) { if (Math.cos(((+f.dataset.turn! + ang) * Math.PI) / 180) < 0.5) continue; const b = f.getBoundingClientRect(); if (at.x > b.left && at.x < b.right && at.y > b.top && at.y < b.bottom) return setHot(f.dataset.src!); } } setHot(""); };
    const over = (e: PointerEvent) => { if (e.pointerType === "mouse") Object.assign(at, { x: e.clientX, y: e.clientY, in: true }); }, out = () => { at.in = false; };
    const tick = (now: number) => { raf = 0; const dt = Math.min(0.05, last ? (now - last) / 1000 : 0); last = now; if (drag === null) { v += (base - v) * Math.min(1, dt * 1.6); a += v * dt; } draw(); look(now); go(); }; const go = () => { if (seen && !raf) raf = requestAnimationFrame(tick); };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; last = 0; go(); }); io.observe(host);
    const down = (e: PointerEvent) => { drag = e.clientX; host.dataset.drag = "1"; }, move = (e: PointerEvent) => { if (drag === null) return; const d = ((e.clientX - drag) / host.clientWidth) * 58; drag = e.clientX; a -= d; v = -d * 40; }, up = () => { drag = null; v = Math.max(-60, Math.min(60, v)); delete host.dataset.drag; };
    host.addEventListener("pointermove", over); host.addEventListener("pointerleave", out); host.addEventListener("pointerdown", down); addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", up); go();
    return () => { cancelAnimationFrame(raf); io.disconnect(); host.removeEventListener("pointermove", over); host.removeEventListener("pointerleave", out); host.removeEventListener("pointerdown", down); removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); };
  }, []);
  return (
    <Scene room="ink" className="hs heroM" label="First screen" at={0}>
      <div className="k-in heroM-top" data-penn-stage="">
        <h1 className="k-h1">The last marketing <br />team you&rsquo;ll ever hire.</h1>
        <div><p className="hs-line"><b>Emails, posts, articles and films for your company, at 2 people or at 50.</b> Below is our own: {COUNT.articles} articles, {COUNT.films} films and {COUNT.posts} posts that three people made in two months.</p><FreeButton /></div>
      </div>
      <div className="heroM-box" ref={box} role="img" aria-label="A round wall of articles, films and LinkedIn posts we made for ourselves"><div className="heroM-ring" ref={ring} style={css({ "--r": `${radius}px` })}>{R.map((row, k) => { let at = 0; return <div key={k} className="heroM-row" style={css({ top: `${k * (H + GAP)}px` })}>{row.p.map((p, i) => { const mid = at + wide(p) / 2; at += wide(p) + GAP; return <Tile key={p.src} on={hot === p.src} p={p} i={i} r={radius} turn={(mid / row.w) * 360} />; })}</div>; })}</div></div>
    </Scene>
  );
}
