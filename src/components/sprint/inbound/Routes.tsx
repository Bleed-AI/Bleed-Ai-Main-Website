"use client";

// Where do the visitors come from? One slider: your visits a month. White is what you have, red is what we bring.
// Line width shows where the first effort goes. It is our rule of thumb, not a measurement, and the page says so.

import { useState } from "react";
import { Section, SectionHead } from "@/components/paper";
import { Written } from "./Pen";

const PICKS = [200, 2000, 20000];
const LO = Math.log(50), HI = Math.log(50000);
const toV = (p: number) => { const v = Math.exp(LO + (p / 100) * (HI - LO)); const s = v < 500 ? 10 : v < 5000 ? 100 : 1000; return Math.round(v / s) * s; };
const toP = (v: number) => ((Math.log(v) - LO) / (HI - LO)) * 100;

export default function Routes() {
  const [v, setV] = useState(200);
  const t = Math.min(1, Math.max(0, toP(v) / 100));
  const n = v.toLocaleString("en-US");
  const names = Math.max(1, Math.round(v / 100));
  const roads = [
    { k: "own", s: "Yours", label: "Visits you have", w: 3 + 64 * t * t },
    { k: "art", s: "Articles", label: "Articles", w: 15 },
    { k: "post", s: "Posts", label: "Posts that give away a guide", w: 7 + 30 * (1 - t) },
    { k: "li", s: "LinkedIn", label: "LinkedIn invitations", w: 4 + 27 * (1 - t) },
    { k: "mail", s: "Emails", label: "Emails", w: 3 + 22 * (1 - t) },
  ];
  const GAP = 5, H = 380, step = H / roads.length;
  let x1 = 175 - (roads.reduce((a, r) => a + r.w * 0.86, 0) + 12) / 2;
  let y1 = H / 2 - (roads.reduce((a, r) => a + r.w, 0) + GAP * 4) / 2;

  return (
    <Section id="visitors" tone="ink" seed={14} className="ib-routes">
      <div className="ib-routes-h">
        <SectionHead title="And if almost nobody visits your site yet?" sub="Then a better page alone won't save you. We go and get the people too." />
        <div className="ib-visits">
          <label htmlFor="ib-visits"><b>{n}</b> visits a month</label>
          <input id="ib-visits" type="range" className="ib-range" min={0} max={100} step={0.5} value={toP(v)} style={{ "--v": `${toP(v)}%` } as React.CSSProperties} onChange={(e) => setV(toV(+e.target.value))} aria-valuetext={`${n} visits a month`} data-press="the visits" />
          <div>{PICKS.map((p) => <button key={p} type="button" aria-pressed={v === p} onClick={() => setV(p)} data-press="the visits">{p.toLocaleString("en-US")}</button>)}</div>
        </div>
      </div>

      <div className="ib-map">
        <ul className="ib-from">
          {roads.map((r) => <li key={r.k} className={r.k === "own" ? "is-own" : ""}><b>{r.label}</b><i style={{ height: Math.max(3, r.w * 0.55) }} aria-hidden="true" /></li>)}
        </ul>
        <svg className="ib-roads" viewBox={`0 0 560 ${H}`} preserveAspectRatio="none" aria-hidden="true">
          {roads.map((r, i) => {
            const y0 = step * i + step / 2, a = y1 + r.w / 2;
            y1 += r.w + GAP;
            return <path key={r.k} d={`M0 ${y0}C270 ${y0} 290 ${a} 560 ${a}`} strokeWidth={r.w} className={r.k === "own" ? "is-own" : ""} />;
          })}
        </svg>
        <div className="ib-roads-m" aria-hidden="true">
          <div>{roads.map((r) => <b key={r.k}>{r.s}</b>)}</div>
          <svg viewBox="0 0 350 190" preserveAspectRatio="none">
            {roads.map((r, i) => {
              const x0 = 35 + 70 * i, k = 0.86, a2 = x1 + (r.w * k) / 2;
              x1 += r.w * k + 3;
              return <path key={r.k} d={`M${x0} 0C${x0} 105 ${a2} 85 ${a2} 190`} strokeWidth={r.w * k} className={r.k === "own" ? "is-own" : ""} />;
            })}
          </svg>
        </div>
        <div className="ib-to">
          <span>If 1 visitor in 100 leaves a name, your {n} make</span>
          <b><Written text={String(names)} /></b>
          <span>{names === 1 ? "name" : "names"} a month. Only a sum. Yours could be lower.</span>
        </div>
      </div>
      <p className="ib-verdict" aria-live="polite">{v < 1000
        ? "Here most of the work goes into the red lines. Your page gets built first, so people have somewhere to land."
        : v >= 5000
          ? "Here we start with the page they already read. The red lines come after."
          : "Here we do both: the page for the people you have, the red lines for the ones you don\u2019t."} <span>Thicker means more of the early work. Our rule of thumb.</span></p>
    </Section>
  );
}
