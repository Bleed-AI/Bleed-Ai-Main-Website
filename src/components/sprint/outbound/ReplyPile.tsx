"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { PILE, TOTAL, PEOPLE, YES, ARTICLE, type Kind } from "./data";
import { rng } from "./useSeen";

/**
 * Showpiece two. 3,842 real first replies, one mark each, on a canvas. They land mixed, sort themselves by kind, the ones from
 * nobody you can sell to drop off, and the 343 who asked to see more are left. Counts come from the published article.
 * No library: one timer while something moves, nothing when it rests. Reduced motion shows the last step.
 */
const STEPS = [
  { n: TOTAL, tab: "All of it", big: "replies came back.", say: "A report that counts everything stops here." },
  { n: TOTAL, tab: "Sort it", big: "replies, sorted.", say: "Four in ten are away. One in five has left the company. Press a pile to read one." },
  { n: PEOPLE, tab: "People", big: "came from a person.", say: "The other 69% came from nobody you can sell to." },
  { n: YES, tab: "Worth a call", big: "said yes, show me.", say: "Not sales yet: they asked to see what was on offer. These are the ones we stay on until there's a call." },
];
const INK: Record<Kind, string> = { away: "#B9B2A2", gone: "#8F8878", machine: "#CDC6B5", no: "#17171A", stop: "#4A4A52", other: "#85858E", yes: "#C4161C" };
const DEAD = new Set<Kind>(["away", "gone", "machine"]);
type Lab = { k: Kind; x: number; y: number; w: number };

export default function ReplyPile() {
  const box = useRef<HTMLDivElement | null>(null), cv = useRef<HTMLCanvasElement | null>(null);
  const [step, setStep] = useState(3), [labs, setLabs] = useState<Lab[]>([]), [shown, setShown] = useState(YES), [open, setOpen] = useState<Kind>("yes");
  const S = useRef<{ kinds: Uint8Array; order: Uint16Array; from: Float32Array; to: Float32Array; now: Float32Array; delay: Float32Array; w: number; h: number; raf: number; t0: number; calm: boolean } | null>(null);
  const stepRef = useRef(3), timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const layout = useCallback((st: number, w: number, h: number) => {
    const s = S.current!; const to = new Float32Array(TOTAL * 4); const L: Lab[] = []; const phone = w < 640;
    // x, y, size, alpha
    const put = (i: number, x: number, y: number, z: number, a: number) => { to[i * 4] = x; to[i * 4 + 1] = y; to[i * 4 + 2] = z; to[i * 4 + 3] = a; };
    const grid = (ids: number[], x0: number, y0: number, cols: number, cell: number, z: number, down = true, rows = 0) =>
      ids.forEach((id, j) => { const a = down ? j % cols : Math.floor(j / rows), b = down ? Math.floor(j / cols) : j % rows; put(id, x0 + a * cell, y0 + b * cell, z, 1); });
    const by = PILE.map((_, k) => { const r: number[] = []; for (let i = 0; i < TOTAL; i++) if (s.kinds[i] === k) r.push(i); return r; });
    if (st === 0) {
      const cell = Math.sqrt((w * (h - 8)) / TOTAL) * 0.985, cols = Math.floor(w / cell);
      grid(Array.from(s.order), (w - cols * cell) / 2, 4, cols, cell, cell * 0.72);
      return { to, L };
    }
    const live = st === 1 ? [0, 1, 2, 3, 4, 5, 6] : st === 2 ? [3, 4, 5, 6] : [6];
    const n = live.reduce((a, k) => a + PILE[k].n, 0);
    if (st === 3) {
      const cell = Math.min(phone ? 17 : 26, Math.sqrt((w * (h - 20)) / n) * 0.96), cols = Math.floor(w / cell);
      grid(by[6], (w - cols * cell) / 2, (h - Math.ceil(n / cols) * cell) / 2, cols, cell, cell * 0.7);
    } else if (!phone) {
      const gap = 16, top = 62, H = h - top - 6, W = w - gap * (live.length - 1);
      let cell = Math.min(20, Math.sqrt((W * H) / n) * 0.99); let rows = Math.floor(H / cell);
      const width = () => live.reduce((a, k) => a + Math.ceil(PILE[k].n / rows), 0) * cell;
      while (width() > W) { cell -= 0.1; rows = Math.floor(H / cell); }
      let x = (w - width() - gap * (live.length - 1)) / 2;
      live.forEach((k) => { const c = Math.ceil(PILE[k].n / rows); grid(by[k], x, top, 0, cell, cell * 0.72, false, rows); L.push({ k: PILE[k].k, x, y: 0, w: c * cell }); x += c * cell + gap; });
    } else {
      const lab = 34, H = h - lab * live.length - 6; let cell = Math.min(11, Math.sqrt((w * H) / n) * 0.99); let cols = Math.floor(w / cell);
      const tall = () => live.reduce((a, k) => a + Math.ceil(PILE[k].n / cols), 0) * cell;
      while (tall() > H) { cell -= 0.05; cols = Math.floor(w / cell); }
      let y = 0;
      live.forEach((k) => { L.push({ k: PILE[k].k, x: 0, y, w }); y += lab; grid(by[k], 0, y, cols, cell, cell * 0.72); y += Math.ceil(PILE[k].n / cols) * cell; });
    }
    // everybody who is not in this step drops off the table
    by.forEach((ids, k) => { if (!live.includes(k)) ids.forEach((id) => put(id, s.now[id * 4] + ((id % 7) - 3) * 5, h + 30 + (id % 60), s.now[id * 4 + 2] || 5, 0)); });
    return { to, L };
  }, []);

  const draw = useCallback(() => {
    const s = S.current, c = cv.current; if (!s || !c) return; const g = c.getContext("2d")!; const d = window.devicePixelRatio || 1;
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, s.w, s.h);
    for (let k = 0; k < PILE.length; k++) {
      g.fillStyle = INK[PILE[k].k];
      for (let i = 0; i < TOTAL; i++) { if (s.kinds[i] !== k) continue; const o = i * 4, a = s.now[o + 3]; if (a < 0.02) continue; g.globalAlpha = a; const z = s.now[o + 2]; g.fillRect(s.now[o], s.now[o + 1], z, z); }
    }
    g.globalAlpha = 1;
  }, []);

  const go = useCallback((st: number, instant = false) => {
    const s = S.current; if (!s) return; stepRef.current = st; setStep(st);
    const { to, L } = layout(st, s.w, s.h); setLabs(L); cancelAnimationFrame(s.raf);
    if (instant || s.calm) { s.now.set(to); setShown(STEPS[st].n); draw(); return; }
    s.from.set(s.now); s.to.set(to); s.t0 = performance.now(); const n0 = Number(cv.current?.dataset.n ?? TOTAL), n1 = STEPS[st].n;
    const D = 900, spread = 700;
    const tick = (t: number) => {
      const e = t - s.t0; let busy = false;
      for (let i = 0; i < TOTAL; i++) {
        const o = i * 4; let p = (e - s.delay[i] * spread) / D; if (p < 1) busy = true; p = p < 0 ? 0 : p > 1 ? 1 : p;
        const falls = s.to[o + 3] === 0 && s.from[o + 3] > 0; const q = falls ? p * p : p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        for (let j = 0; j < 4; j++) s.now[o + j] = s.from[o + j] + (s.to[o + j] - s.from[o + j]) * (falls && j === 3 ? Math.max(0, p * 3 - 2) : q);
      }
      draw(); const m = Math.min(1, e / 600), v = Math.round(n0 + (n1 - n0) * (1 - Math.pow(1 - m, 3))); setShown(v); if (cv.current) cv.current.dataset.n = String(v);
      if (busy) s.raf = requestAnimationFrame(tick); else { setShown(n1); if (cv.current) cv.current.dataset.n = String(n1); }
    };
    s.raf = requestAnimationFrame(tick);
  }, [draw, layout]);

  const play = useCallback(() => {
    timers.current.forEach(clearTimeout); go(0, true); if (cv.current) cv.current.dataset.n = String(TOTAL);
    timers.current = [setTimeout(() => go(1), 1300), setTimeout(() => go(2), 5600), setTimeout(() => go(3), 9200)];
  }, [go]);

  useEffect(() => {
    const el = box.current, c = cv.current; if (!el || !c) return;
    const r = rng(11), kinds = new Uint8Array(TOTAL), order = new Uint16Array(TOTAL), delay = new Float32Array(TOTAL); let i = 0;
    PILE.forEach((p, k) => { for (let j = 0; j < p.n; j++) kinds[i++] = k; });
    for (let j = 0; j < TOTAL; j++) { order[j] = j; delay[j] = r(); }
    for (let j = TOTAL - 1; j > 0; j--) { const m = Math.floor(r() * (j + 1)); const x = order[j]; order[j] = order[m]; order[m] = x; }
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    S.current = { kinds, order, delay, from: new Float32Array(TOTAL * 4), to: new Float32Array(TOTAL * 4), now: new Float32Array(TOTAL * 4), w: 0, h: 0, raf: 0, t0: 0, calm };
    const size = () => { const b = el.getBoundingClientRect(); const s = S.current!; if (b.width < 60 || b.height < 60) return; if (Math.abs(b.width - s.w) < 1 && s.h) return; const d = window.devicePixelRatio || 1; s.w = b.width; s.h = b.height; c.width = Math.round(b.width * d); c.height = Math.round(b.height * d); go(stepRef.current, true); };
    stepRef.current = calm ? 3 : 0; size(); const ro = new ResizeObserver(size); ro.observe(el);
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); if (!calm) play(); } }, { threshold: 0.45 }); io.observe(el);
    const t = timers;
    return () => { ro.disconnect(); io.disconnect(); t.current.forEach(clearTimeout); if (S.current) cancelAnimationFrame(S.current.raf); };
  }, [go, play]);

  const pick = (st: number) => { timers.current.forEach(clearTimeout); go(st); };
  const o = PILE.find((p) => p.k === open)!; const pct = (n: number) => `${Math.round((n / TOTAL) * 100)}%`;
  return (
    <div className="ox-pile">
      <div className="ox-pilehead">
        <p className="ox-bignum"><b>{shown.toLocaleString("en-US")}</b><span>{STEPS[step].big}</span></p>
        <p className="ox-pilesay" role="status">{STEPS[step].say}</p>
      </div>
      <div className="ox-steps" role="group" aria-label="Steps of the count">
        {STEPS.map((x, i) => <button key={x.tab} type="button" aria-pressed={step === i} onClick={() => pick(i)}>{x.tab}</button>)}
        <button type="button" className="ox-again" onClick={play} aria-label="Play it again"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.2 6.6A7 7 0 1 1 3 11.4M4 2.4 4.3 6.9 8.7 6.5" /></svg></button>
      </div>
      <div ref={box} className="ox-field">
        <canvas ref={cv} aria-hidden="true" />
        {labs.map((l) => { const p = PILE.find((x) => x.k === l.k)!; return (
          <button key={`${step}${l.k}`} type="button" className={`ox-lab ${open === l.k ? "is-on" : ""}`} style={{ left: l.x, top: l.y, width: Math.max(l.w, 1) }} onClick={() => setOpen(l.k)} aria-label={`${p.label}: ${p.n}`}>
            <b>{p.n.toLocaleString("en-US")}</b> <span>{p.short}</span>
          </button>); })}
      </div>
      <div className="ox-note" aria-live="polite">
        <p className="ox-notek"><i style={{ background: INK[o.k] }} />{o.label}, {o.n.toLocaleString("en-US")} ({pct(o.n)})</p>
        {o.said && <p className="ox-said">&ldquo;{o.said}&rdquo;</p>}
        <p className="ox-notew">{o.note}</p>
      </div>
      <p className="pp-small ox-src">Real first replies to cold emails, from our campaigns and our clients&rsquo; campaigns, 15 August to 22 December 2026. The quotes are real, the names stay out. <a className="pp-link" href={ARTICLE}>How we sorted them</a></p>
    </div>
  );
}
