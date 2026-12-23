"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import r from "@/components/doors/RoiCalculator.module.css";

/**
 * A paper adding machine: emails go in at the top, the sliders sit on the body, the sum prints on a strip.
 * The first sum is in the page itself, so it reads without JavaScript.
 */
const money = (n: number) =>
  n >= 1e9 ? `$${(n / 1e9).toFixed(1).replace(/\.0$/, "")}B` : n >= 1e6 ? `$${(n / 1e6).toFixed(n >= 1e7 ? 1 : 2).replace(/\.?0+$/, "")}M` : `$${Math.round(n).toLocaleString("en-US")}`;
const count = (n: number) => (n < 10 ? n.toFixed(2).replace(/\.?0+$/, "") : Math.round(n).toLocaleString("en-US"));
const digits = (v: string) => v.replace(/[^\d]/g, "").replace(/^0+(?=\d)/, "").slice(0, 8);
const commas = (v: string) => (v ? Number(v).toLocaleString("en-US") : "");

function Slider({ id, label, why, value, display, min, max, step, onChange }: {
  id: string; label: string; why: ReactNode; value: number; display: string; min: number; max: number; step: number; onChange: (v: number) => void;
}) {
  return (
    <div className={r.row} data-row="">
      <div className={r.top}><label htmlFor={id}>{label}</label><output htmlFor={id}>{display}</output></div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={display} aria-describedby={`${id}-w`}
        onChange={(e) => onChange(Number(e.target.value))} style={{ "--fill": `${((value - min) / (max - min)) * 100}%` } as CSSProperties} />
      <p id={`${id}-w`}>{why}</p>
    </div>
  );
}

function Money({ id, label, why, value, onChange }: { id: string; label: string; why: ReactNode; value: string; onChange: (v: string) => void }) {
  return (
    <div className={r.row} data-row="">
      <div className={r.top}>
        <label htmlFor={id}>{label}</label>
        <span className={r.cash}><i aria-hidden="true">$</i><input id={id} type="text" inputMode="numeric" autoComplete="off" value={commas(value)} aria-describedby={`${id}-w`} onChange={(e) => onChange(digits(e.target.value))} /></span>
      </div>
      <p id={`${id}-w`}>{why}</p>
    </div>
  );
}

/** One printed line. The number prints again when it changes. */
const Line = ({ n, children }: { n: string; children: ReactNode }) => <li><span>{children}</span><b key={n}>{n}</b></li>;

export default function RoiCalculator() {
  const [people, setPeople] = useState(3000);
  const [reply, setReply] = useState(0.3);
  const [book, setBook] = useState(25);
  const [close, setClose] = useState(25);
  const [worth, setWorth] = useState("5000");
  const [cost, setCost] = useState("");

  const replies = people * (reply / 100), meetings = replies * (book / 100), customers = meetings * (close / 100);
  const month = customers * Number(worth || 0), year = month * 12, spend = Number(cost || 0);
  const back = spend ? month / spend : 0, perYear = Math.round(customers * 12);
  // On a phone a bar repeats the total while the strip is still below the screen. It sits at the bottom, and moves to the top
  // when the row in use is down there, so it never covers what is being moved.
  const [bar, setBar] = useState<"" | "low" | "high">("");
  const controls = useRef<HTMLDivElement>(null), total = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    let row: Element | null = null;
    const place = () => {
      if (!controls.current || !total.current) return;
      const c = controls.current.getBoundingClientRect(), h = window.innerHeight;
      const show = c.top < h * 0.7 && total.current.getBoundingClientRect().top > h - 30;
      setBar(!show ? "" : row && row.getBoundingClientRect().bottom > h - 96 && row.getBoundingClientRect().top < h ? "high" : "low");
    };
    const use = (e: Event) => { row = (e.target as Element).closest("[data-row]"); place(); };
    const el = controls.current;
    el?.addEventListener("pointerdown", use); el?.addEventListener("focusin", use);
    window.addEventListener("scroll", place, { passive: true }); window.addEventListener("resize", place); place();
    return () => { el?.removeEventListener("pointerdown", use); el?.removeEventListener("focusin", use); window.removeEventListener("scroll", place); window.removeEventListener("resize", place); };
  }, []);

  const envelopes = 2 + Math.round(((people - 750) / 11750) * 10);

  return (
    <div className={r.machine}>
      <div className={`${r.feed} rv`} aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <svg key={i} viewBox="0 0 92 62" className={i < envelopes ? r.in : ""} style={{ "--t": `${[-7, 5, -3, 8, -5, 4, -8, 6, -2, 7, -6, 3][i]}deg`, "--h": `${[14, 2, 24, 8, 18, 0, 20, 6, 26, 10, 16, 4][i]}px` } as CSSProperties}>
            <path d="M2 3l88-1 1 57-88 1z" className={r.env} /><path d="M3 4l43 31L90 3" className={r.flap} />
          </svg>
        ))}
      </div>
      <div className={r.body}>
        <div className={r.controls} ref={controls}>
          <Slider id="roi-people" label="People you email each month" value={people} display={people.toLocaleString("en-US")} min={750} max={12500} step={250} onChange={setPeople}
            why="Each person counts once, however many emails they get. 3,000 people is our Focused level on the outbound page, at two emails each." />
          <Slider id="roi-reply" label="Reply and are interested" value={reply} display={`${reply}%`} min={0.1} max={5} step={0.1} onChange={(v) => setReply(Math.round(v * 10) / 10)}
            why="We start at 3 people in 1,000. That is half of what one campaign of ours got (102 of 17,181 people). Another got 46 in 1,000 (529 of 11,436)." />
          <Slider id="roi-book" label="Of those, book a meeting" value={book} display={`${book}%`} min={10} max={50} step={1} onChange={setBook}
            why="One in four is a guess to start from. Answering the same day helps." />
          <Slider id="roi-close" label="Of those, become customers" value={close} display={`${close}%`} min={5} max={45} step={1} onChange={setClose}
            why="Also a guess. Put in your own close rate if you know it." />
          <Money id="roi-worth" label="One customer is worth" value={worth} onChange={setWorth} why="Everything they pay you for as long as they stay." />
          <Money id="roi-cost" label="Outbound costs you, a month" value={cost} onChange={setCost} why="Software, lists, somebody's time or an agency. Leave it empty and you see revenue only." />
          <div className={`${r.peek} ${bar ? r.shown : ""} ${bar === "high" ? r.high : ""}`} aria-hidden="true"><span>New revenue a year</span><b>{money(year)}</b></div>
        </div>

        <div className={r.printer}>
          <div className={r.slot} aria-hidden="true" />
          <div className={r.mouth}>
            <div className={r.tape} role="group" aria-label="The sum">
              <ul>
                <Line n={people.toLocaleString("en-US")}>people emailed a month</Line>
                <Line n={count(replies)}>reply and are interested</Line>
                <Line n={count(meetings)}>book a meeting</Line>
                <Line n={count(customers)}>become customers</Line>
                <Line n={money(month)}>revenue a month</Line>
              </ul>
              <p className={r.total} ref={total}><span>In a year</span><b className={money(year).length > 9 ? r.wide : undefined}>{money(year)}</b></p>
              <p className={r.about}>{perYear < 1 ? "Less than one new customer a year." : `About ${perYear.toLocaleString("en-US")} new ${perYear === 1 ? "customer" : "customers"} a year.`}</p>
              {spend === 0 && <p className={r.hint}>Type what outbound costs you a month and the strip adds what each meeting costs and what comes back.</p>}
              {spend > 0 && (
                <ul className={r.spend}>
                  <Line n={meetings ? money(spend / meetings) : "$0"}>each meeting costs you</Line>
                  <Line n={`$${back.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}>comes back for every $1 you spend</Line>
                </ul>
              )}
              {spend > 0 && month > 0 && back < 1 && <p className={r.under}>At these numbers it costs more than it brings in.</p>}
            </div>
          </div>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{`${money(year)} in new revenue a year${spend ? `, ${back.toFixed(2)} dollars back for every dollar spent` : ""}`}</p>
    </div>
  );
}
