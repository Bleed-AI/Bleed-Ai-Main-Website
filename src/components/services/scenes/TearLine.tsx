"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import c from "./TearLine.module.css";

/**
 * Two printed pages on top of each other. The old one lies on top and is torn along its right edge; drag the tear to see more
 * of either page. The tear sits at --t percent of the width. It rests at 41 (35 on a phone, set in the stylesheet), so both pages show without scripts.
 */
type Page = { src: string; alt: string; name: string; date: string };

/** The same rough edge every time: how far each point is bitten in from the right, top to bottom. */
function edge(seed: number, amp: number, inset: number) {
  let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const out: string[] = [];
  let x = inset;
  for (let y = 0; y <= 100; y += 1.6 + r() * 2.2) { x = Math.max(0, Math.min(inset + amp, x + (r() - 0.5) * amp)); out.push(`calc(100% - ${x.toFixed(1)}px) ${y.toFixed(1)}%`); }
  return `polygon(0 0, ${out.join(", ")}, calc(100% - ${inset}px) 100%, 0 100%)`;
}
const PRINT = edge(811, 9, 13), FIBRE = edge(4177, 8, 2);

export default function TearLine({ before, after }: { before: Page; after: Page }) {
  const stage = useRef<HTMLDivElement | null>(null);
  const [t, setT] = useState<number | null>(null);
  const v = t ?? 41;
  const [mode, setMode] = useState<"rest" | "drag" | "go">("rest");
  const at = (e: PointerEvent) => { const b = stage.current!.getBoundingClientRect(); setT(Math.round(Math.max(0, Math.min(100, ((e.clientX - b.left) / b.width) * 100)) * 10) / 10); };
  return (
    <figure className={`${c.fig} rv`} data-mode={mode} style={t === null ? undefined : ({ "--t": t } as CSSProperties)}>
      <div className={c.table}>
        <div ref={stage} className={c.stage}
          onPointerDown={(e) => { if (e.button) return; e.currentTarget.setPointerCapture(e.pointerId); setMode("drag"); at(e); }}
          onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) at(e); }}
          onPointerUp={() => setMode("go")} onPointerCancel={() => setMode("go")}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={c.page} src={after.src} alt={after.alt} width={1440} height={900} draggable={false} />
          <div className={`${c.mover} ${c.shade}`} style={{ clipPath: FIBRE }} aria-hidden="true" />
          <div className={`${c.mover} ${c.fibre}`} style={{ clipPath: FIBRE }} aria-hidden="true" />
          <div className={c.mover} style={{ clipPath: PRINT }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={`${c.page} ${c.back}`} src={before.src} alt={before.alt} width={1440} height={900} draggable={false} />
          </div>
        </div>
        <div className={`${c.mover} ${c.rail}`} aria-hidden="true">
          <span className={c.grip}><svg viewBox="0 0 40 26"><path d="M37 8.2C27 7.4 14 8.4 3.4 7.8M9.2 2.6C7 4.2 5 5.9 3 7.8 5.2 9.5 7.4 11.2 9.6 13M3 19.2C13 20 26 18.8 36.6 19.4M30.8 14C33 15.8 35 17.5 37 19.4 34.8 21 32.6 22.6 30.4 24.4" /></svg></span>
        </div>
      </div>
      <figcaption className={c.foot}>
        <button type="button" onClick={() => { setMode("go"); setT(100); }}><b>{before.name}</b><span>{before.date}</span></button>
        <input type="range" aria-label="Move the tear between the old page and the new one" min={0} max={100} step={1} value={v} onChange={(e) => { setMode("drag"); setT(+e.target.value); }}
          aria-valuetext={`${Math.round(v)} percent old page, ${100 - Math.round(v)} percent new page`} className={c.range} />
        <button type="button" onClick={() => { setMode("go"); setT(0); }}><b>{after.name}</b><span>{after.date}</span></button>
      </figcaption>
    </figure>
  );
}
