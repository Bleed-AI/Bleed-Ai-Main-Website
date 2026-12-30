"use client";

// Where do the visitors come from? One slider: your visits a month. Black is what you have, red is what we bring.
// Line width shows where the first effort goes. It is our rule of thumb, not a measurement, and the page says so.

import { useState } from "react";
import { Section, SectionHead } from "@/components/paper";

const PICKS = [200, 2000, 20000];
const LO = Math.log(50), HI = Math.log(50000);
const toV = (p: number) => { const v = Math.exp(LO + (p / 100) * (HI - LO)); const s = v < 500 ? 10 : v < 5000 ? 100 : 1000; return Math.round(v / s) * s; };
const toP = (v: number) => ((Math.log(v) - LO) / (HI - LO)) * 100;

export default function Routes() {
  const [v, setV] = useState(200);
  const t = Math.min(1, Math.max(0, toP(v) / 100));
  const few = v < 1000, many = v >= 5000;
  const n = v.toLocaleString("en-US");
  const names = Math.max(1, Math.round(v / 100));
  const roads = [
    { k: "own", label: "Visits you have", w: 3 + 58 * t * t, note: `${n} a month` },
    { k: "art", label: "Articles", w: 15, note: "Up to 1 new one a week" },
    { k: "post", label: "Giveaway posts", w: 7 + 26 * (1 - t), note: "Your LinkedIn, your yes" },
    { k: "li", label: "LinkedIn requests", w: 4 + 24 * (1 - t), note: "Up to 600 a month" },
    { k: "mail", label: "Emails", w: 3 + 19 * (1 - t), note: "Up to 5,000 a month" },
  ];
  const GAP = 5, H = 400, step = H / roads.length;
  const sum = roads.reduce((a, r) => a + r.w, 0) + GAP * 4;
  let y1 = H / 2 - sum / 2;

  return (
    <Section id="visitors" tone="paper" seed={14} className="ib-routes">
      <div className="ib-routes-h">
      <SectionHead title="And if almost nobody visits your site yet?" sub="Then a better page alone won't save you. We go and get the people too. Move it to where you are." />
      <div className="ib-visits">
        <label htmlFor="ib-visits"><b>{n}</b> visits a month</label>
        <input id="ib-visits" type="range" className="ib-range" min={0} max={100} step={0.5} value={toP(v)} style={{ "--v": `${toP(v)}%` } as React.CSSProperties} onChange={(e) => setV(toV(+e.target.value))} aria-valuetext={`${n} visits a month`} />
        <div>{PICKS.map((p) => <button key={p} type="button" aria-pressed={v === p} onClick={() => setV(p)}>{p.toLocaleString("en-US")}</button>)}</div>
      </div>
      </div>

      <div className="ib-map">
        <ul className="ib-from">
          {roads.map((r) => (
            <li key={r.k} className={r.k === "own" ? "is-own" : ""}><b>{r.label}</b><span>{r.note}</span><i style={{ height: Math.max(3, r.w * 0.5) }} aria-hidden="true" /></li>
          ))}
        </ul>
        <svg className="ib-roads" viewBox={`0 0 520 ${H}`} preserveAspectRatio="none" aria-hidden="true">
          {roads.map((r, i) => {
            const y0 = step * i + step / 2, a = y1 + r.w / 2;
            y1 += r.w + GAP;
            return <path key={r.k} d={`M0 ${y0}C250 ${y0} 270 ${a} 520 ${a}`} strokeWidth={r.w} className={r.k === "own" ? "is-own" : ""} />;
          })}
        </svg>
        <div className="ib-to">
          <div className="ib-to-c">
            <span>Your page</span>
            <b>Asks for one thing</b>
            <span>and the calculator</span>
            <b>gives them a reason to</b>
          </div>
          <p>If 1 visitor in 100 leaves a name, <b>{n} visits is {names} {names === 1 ? "name" : "names"} a month.</b> Only a sum. Yours could be lower.</p>
        </div>
      </div>
      <p className="ib-key"><span className="is-own">What you have</span><span>What we bring</span><em>Thicker means more of the early work goes there. Our rule of thumb.</em></p>

      <div className="ib-verdict" aria-live="polite">
        <h3>{few ? `At ${n} visits, most of the work goes into bringing people.` : many ? `At ${n} visits, we start with the page they already read.` : `At ${n} visits, we do both at once.`}</h3>
        <p>{few
          ? "The page and the calculator are built in month one, because people need somewhere to land. From month two, that work turns into posts, LinkedIn requests and emails that send them there."
          : many
            ? "Your busiest page gets rebuilt first, and the calculator goes on it. After that: the next page, or a quiz for a different buyer. Articles keep new readers coming."
            : "The page gets rebuilt for the people who come already. From month two, posts and articles bring more of the right ones."}</p>
      </div>
    </Section>
  );
}
