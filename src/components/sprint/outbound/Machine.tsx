"use client";
import { useMemo, useState } from "react";
import { INFRA, LENGTH_ARTICLE } from "./data";
import { rng, useSeen } from "./useSeen";

/* 1. The same 60 companies in three people databases: 40, 39, 29. Together 47. Which square is which is drawn, the counts are real. */
const TOOLS = [{ t: "Tool one", n: 40 }, { t: "Tool two", n: 39 }, { t: "Tool three", n: 29 }, { t: "All three", n: 47 }];
function has(tool: number, i: number) {
  if (i >= 47) return false; if (tool === 3) return true;
  if (tool === 1) return i < 39;                       // 39
  if (tool === 2) return i >= 39 && i < 43 ? true : i < 39 && i % 3 !== 1 && i < 38; // 4 + 25
  return i >= 43 || (i < 43 && ![2, 9, 17, 22, 30, 36, 40].includes(i)); // 4 + 36
}
function Finder() {
  const [tool, setTool] = useState(3);
  const spots = useMemo(() => { const r = rng(5), a = Array.from({ length: 60 }, (_, i) => i); for (let j = 59; j > 0; j--) { const m = Math.floor(r() * (j + 1)); [a[j], a[m]] = [a[m], a[j]]; } return a; }, []);
  return (
    <div className="ox-m is-finder">
      <h3>Three tools, 60 companies, 13 with nobody to write to.</h3>
      <div className="ox-doors" aria-hidden="true">{spots.map((id, k) => <svg key={k} viewBox="0 0 20 24" className={has(tool, id) ? "in" : ""} style={{ transitionDelay: `${(k % 12) * 12}ms` }}><path d="M10 11.5a4.6 4.6 0 1 0-.1-9.2 4.6 4.6 0 0 0 .1 9.2ZM1.8 22.4c.4-5.6 3.6-8.4 8.2-8.4s7.8 2.8 8.2 8.4Z" /></svg>)}</div>
      <div className="ox-chips" role="group" aria-label="People databases">{TOOLS.map((x, i) => <button key={x.t} type="button" aria-pressed={tool === i} onClick={() => setTool(i)}>{x.t}<b>{x.n}</b></button>)}</div>
      <p role="status">{tool === 3 ? "All three together know who decides at 47. The other 13 stay on the list as open work, and we look by hand: their own site, the local news, the town's records." : `On its own it leaves ${60 - TOOLS[tool].n} companies blank, and nothing tells you.`}</p>
    </div>
  );
}

/* 2. Our own inbox test, 1 September 2026. Same pitch, three lengths. */
const LEN = [{ w: 54, g: 92.6, m: 85.2 }, { w: 84, g: 81.0, m: 9.5 }, { w: 173, g: 95.3, m: 0 }];
function Length() {
  const [i, setI] = useState(1); const x = LEN[i];
  const rack = (name: string, src: string, v: number) => (
    <div className="ox-rack">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <p><img src={src} width={18} height={18} alt="" loading="lazy" />{name}<b>{v}%</b></p>
      <div aria-hidden="true"><i style={{ width: `${v}%` }} /></div>
    </div>
  );
  return (
    <div className="ox-m is-length">
      <h3>In our test, 30 more words cost us the Microsoft inbox.</h3>
      <div className="ox-lenrow">
        <div className="ox-lenmail" aria-hidden="true" style={{ "--n": i } as React.CSSProperties}>{Array.from({ length: [6, 9, 17][i] }, (_, k) => <i key={k} style={{ width: `${[92, 78, 96, 64, 88, 40, 90, 82, 52][k % 9]}%` }} />)}</div>
        <div className="ox-racks">{rack("Gmail", "/images/outbound/brand/gmail.png", x.g)}{rack("Microsoft 365", "/images/outbound/brand/outlook.svg", x.m)}</div>
      </div>
      <div className="ox-chips" role="group" aria-label="Length of the email">{LEN.map((l, k) => <button key={l.w} type="button" aria-pressed={i === k} onClick={() => setI(k)}>{l.w} words</button>)}</div>
      <p>Same pitch, three lengths, and the share that reached the inbox. In 24 other tests length made no difference to replies. It decides if you&rsquo;re seen. <a className="pp-link" href={LENGTH_ARTICLE}>The test</a></p>
    </div>
  );
}

const Env = () => <svg viewBox="0 0 22 16" aria-hidden="true"><path d="M1.5 1.5h19v13h-19zM1.5 2.2 11 9.4l9.5-7.2" /></svg>;

/* 3. Separate domains, resting and swapping. 15,000 emails / 22 days / 30 a day = 23 inboxes, so 24 on 12 domains, plus 2 spare. */
function Domains() {
  const [tired, setTired] = useState<number[]>([]);
  const wear = (i: number) => setTired((p) => (p.includes(i) ? p.filter((x) => x !== i) : p.length >= 2 ? [p[1], i] : [...p, i]));
  return (
    <div className="ox-m is-domains">
      <h3>Your own domain never sends a cold email.</h3>
      <div className="ox-own"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 9h11v7.5h-11zM7 9V6.4a3 3 0 0 1 6 0V9" /></svg><b>yourcompany.com</b><span>stays out of it</span></div>
      <div className="ox-doms" role="group" aria-label="Sending domains. Press one to tire it out.">
        {Array.from({ length: 12 }, (_, i) => { const t = tired.includes(i); return (
          <button key={i} type="button" aria-pressed={t} className={t ? "is-tired" : ""} onClick={() => wear(i)} aria-label={`Sending domain ${i + 1}, ${t ? "resting" : "sending"}`}>
            <Env /><Env /><em>{t ? "resting" : "sending"}</em>
          </button>); })}
        {[0, 1].map((k) => <span key={k} className={`ox-spare ${tired.length > k ? "is-in" : ""}`}><Env /><Env /><em>{tired.length > k ? "stepped in" : "spare, warm"}</em></span>)}
      </div>
      <p role="status">{tired.length ? "It rests, a warm spare steps in the same day, and your campaign doesn't notice." : "Twelve separate domains, two inboxes each, no inbox over 30 emails a day. Press one to wear it out."}</p>
    </div>
  );
}

/* 4. Email and LinkedIn on one person, and when we stop. */
const TOUCH = [
  { d: 1, ch: "mail", t: "First email" }, { d: 2, ch: "li", t: "LinkedIn request, with a note" }, { d: 4, ch: "mail", t: "One follow-up" }, { d: 7, ch: "li", t: "A message, if they accepted" },
];
function TwoDoors() {
  const [ans, setAns] = useState(false);
  return (
    <div className="ox-m is-doors">
      <h3>Two ways in, and we know when to stop.</h3>
      <ol className="ox-days">
        <li className="ox-axis" aria-hidden="true">{[1, 2, 3, 4, 5, 6, 7].map((d) => <i key={d}>{d}</i>)}</li>
        {TOUCH.map((x) => (
          <li key={x.t} className={`${x.ch} ${ans && x.d > 3 ? "is-off" : ""}`} style={{ "--d": x.d } as React.CSSProperties}>
            <span>Day {x.d}</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={x.ch === "mail" ? "/images/outbound/brand/gmail.png" : "/images/brand/linkedin.png"} width={22} height={22} alt="" loading="lazy" />
            <b>{x.t}</b>
          </li>
        ))}
        <li className={`is-ans ${ans ? "is-in" : ""}`} style={{ "--d": 3 } as React.CSSProperties}><button type="button" aria-pressed={ans} onClick={() => setAns((v) => !v)}><span>Day 3</span><b>{ans ? <>&ldquo;Sure, send it.&rdquo;</> : "Press: Dana answers"}</b></button></li>
      </ol>
      <p role="status">{ans ? "Everything still waiting gets cancelled. From here it's a conversation." : "The second email is worth half the first, so we don't send seven. 84% of the people who say yes do it within a day."}</p>
    </div>
  );
}

export default function Machine() {
  const { ref, seen } = useSeen<HTMLDivElement>(0.12);
  return (
    <div ref={ref} className={`ox-machine ${seen ? "on" : ""}`}>
      <Finder /><Length /><Domains /><TwoDoors />
      <a className="ox-whole" href={INFRA} target="_blank" rel="noopener"><b>See the whole machine</b><span>Ten steps, from the first domain to the weekly health check, as a walk you click through.</span><svg className="pp-arrow" viewBox="0 0 24 14" aria-hidden="true"><path d="M1.5 7.4C7 6.6 14 7.3 22 7M16.6 1.6C18.2 3.8 20 5.6 22.3 7 20 8.4 18.4 10.2 16.9 12.4" /></svg></a>
    </div>
  );
}
