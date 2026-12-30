"use client";

import { useRef, useState } from "react";
import PennFace, { type Mood } from "@/components/penn/PennFace";
import "@/components/penn/penn.css";
import { useScene, You } from "./kit";

/**
 * Penn answers one email reply. The three buttons ARE what Ruth writes, and his answer lands right under them. Three replies, three
 * decisions: he answers, he waits until March, or he is not sure and asks a person. What he does is real (PROOF-COMMENT-FACTS:
 * unsure-means-ask, no-just-bumping-this); the people and the words are examples. Email replies only. He agrees a time, he does not
 * claim to fill a calendar (judge-truth.md, 30 Dec 2026).
 */
type Case = { says: string; why: string; mood: Mood; out: "sent" | "later" | "asks"; answer: string; after?: string };
const CASES: Case[] = [
  { says: "Looks useful. What does it cost?", why: "She asked for a price. Give her one.", mood: "happy", out: "sent", answer: "Hi Ruth, for a company your size it's usually the middle plan, $400 a month. Want to go through your own numbers? Thursday at 10, or Friday at 2?", after: "Thursday at 10 is good." },
  { says: "Not now. We're moving offices, try me in March.", why: "She said when. Believe her. And \"just bumping this\" is blocked.", mood: "sleeping", out: "later", answer: "Hi Ruth, hope the new office has working lifts. Since we spoke, a company like yours timed every quote for a month. Their sheet is attached, with an empty column for you." },
  { says: "Can you sign our security form by Friday?", why: "A signature is a promise. Not mine to give.", mood: "thinking", out: "asks", answer: "Hi Ruth, thanks for sending it. I've passed it to the person who can sign it, and you'll hear from us today." },
];

export default function PennReplies() {
  const ref = useRef<HTMLDivElement>(null);
  const [c, setC] = useState(0);
  const { step, setStep, still } = useScene(ref, [500, 900, 900, 1000], { threshold: 0.35 });
  const k = CASES[c];
  const choose = (n: number) => { setC(n); if (!still) setStep(1); };
  const mood: Mood = step < 1 ? "calm" : step < 2 ? "reading" : step < 3 ? "thinking" : k.mood === "sleeping" ? "waving" : k.mood;
  return (
    <section id="penn" className="pp-sec is-band pp-tone-paper sh-penn">
      <div className="pp-in sh-desk" ref={ref}>
        <div className="sh-him">
          <h2 className="pp-h2 sh-big2">Then Ruth writes back.</h2>
          <p className="pp-sub">Most people lose her here. Penn, our AI, answers the emails that come back and follows up. In every plan.</p>
          <div className="sh-him-p"><PennFace mood={mood} /><span key={c} className={step >= 2 ? "is-on" : ""}>{k.why}</span></div>
        </div>
        <div className="pp-win sh-mailwin">
          <div className="pp-win-bar"><i /><i /><i /><b>Pick what Ruth writes</b><span className="pp-ex">Example</span></div>
          <div className="sh-says" role="group" aria-label="Pick what Ruth writes">
            {CASES.map((x, n) => <button key={x.says} type="button" aria-pressed={c === n} onClick={() => choose(n)}>{x.says}</button>)}
          </div>
          <div key={c} className={`sh-thread is-${k.out} s${step}`} aria-live="polite">
            <div className="sh-msg m2">
              {k.out === "later" && <div className="sh-cal" aria-hidden="true">{["Jan", "Feb", "March"].map((m) => <span key={m}>{m}</span>)}</div>}
              <b>Penn, for <You /><em>{k.out === "asks" ? "Draft, waiting for a person" : k.out === "later" ? "Sent 2 March" : "Sent"}</em></b>
              <p>{k.answer}</p>
              {k.out === "asks" && <div className="sh-btns" aria-hidden="true"><u>Send</u><u>Adjust</u><u>Don&apos;t send</u></div>}
            </div>
            {k.after && <div className="sh-msg m3"><p>{k.after}</p><span className="sh-booked">Time agreed. You confirm it.</span></div>}
          </div>
        </div>
      </div>
    </section>
  );
}
