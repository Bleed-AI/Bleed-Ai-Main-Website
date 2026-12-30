"use client";
import { useState } from "react";
import { css, Film, Scene } from "../kit/kit";
import "./D.css";

/** LINES YOU KNOW. Five things everybody in business has heard, each one said in a film of ours. Pick a line, the film plays. All five lines are on screen in the film. */
const LINES = [
  { id: "circle-back", say: "Just floating this to the top of your inbox!", film: "Let's circle back" },
  { id: "just-say-ovens", say: "We're passionate about solutions.", film: "Just say ovens" },
  { id: "forty-chairs", say: "Thank you for your message.", film: "Forty chairs" },
  { id: "sunday-homepage", say: "Roofs you can trust.", film: "Sunday, 11 pm" },
  { id: "empty-hands", say: "Hi, just ringing this bell again.", film: "If people followed up in real life" },
];
export default function FilmsD() {
  const [at, setAt] = useState(0), f = LINES[at];
  return (
    <Scene className="filD" label="Films about things people really say">
      <div className="k-in filD-grid">
        <div>
          <h2 className="filD-h">You&apos;ve heard every one of these. So have your buyers.</h2>
          <ul>{LINES.map((l, i) => <li key={l.id}><button type="button" aria-pressed={i === at} onClick={() => setAt(i)} onMouseEnter={() => setAt(i)}>&ldquo;{l.say}&rdquo;</button></li>)}</ul>
          <p className="k-p">We turn lines like these into short films made to be sent to a colleague. You approve the script first.</p>
        </div>
        <div className="filD-film">
          <span className="k-red k-slide" aria-hidden="true" />
          <div className="k-lay filD-screen" style={css({ "--i": 1 })}><div key={f.id} className="k-swap"><Film src={`/images/lab-media/line/${f.id}`} label={`${f.film}, a film of ours`} /></div></div>
          <p className="k-cap filD-cap"><b>{f.film}</b>One of our own films</p>
        </div>
      </div>
    </Scene>
  );
}
