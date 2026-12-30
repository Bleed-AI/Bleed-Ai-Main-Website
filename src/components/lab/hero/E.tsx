"use client";
import { useRef, useState } from "react";
import { css, FreeButton, Scene } from "../kit/kit";
import Rate from "./Rate";
import "./hero.css";
import "./E.css";

/** E. The nameless. Everything anybody can build in a weekend now, in grey and without a name, and one company with a name: the visitor's.
 *  Taha, 30 Dec 2026: "if you're nobody, you'll be somebody", anyone can build anything now, getting known is the hard part.
 *  The things are kinds of product, never a company, and none is a client's trade. */
const NAMELESS = [
  ["an AI note taker", "a CRM for roofers", "a scheduling app", "another AI note taker", "an invoice tool", "a chatbot builder"],
  ["a route planner", "an AI email writer", "a stock counter for bakeries", "a habit tracker", "a quote calculator", "an app for landlords"],
  ["a payroll helper", "one more AI note taker", "a tool that writes job ads", "a feedback form", "a price tracker", "an AI tutor"],
  ["a website builder", "a contract reader", "an expense app", "a CRM for painters", "an AI note taker, but better", "a survey tool"],
  ["a time tracker", "an AI logo maker", "a dashboard for dashboards", "a password manager", "a newsletter tool", "a parking app"],
];
export default function HeroE() {
  const [name, setName] = useState(""), field = useRef<HTMLInputElement>(null);
  const line = (r: string[], i: number) => <p key={i} style={css({ "--x": `${[-3, -11, -6, -14, -4][i]}vw` })}>{r.map((t) => <span key={t}>{t}</span>)}</p>;
  return (
    <Scene room="ink" className="hx heroE" label="First screen" at={0}>
      <div className="k-in heroE-top">
        <h1 className="k-h1 hx-h1"><span className="k-soft">Anyone can build it now.</span> <br />Getting known is the hard part.</h1>
        <div className="heroE-do"><p className="hx-lead">That part is ours: the emails, the posts, the articles, the films. Thirty marketing jobs, and you hire nobody.</p><div><FreeButton /><Rate /></div></div>
      </div>
      <div className="heroE-wall">
        <div className="heroE-grey" aria-hidden="true">{NAMELESS.slice(0, 2).map(line)}</div>
        <div className="heroE-one" onClick={() => field.current?.focus()}>
          <i className="k-red k-slide" style={css({ "--from": "-40vw" })} />
          <label className="k-lay" style={css({ "--k": Math.min(1, 12 / Math.max(1, name.length)) })}><span className="heroE-size" aria-hidden="true">{name || "Your company"}</span><input ref={field} value={name} onChange={(e) => setName(e.target.value.slice(0, 22))} placeholder="Your company" aria-label="Type your company's name" autoComplete="organization" spellCheck={false} maxLength={22} size={1} /></label>
          <span className="heroE-tag">the one they&rsquo;ve heard of<small>Type your company&rsquo;s name</small></span>
        </div>
        <div className="heroE-grey" aria-hidden="true">{NAMELESS.slice(2).map((r, i) => line(r, i + 2))}</div>
      </div>
    </Scene>
  );
}
