"use client";

import { useState, type CSSProperties } from "react";
import { Example } from "@/components/paper";
import LETTER from "./length-letter.json";
import c from "./LengthRuler.module.css";

/**
 * Shorten a letter and see how many test emails of that length reached a Microsoft inbox. Only the six tested lengths can be
 * picked; nothing is guessed in between. Data: /blog/cold-email-length-microsoft-spam/.
 */
const TESTED: [words: number, inbox: string][] = [[54, "85.2%"], [58, "89.8%"], [77, "55.9%"], [84, "9.5%"], [153, "3.1%"], [173, "0.0%"]];

// Six pieces of 54, 4, 19, 7, 69 and 20 words, so every tested length ends on a finished sentence.

export default function LengthRuler() {
  const [i, setI] = useState(TESTED.length - 1);
  const [words, inbox] = TESTED[i], rate = parseFloat(inbox);
  return (
    <figure className={c.fig}>
      <div className={c.letter}>
        <span className={c.ex}><Example>Example letter</Example></span>
        {LETTER.map((t, k) => <span key={k} data-off={k > i} className={k > 3 ? c.para : c.bit}>{t} </span>)}
      </div>
      <div className={c.side}>
        <output className={c.out} htmlFor="len" style={{ "--ink": rate > 50 ? "var(--p-ink)" : "var(--p-red)" } as CSSProperties}>
          <b>{inbox}</b>
          <span>of our {words} word emails reached a Microsoft inbox</span>
        </output>
        <label htmlFor="len" className={c.ask}>Make the letter shorter</label>
        <input id="len" type="range" min={0} max={TESTED.length - 1} step={1} value={i} onChange={(e) => setI(+e.target.value)} aria-valuetext={`${words} words, ${inbox} reached the inbox`} className={c.range} />
        <div className={c.ticks} aria-hidden="true">{TESTED.map(([w], k) => <button type="button" tabIndex={-1} key={w} data-on={k === i} onClick={() => setI(k)}>{w}</button>)}</div>
        <noscript><p className="sv-src">{TESTED.map(([w, r]) => `${w} words: ${r}`).join(", ")}.</p></noscript>
      </div>
    </figure>
  );
}
