"use client";

import { useState } from "react";
import { OUTBOUND_SPECIALIST, priceFor } from "@/lib/slots";

// Cost follows volume via the live prices in slots.ts (never a slider the prospect can drag down).
// One email campaign service reaches about 750 buyers a month (2 emails each). Up to 8 services we price
// them as services; above that the Outbound Specialist level that covers the volume (Taha 2026-10-30).
function planFor(leads: number): { key: string; price: number } {
  const services = Math.max(2, Math.ceil(leads / 750));
  if (services <= 8) return { key: "services", price: priceFor(services) };
  const level = leads * 2 <= 12000 ? OUTBOUND_SPECIALIST.monthly[1] : OUTBOUND_SPECIALIST.monthly[2];
  return { key: level.id, price: level.price };
}

const money = (n: number): string =>
  n >= 1e6
    ? "$" + (n / 1e6).toFixed(n >= 1e7 ? 1 : 2).replace(/\.0+$/, "") + "M"
    : "$" + Math.round(n).toLocaleString();
const moneyK = (n: number): string =>
  n >= 1e6
    ? "$" + (n / 1e6).toFixed(1).replace(/\.0$/, "") + "M"
    : n >= 1000
    ? "$" + Math.round(n / 1000) + "K"
    : "$" + Math.round(n);
const int = (n: number): string => Math.round(n).toLocaleString();

function Arrow() {
  return (
    <div className="arrow">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </div>
  );
}

interface SliderProps {
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}

function Slider({ label, value, display, min, max, step, onChange }: SliderProps) {
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <div className="field">
      <div className="field-top">
        <span className="field-label">{label}</span>
        <span className="field-val mono">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ ["--fill" as string]: `${fill}%` } as React.CSSProperties}
      />
    </div>
  );
}

export default function RoiCalculator() {
  const [leads, setLeads] = useState(3000);
  const [deal, setDeal] = useState(5000);
  const [closeRate, setCloseRate] = useState(25);
  const [pos, setPos] = useState(0.5);
  const [book, setBook] = useState(25);

  const plan = planFor(leads);
  const replies = leads * (pos / 100);
  const meetings = replies * (book / 100);
  const clients = meetings * (closeRate / 100);
  const revMonth = clients * deal;
  const revYear = revMonth * 12;
  const roi = revYear / (plan.price * 12);
  const cpm = meetings > 0 ? plan.price / meetings : 0;

  const pipe = [
    { n: int(leads), l: "LEADS / MO" },
    { n: int(replies), l: "REPLIES" },
    { n: int(meetings), l: "MEETINGS" },
    { n: clients < 10 ? clients.toFixed(1) : int(clients), l: "NEW CLIENTS" },
    { n: moneyK(revMonth), l: "REVENUE / MO", out: true },
  ];

  return (
    <div className="roi-calc">
      <div className="roi-hero">
        <h1>
          Feed it cold emails.<br />
          <span className="ps-swap">Watch revenue come out.</span>
        </h1>
        <p className="roi-sub">Set your numbers and see what a campaign could realistically return. Everything updates live.</p>
      </div>

      {/* RESULT STAGE */}
      <div className="stage">
        <div className="stage-head">
          <div className="stage-cap">Projected new revenue / year</div>
          <div className="bigrev mono">{money(revYear)}</div>
          <div className="stage-meta">
            <span className="chip roi">
              Return&nbsp;<b className="mono">{(roi >= 10 ? Math.round(roi) : roi.toFixed(1)) + "x"}</b>
            </span>
            <span className="chip">
              Cost / meeting&nbsp;<b className="mono">{money(cpm)}</b>
            </span>
          </div>
        </div>

        <div className="pipe">
          {pipe.map((node, i) => (
            <div key={node.l} style={{ display: "contents" }}>
              <div className={`node${node.out ? " out" : ""}`}>
                <div className="n mono">{node.n}</div>
                <div className="l">{node.l}</div>
              </div>
              {i < pipe.length - 1 && <Arrow />}
            </div>
          ))}
        </div>
      </div>

      {/* CONTROLS */}
      <div className="controls">
        <div className="ctrl-head">Tune your numbers</div>

        <div className="sliders">
          <Slider label="Leads contacted / month" value={leads} display={leads.toLocaleString()} min={750} max={12500} step={250} onChange={setLeads} />
          <Slider label="Customer lifetime value" value={deal} display={"$" + deal.toLocaleString()} min={1000} max={25000} step={500} onChange={setDeal} />
          <Slider label="Your close rate" value={closeRate} display={closeRate + "%"} min={5} max={45} step={1} onChange={setCloseRate} />
          <Slider label="Positive reply rate" value={pos} display={pos + "%"} min={0.2} max={1.5} step={0.1} onChange={setPos} />
          <Slider label="Appointment booking rate" value={book} display={book + "%"} min={10} max={50} step={1} onChange={setBook} />
        </div>
      </div>

      <div className="cta-row">
        <a className="hl-btn" href="/free-build/">Get your first build free →</a>
        <a className="hl-link" href="/outbound/">See the outbound plans</a>
      </div>

      <div className="disc">
        Honest estimates to sanity-check the opportunity, not a guarantee. Real results depend on your offer, market, list
        quality, and how fast your team follows up. Everything updates live as you move the sliders.
      </div>

      <style>{`
        .roi-calc { position: relative; z-index: 1; max-width: 760px; margin: 0 auto; padding: calc(58px + 56px) 20px 96px; --edge: 0 1px 2px rgb(var(--shadow-rgb, 14 14 16) / .14), 4px 5px 0 -1px var(--paper), 4px 5px 1px -1px rgb(var(--shadow-rgb, 14 14 16) / .2); }
        .roi-calc .mono { font-variant-numeric: tabular-nums; }

        .roi-hero { text-align: center; padding: 0; }
        .roi-calc h1 { font-size: clamp(34px,5vw,52px); font-weight: 600; line-height: 1.18; letter-spacing: -0.02em; color: var(--ink); margin: 0; }
        .roi-sub { font-size: 17px; color: var(--sub); max-width: 520px; margin: 20px auto 0; line-height: 1.65; }

        .roi-calc .stage { margin: 56px 0 28px; background: var(--surface-elevated, #fff); border-radius: 3px 6px 4px 5px; padding: 28px 24px 24px; position: relative; box-shadow: var(--edge); }
        .roi-calc .stage::before { content: ""; position: absolute; z-index: 2; top: -10px; left: 50%; width: 84px; height: 22px; margin-left: -42px; background: color-mix(in srgb, var(--paper) 92%, transparent); rotate: -2.5deg; box-shadow: 0 1px 2px rgb(var(--shadow-rgb, 14 14 16) / .16); }
        .roi-calc .stage-head { text-align: center; position: relative; margin-bottom: 20px; }
        .roi-calc .stage-cap { font-size: 15px; font-weight: 600; color: var(--sub); margin-bottom: 6px; }
        .roi-calc .bigrev { font-size: clamp(44px,7vw,68px); font-weight: 700; letter-spacing: -0.035em; line-height: 1; color: var(--ink); }
        .roi-calc .stage-meta { display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; margin-top: 16px; }
        .roi-calc .chip { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 500; padding: 6px 14px; background: var(--paper); border-radius: 3px 6px 4px 5px; box-shadow: 0 1px 1px rgb(var(--shadow-rgb, 14 14 16) / .10), 0 3px 6px rgb(var(--shadow-rgb, 14 14 16) / .12); color: var(--ink); }
        .roi-calc .chip b { color: var(--ink); font-weight: 700; }
        .roi-calc .chip.roi b { color: var(--red); }

        .roi-calc .pipe { display: flex; align-items: stretch; gap: 0; position: relative; margin-top: 10px; }
        .roi-calc .node { flex: 1; text-align: center; background: var(--paper); border-radius: 3px 6px 4px 5px; padding: 12px 6px; position: relative; z-index: 1; box-shadow: 0 1px 1px rgb(var(--shadow-rgb, 14 14 16) / .10), 0 3px 6px rgb(var(--shadow-rgb, 14 14 16) / .12); }
        .roi-calc .node .n { font-size: clamp(16px,2.2vw,22px); font-weight: 700; letter-spacing: -.02em; color: var(--ink); }
        .roi-calc .node .l { font-size: 11px; font-weight: 600; color: var(--sub); margin-top: 4px; letter-spacing: .04em; }
        .roi-calc .node.out { background: var(--surface-elevated, #fff); }
        .roi-calc .node.out .n { color: var(--red); }
        .roi-calc .arrow { display: flex; align-items: center; justify-content: center; width: 26px; color: var(--ink); flex-shrink: 0; z-index: 1; }
        .roi-calc .arrow svg { width: 16px; height: 16px; }

        .roi-calc .controls { background: var(--surface-elevated, #fff); border-radius: 3px 6px 4px 5px; padding: 26px 28px 24px; margin-bottom: 40px; box-shadow: var(--edge); }
        .roi-calc .ctrl-head { font-size: 18px; font-weight: 600; letter-spacing: -.01em; color: var(--ink); margin-bottom: 20px; }

        .roi-calc .sliders { display: grid; grid-template-columns: 1fr 1fr; gap: 22px 32px; }
        .roi-calc .field-top { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin-bottom: 10px; }
        .roi-calc .field-label { font-size: 15px; font-weight: 500; color: var(--ink); }
        .roi-calc .field-val { font-size: 16px; font-weight: 700; color: var(--ink); }
        .roi-calc input[type=range] { -webkit-appearance: none; appearance: none; width: 100%; height: 6px; border-radius: 3px; background: linear-gradient(90deg, var(--red) var(--fill,40%), var(--line-2, #d4d4da) var(--fill,40%)); outline: none; margin: 8px 0; }
        .roi-calc input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 22px; height: 22px; border-radius: 4px 6px 5px 6px; background: var(--surface-elevated, #fff); border: 2px solid var(--ink); cursor: pointer; box-shadow: 0 2px 0 rgb(var(--shadow-rgb, 14 14 16) / .2), 0 4px 8px rgb(var(--shadow-rgb, 14 14 16) / .16); }
        .roi-calc input[type=range]::-moz-range-thumb { width: 18px; height: 18px; border-radius: 4px 6px 5px 6px; background: var(--surface-elevated, #fff); border: 2px solid var(--ink); cursor: pointer; }
        .roi-calc input[type=range]:focus-visible { outline: 2px solid var(--red); outline-offset: 6px; }

        .roi-calc .cta-row { display: flex; gap: 28px; align-items: center; justify-content: center; flex-wrap: wrap; }
        .roi-calc .disc { text-align: center; color: var(--sub); font-size: 14px; max-width: 620px; margin: 40px auto 0; line-height: 1.6; }

        @media (max-width: 760px) {
          .roi-calc { padding-top: calc(56px + 40px); padding-bottom: 64px; }
          .roi-calc .stage { margin-top: 40px; }
          .roi-calc .pipe { flex-direction: column; gap: 0; }
          .roi-calc .arrow { width: 100%; height: 24px; transform: rotate(90deg); }
          .roi-calc .sliders { grid-template-columns: 1fr; }
          .roi-calc .controls { padding: 22px 18px 20px; }
        }
      `}</style>
    </div>
  );
}
