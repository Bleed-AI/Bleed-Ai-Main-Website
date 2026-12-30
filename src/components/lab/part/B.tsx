"use client";
import { useRef, useState } from "react";
import { css, Scene } from "../kit/kit";
import { Preview, Tick, WAITING } from "./pieces";
import "./pieces.css";
import "./B.css";

/** ONE PRESS. The red sheet is the button. Press it: it slides off, and a sheet of the same size says it is approved and when it goes out. Company and post are made up. */
const BEFORE = ["Picked the topic", "Found the facts", "Wrote it", "Drew the picture", "Checked every number", "Chose the day"];
export default function PartPress() {
  const [on, setOn] = useState(false), again = useRef<HTMLButtonElement | null>(null), press = useRef<HTMLButtonElement | null>(null), p = WAITING[0];
  return (
    <Scene className="partB" label="Your part">
      <div className="k-in partB-in">
        <div className="partB-say">
          <h2 className="k-h2">Your part is one press. We did the rest.</h2>
          <ol>{BEFORE.map((x) => <li key={x}><Tick />{x}</li>)}<li className={`is-you ${on ? "is-on" : ""}`}>{on ? <Tick /> : <i aria-hidden="true" />}{on ? "You said yes" : "You say yes"}</li></ol>
          <p className="k-p">No post, film or article goes out before you press it. Want a change? Say so, and we make it.</p>
        </div>
        <div className={`partB-stage ${on ? "is-on" : ""}`}>
          <div className="partB-work k-lay" aria-label="A finished LinkedIn post. Example" role="group">
            <Preview p={p} v2={false} />
            <p className="partB-foot">Example, {p.kind}</p>
          </div>
          <div className="partB-yes" aria-live="polite" hidden={!on}><Tick s={64} /><b>Approved</b><p>{p.done}.</p>{on && <button ref={again} type="button" className="partB-again" onClick={() => { setOn(false); setTimeout(() => press.current?.focus({ preventScroll: true }), 60); }}>Press it again</button>}</div>
          <button ref={press} type="button" className="partB-press" tabIndex={on ? -1 : 0} aria-hidden={on || undefined} onClick={() => { setOn(true); setTimeout(() => again.current?.focus({ preventScroll: true }), 60); }}><span className="k-slide" style={css({ "--from": "90px" })}><b>Approve</b></span></button>
        </div>
      </div>
    </Scene>
  );
}
