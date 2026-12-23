"use client";

import { useRef, useSyncExternalStore } from "react";
import { Example } from "@/components/paper";
import c from "./AddingMachine.module.css";

/**
 * A small working copy of our cold email return calculator, as an adding machine that prints every step of the sum.
 * The numbers live in one small store, so the message slip further down the page (LeadSlip) can show what the visitor entered.
 * Nothing is sent anywhere. The server prints the strip for the starting numbers.
 */
type Key = "people" | "reply" | "book" | "close" | "worth";
type Numbers = Record<Key, number>;
const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
const num = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 2 });

// the interested rate is kept in tenths of a percent, so the sums stay exact
const SLIDERS: { key: Key; label: string; min: number; max: number; step: number; show: (v: number) => string }[] = [
  { key: "people", label: "People you write to each month", min: 750, max: 12500, step: 250, show: num },
  { key: "reply", label: "Who answer and are interested", min: 1, max: 15, step: 1, show: (v) => `${(v / 10).toFixed(1)}%` },
  { key: "book", label: "Of those, who book a meeting", min: 10, max: 50, step: 1, show: (v) => `${v}%` },
  { key: "close", label: "Of those, who become a client", min: 5, max: 45, step: 1, show: (v) => `${v}%` },
  { key: "worth", label: "What one client is worth to you", min: 1000, max: 25000, step: 500, show: usd },
];
const START: Numbers = { people: 3000, reply: 3, book: 25, close: 25, worth: 5000 };
const sums = (n: Numbers) => {
  const replies = (n.people * n.reply) / 1000, meetings = (replies * n.book) / 100, clients = (meetings * n.close) / 100, month = clients * n.worth;
  return { replies, meetings, clients, month, year: month * 12 };
};

let now: Numbers = START;
const listeners = new Set<() => void>();
const set = (k: Key, v: number) => { now = { ...now, [k]: v }; listeners.forEach((f) => f()); };
const useNumbers = () => useSyncExternalStore((f) => { listeners.add(f); return () => listeners.delete(f); }, () => now, () => START);

export default function AddingMachine() {
  const n = useNumbers(), s = sums(n);
  const print = useRef({ from: 99, id: 0, at: 0 });
  const move = (k: Key, v: number) => {
    const p = print.current, row = { people: 0, reply: 1, book: 3, close: 5, worth: 7 }[k], t = Date.now();
    // reprint the strip from the line that changed, at most three times a second while a slider moves
    if (t - p.at > 330 || row !== p.from) print.current = { from: row, id: p.id + 1, at: t };
    set(k, v);
  };
  const rows: [sign: string, value: string, words: string, sum?: boolean][] = [
    ["", num(n.people), "people"],
    ["\u00d7", `${(n.reply / 10).toFixed(1)}%`, "are interested"],
    ["=", num(s.replies), "interested replies", true],
    ["\u00d7", `${n.book}%`, "book a meeting"],
    ["=", num(s.meetings), "meetings", true],
    ["\u00d7", `${n.close}%`, "become a client"],
    ["=", num(s.clients), "new clients", true],
    ["\u00d7", usd(n.worth), "each"],
    ["=", usd(s.month), "a month", true],
  ];
  const { from, id } = print.current;
  const key = (i: number) => (i >= from ? `${i}-${id}` : i), late = (i: number) => (id && i >= from ? { animationDelay: `${(i - from) * 45}ms` } : undefined), cls = (i: number) => (id && i >= from ? c.fresh : "");
  return (
    <figure className={c.fig}>
      <div className={c.machine}>
        <div className={c.body}>
          <span className={c.slot} aria-hidden="true" />
          <div className={c.keys}>
            {SLIDERS.map((x) => (
              <div key={x.key} className={c.key}>
                <label htmlFor={`am-${x.key}`}>{x.label}</label>
                <output htmlFor={`am-${x.key}`}>{x.show(n[x.key])}</output>
                <input id={`am-${x.key}`} type="range" min={x.min} max={x.max} step={x.step} value={n[x.key]} onChange={(e) => move(x.key, +e.target.value)} aria-valuetext={x.show(n[x.key])} />
              </div>
            ))}
          </div>
        </div>
        <div className={`${c.out} rv`}><div className={c.strip}>
          <table>
            <caption className="sr-only">The sum, step by step</caption>
            <tbody>
              {rows.map(([sign, value, words, sum], i) => (
                <tr key={key(i)} className={`${sum ? c.sum : ""} ${cls(i)}`} style={late(i)}><th scope="row">{words}</th><td>{sign}</td><td>{value}</td></tr>
              ))}
            </tbody>
          </table>
          <p key={`t${key(9)}`} className={`${c.total} ${cls(9)}`} style={late(9)} aria-live="polite"><b>{usd(s.year)}</b><span>a year in new business</span></p>
        </div></div>
      </div>
      <figcaption className="sv-src">Honest estimates to sanity-check the opportunity, not a guarantee. <a className="pp-link" href="/free-tools/cold-email-roi-calculator/">Open the full calculator</a></figcaption>
    </figure>
  );
}

/** The note a company would get after somebody used a tool like this, filled with whatever the reader just entered. */
export function LeadSlip() {
  const n = useNumbers(), s = sums(n);
  return (
    <div className={`${c.slip} rv`}>
      <p className={c.head}>While you were out <Example /></p>
      <dl>
        <div><dt>Who</dt><dd>Dana at Fernhill Pumps</dd></div>
        <div><dt>Did what</dt><dd>Used your calculator and asked for the full version by email</dd></div>
        <div><dt>Told you</dt><dd><b>{usd(n.worth)}</b> is what one client is worth, <b>{n.close}%</b> of their meetings turn into one, and they could write to <b>{num(n.people)}</b> people a month</dd></div>
        <div><dt>Saw</dt><dd><b>{usd(s.year)}</b> a year</dd></div>
      </dl>
      <p className={c.ink}>So start with: &ldquo;You said one client is worth {usd(n.worth)}. Who is the last one you signed?&rdquo;</p>
    </div>
  );
}
