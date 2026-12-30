"use client";
import { css, FreeButton, Scene } from "../kit/kit";
import NameLine from "./NameLine";
import { NAMELESS, SHIFT } from "./nameless";
import Rate from "./Rate";
import "./hero.css";
import "./F.css";

/** F. His line, and the reason for it (Taha, 30 Dec 2026: "if you're nobody, you'll be somebody"). A wall of companies nobody can name,
 *  and one that has a name: the visitor's. Everybody starts equally loud; when the name lands, the others step back. */
export default function HeroF() {
  const row = (r: string[], i: number) => <p key={i} style={css({ "--x": `${SHIFT[i]}vw` })}>{r.map((t) => <span key={t}>{t}</span>)}</p>;
  return (
    <Scene className="hx heroF" label="First screen" at={0}>
      <div className="k-in heroF-top">
        <h1 className="k-h1 hx-h1">The last marketing <br />team you&rsquo;ll ever hire.</h1>
        <div>
          <p className="hx-lead">Anyone can build anything now. Getting known is the hard part. We do that part for founder-led companies of 10 to 50 people.</p>
          <div className="heroF-do"><FreeButton /><Rate /></div>
        </div>
      </div>
      <div className="heroF-wall">
        <div className="heroF-grey" aria-hidden="true">{NAMELESS.slice(0, 2).map(row)}</div>
        <div className="heroF-one"><div className="k-lay" style={css({ "--i": 3 })}><NameLine /></div><p>Type your company&rsquo;s name. Be the one they&rsquo;ve heard of.</p></div>
        <div className="heroF-grey" aria-hidden="true">{NAMELESS.slice(2).map((r, i) => row(r, i + 2))}</div>
      </div>
    </Scene>
  );
}
