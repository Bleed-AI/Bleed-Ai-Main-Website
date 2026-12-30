import type { CSSProperties, ReactNode } from "react";
import Icon from "./Icon";
import { PT_ANSWER, type Named } from "./data";
import "./exhibits.css";

const OPEN = <><b>For a small U.S. outpatient PT clinic, I&apos;d start by comparing Prompt and WebPT.</b> If your clinic is mostly cash-pay and values straightforward scheduling and booking, look at <b>Jane</b> too.</>;
/** One question to an AI assistant and what it says. REAL by default: ChatGPT with web search, 20 December 2026. `play`: the names arrive one at a time.
 *  Print the date next to it (caption), never a client's name in the answer, and never the visitor's: nobody can promise that. */
export default function AiAnswer({ q = PT_ANSWER.q, open = OPEN, named = PT_ANSWER.named, close = PT_ANSWER.close, short = false, big = false, bar = true, ask = true, play = false, example = false, className = "" }: {
  q?: string; open?: ReactNode; named?: Named[]; close?: string; /** first sentence of each only */ short?: boolean; /** names set large */ big?: boolean; bar?: boolean; /** the empty question box at the bottom */ ask?: boolean; play?: boolean; example?: boolean; className?: string;
}) {
  const l = (i: number) => ({ "--d": `${300 + (open ? i : i - 1) * 340}ms` }) as CSSProperties;
  const cut = (t: string) => (short ? t.split(/(?<=\.)\s/)[0] : t);
  return (
    <div className={`x xq k-win ${play ? "x-play" : ""} ${big ? "is-big" : ""} ${className}`} role="group" aria-label={`ChatGPT, asked: ${q}${example ? " Example" : ""}`}>
      {bar && <div className="xq-bar" aria-hidden="true"><Icon n="menu" /><b>ChatGPT <Icon n="down" s={16} /></b>{example && <span className="x-ex">Example</span>}<Icon n="share" /><Icon n="edit" /></div>}
      <div className="xq-in">
        <p className="xq-q">{q}</p>
        <p className="xq-web"><Icon n="globe" s={16} />Searched the web</p>
        {open && <p className="xq-open x-l" style={l(0)}>{open}</p>}
        <ul>{named.map((n, i) => <li key={n.name} className="x-l" style={l(i + 1)}><b>{n.name}</b><p>{cut(n.say)} <span className="xq-src">{n.from}</span></p></li>)}</ul>
        {close && !short && <p className="x-l" style={l(named.length + 1)}>{close}</p>}
        <div className="xq-do" aria-hidden="true"><Icon n="copy" s={18} /><Icon n="like" s={18} /><Icon n="dislike" s={18} /><Icon n="share" s={18} /></div>
      </div>
      {ask && <div className="xq-ask" aria-hidden="true"><Icon n="plus" /><span>Ask anything</span><i><Icon n="up" s={18} /></i></div>}
    </div>
  );
}
