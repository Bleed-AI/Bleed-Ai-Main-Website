"use client";
import { css, FreeButton, Scene } from "../kit/kit";
import NameLine from "./NameLine";
import { NAMELESS, SHIFT } from "./nameless";
import Rate from "./Rate";
import "./hero.css";
import "./E.css";

/** E. The nameless. A wall of companies of every kind, in grey and without a name, and one company with a name: the visitor's.
 *  Taha, 30 Dec 2026: "if you're nobody, you'll be somebody", anyone can build anything now, getting known is the hard part.
 *  The wall is kinds of company, never a real one (nameless.ts). */
export default function HeroE() {
  const line = (r: string[], i: number) => <p key={i} style={css({ "--x": `${SHIFT[i]}vw` })}>{r.map((t) => <span key={t}>{t}</span>)}</p>;
  return (
    <Scene room="ink" className="hx heroE" label="First screen" at={0}>
      <div className="k-in heroE-top">
        <h1 className="k-h1 hx-h1"><span className="k-soft">Anyone can build it now.</span> <br />Getting known is the hard part.</h1>
        <div className="heroE-do"><p className="hx-lead">That part is ours: the emails, the posts, the articles, the films. Thirty marketing jobs, and you hire nobody.</p><div><FreeButton /><Rate /></div></div>
      </div>
      <div className="heroE-wall">
        <div className="heroE-grey" aria-hidden="true">{NAMELESS.slice(0, 2).map(line)}</div>
        <div className="heroE-one">
          <i className="k-red k-slide" style={css({ "--from": "-40vw" })} />
          <div className="k-lay"><NameLine /></div>
          <span className="heroE-tag">the one they&rsquo;ve heard of<small>Type your company&rsquo;s name</small></span>
        </div>
        <div className="heroE-grey" aria-hidden="true">{NAMELESS.slice(2).map((r, i) => line(r, i + 2))}</div>
      </div>
    </Scene>
  );
}
