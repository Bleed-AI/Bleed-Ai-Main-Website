"use client";
import { useRef, useState } from "react";
import { KINDS, saveKind, useKind, type Kind } from "../kit/company";
import { css, FreeButton, reduced, Scene, useSeen } from "../kit/kit";
import NameLine from "./NameLine";
import { NAMELESS, SHIFT } from "./nameless";
import Rate from "./Rate";
import "./hero.css";
import "./F.css";

/** F. His line, what we do, and the reason for it (Taha, 30 Dec 2026: "if you're nobody, you'll be somebody"). A slow wall of companies nobody
 *  can name, and one that has a name: the visitor's. Everybody starts equally loud, then the others step back. Typed once, the name goes on
 *  into the work of the next section (kit/company.ts); Enter or the button takes them there. */
export default function HeroF() {
  const { ref: wall, seen } = useSeen<HTMLDivElement>("-90px"), field = useRef<HTMLTextAreaElement>(null);
  const [named, setNamed] = useState(false), kind = useKind();
  // the wall is one long line twice over, so it can drift without an end
  const row = (r: string[], i: number) => <div key={i} style={css({ "--x": `${SHIFT[i]}vw`, "--s": `${190 + i * 22}s` })}><p className={i % 2 ? "is-back" : ""}>{[...r, ...r].map((t, k) => <span key={k}>{t}</span>)}</p></div>;
  const see = () => {
    if (!field.current?.value.trim()) { field.current?.focus(); return; }
    const next = document.querySelector('[data-penn="ways"], #s-ways') ?? document.querySelector(".heroF")?.parentElement?.nextElementSibling;
    next?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
  };
  // the name grows while it is typed: a moment later Penn looks again for an empty place (he does that on resize)
  const again = useRef(0);
  const onName = (n: string) => { setNamed(!!n); clearTimeout(again.current); again.current = window.setTimeout(() => window.dispatchEvent(new Event("resize")), 350); };
  const sell = (k: Kind) => { saveKind(k); see(); };
  return (
    <Scene className="hx heroF" label="First screen" at={0}>
      <div className="k-in heroF-top">
        <h1 className="k-h1 hx-h1">The last marketing <br />team you&rsquo;ll ever hire.</h1>
        <div>
          <p className="hx-lead">We find your buyers, write to them, post in your name and answer the email replies. Three people and our own AI, for founder-led companies of 10 to 50.</p>
          <div className="heroF-do"><FreeButton /><p className="heroF-note">An article, 25 buyers or a page, made for you. No card.</p><Rate /></div>
        </div>
      </div>
      <div ref={wall} className={`heroF-wall ${seen ? "is-seen" : ""}`}>
        <p className="heroF-why">Anyone can build anything now. Getting known is the hard part.</p>
        <div className="heroF-grey" aria-hidden="true">{NAMELESS.slice(0, 1).map(row)}</div>
        <div className="heroF-one">
          <label className="heroF-label" htmlFor="company-name">Type your company&rsquo;s name</label>
          <NameLine id="company-name" field={field} onDone={see} onName={onName} />
          {/* one row, always the same height: first what to do, then what they sell */}
          <div className="heroF-say">
            {named
              ? <><div className="heroF-kinds k-swap" role="group" aria-label="We sell">We sell {KINDS.map(([k, t]) => <button key={k} type="button" aria-pressed={kind === k} onClick={() => sell(k)}>{t.toLowerCase()}</button>)}</div><button type="button" className="k-btn is-ink k-swap" onClick={see}>See it in the work</button></>
              : <p>It goes into the work below.</p>}
          </div>
        </div>
        <div className="heroF-grey" aria-hidden="true">{NAMELESS.slice(1).map((r, i) => row(r, i + 1))}</div>
      </div>
    </Scene>
  );
}
