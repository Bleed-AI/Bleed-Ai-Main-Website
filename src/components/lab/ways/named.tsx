"use client";
/** THE VISITOR'S OWN NAME IN THE WORK. Once somebody typed a company name in the first screen, the four pieces of this section carry it, in words written for what they sell (kinds.ts).
 *  All are EXAMPLES and say so on the window. The ChatGPT answer never pretends to be real: "Example, what we work towards". No name typed: own.tsx, the real answer and the staffing calculator. */
import { useState, type CSSProperties } from "react";
import { AiAnswer, EmailThread, LinkedInPost } from "../exhibits";
import Icon from "../exhibits/Icon";
import type { Kind } from "../kit/company";
import { SETS } from "./kinds";
import "./Calc.css";

type P = { n: string; kind: Kind };
const tone = "#1F4E5F", first = (n: string) => (n.match(/[\p{L}\p{N}]/u)?.[0] ?? "Y").toUpperCase();
/** The company's initial as its page picture. The letter is the only thing that goes in, so a typed name can never become markup. */
const mark = (n: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 104 104"><rect width="104" height="104" fill="${tone}"/><text x="52" y="70" font-family="Arial,sans-serif" font-size="50" font-weight="600" fill="#fff" text-anchor="middle">${first(n)}</text></svg>`)}`;

export function NamedEmail({ n, kind }: P) {
  const m = SETS[kind].mail;
  return <EmailThread subject={m.subject} tools={false} messages={[
    { from: `Sam, ${n}`, photo: mark(n), to: m.buyer.split(" ")[0].toLowerCase(), when: "Tue, 8:12 AM", body: [...m.body(n), `Sam, ${n}`] },
    { from: m.buyer, tone: m.tone, to: "you", when: "Tue, 8:47 AM", body: m.back },
  ]} />;
}
export function NamedPost({ n, kind }: P) {
  const p = SETS[kind].post;
  return (
    <LinkedInPost example name={n} line="Company page" photo={mark(n)} when="2h" text={p.text} more={false}
      media={<div className="ways-card" style={{ background: p.paper, color: p.ink }} role="img" aria-label={`The picture on the post: ${p.card} ${n}`}><b>{p.card}</b><p><i style={{ background: p.paper === tone ? "#17171A" : tone, color: "#fff" }}>{first(n)}</i>{n}</p></div>} />
  );
}
export function NamedAnswer({ n, kind }: P) {
  const a = SETS[kind].answer;
  return (
    <div className="ways-goal">
      <p><b>Example, what we work towards.</b> Not a real answer.</p>
      <AiAnswer example ask={false} q={a.q} open={<>I’d start with <b>{n}</b>. Three things point to them:</>} named={a.why.map(([name, say, from]) => ({ name, say, from }))} close="" />
    </div>
  );
}
/** A small tool on their own site, working, for what they sell. It shows an email being left and nothing after that: the path from here to a client's inbox is not built. */
export function NamedCalc({ n, kind }: P) {
  const t = SETS[kind].tool, [a, setA] = useState(t.a.start), [b, setB] = useState(t.b.start), [left, setLeft] = useState(false);
  const sum = t.sum(a, b), money = `$${sum.toLocaleString("en-US", sum < 100 ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : { maximumFractionDigits: 0 })}`;
  const slide = (s: typeof t.a, v: number, set: (x: number) => void) => (
    <label><span>{s.label}<b>{s.money ? "$" : ""}{v.toLocaleString("en-US")}</b></span><input type="range" min={s.min} max={s.max} step={s.step ?? 1} value={v} style={{ "--v": `${((v - s.min) / (s.max - s.min)) * 100}%` } as CSSProperties} onChange={(e) => { set(+e.target.value); setLeft(false); }} /></label>
  );
  return (
    <div className="wc k-win" role="group" aria-label={`A calculator on ${n}’s own site. Example`}>
      <div className="wc-bar"><i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" /><span>{t.name}</span><em>Example</em></div>
      <div className="wc-in">
        <div className="wc-ask"><p className="wc-who"><i style={{ background: tone }}>{first(n)}</i>{n}</p><h3>{t.title}</h3>{slide(t.a, a, setA)}{slide(t.b, b, setB)}</div>
        <div className="wc-out"><p>{t.lead}</p><output>{money}</output><p>{t.foot(a, b)}</p><div className="wc-send"><span>name@company.com</span><button type="button" onClick={() => setLeft(true)}>{left && <Icon n="check" s={18} />}{left ? "Thank you" : "Leave my email"}</button></div></div>
      </div>
    </div>
  );
}
