"use client";

import { useRef, useState } from "react";
import PennFace, { type Mood } from "@/components/penn/PennFace";
import "@/components/penn/penn.css";
import { TornEdge } from "@/components/paper/Pieces";
import { useScene, You } from "./kit";

/**
 * Penn answers one email reply. The visitor picks what Dana writes. Three replies, three different decisions: he answers,
 * he waits until March, or he is not sure and asks a person. What he does is real (PROOF-COMMENT-FACTS: unsure-means-ask,
 * no-just-bumping-this); the people and the words are examples. Email replies only.
 */
type Case = { pick: string; says: string; thinks: string[]; mood: Mood; out: "sent" | "later" | "asks"; answer: string; after?: string };
const CASES: Case[] = [
  {
    pick: "What does it cost?", says: "Looks useful. What does this cost for a clinic with twelve people?",
    thinks: ["Read the whole thread, not just this line", "Twelve people: the middle plan", "She asked for a price, so give one"], mood: "happy", out: "sent",
    answer: "Hi Dana, for twelve people it's usually the middle plan, $400 a month. I can walk you through your own numbers in 15 minutes. Thursday at 10, or Friday at 2?",
    after: "Thursday at 10 is good.",
  },
  {
    pick: "Not now, try me in March.", says: "Not a bad idea, but we're moving offices. Try me in March?",
    thinks: ["She said when. Believe her", "Nothing goes out until March", "Then bring something new. \"Just bumping this\" is blocked"], mood: "sleeping", out: "later",
    answer: "Hi Dana, hope the new office has working lifts. Since we spoke, a clinic your size started measuring its calls after six. Their sheet is attached, with an empty column for yours.",
  },
  {
    pick: "Can you sign our security form?", says: "Our IT person needs this 40 question security form signed before we talk. Can you do that by Friday?",
    thinks: ["A signature is a promise", "Nothing on file that lets me make it", "Not sure, so don't guess"], mood: "thinking", out: "asks",
    answer: "Hi Dana, thanks for sending it. I've passed it to the person who can sign it, and you'll hear from us today.",
  },
];

export default function PennReplies() {
  const ref = useRef<HTMLDivElement>(null);
  const [c, setC] = useState(0);
  const { step, setStep, still } = useScene(ref, [900, 800, 800, 900, 1100, 1300], { threshold: 0.35 });
  const k = CASES[c];
  const choose = (i: number) => {
    setC(i);
    if (!still) setStep(1);
  };
  const mood: Mood = step < 1 ? "calm" : step < 5 ? (step < 2 ? "reading" : "thinking") : k.mood === "sleeping" && step >= 6 ? "waving" : k.mood;
  return (
    <section id="penn" className="pp-sec is-band pp-tone-paper sh-penn" data-penn-section="">
      <TornEdge tone="paper" seed={51} />
      <div className="pp-in" ref={ref}>
        <div className="sh-penn-head">
          <h2 className="pp-h2 sh-big2">Then Dana writes back.</h2>
          <p className="pp-sub">Most people lose her here. This is Penn, our reply agent. He answers the emails that come back and follows up, in every plan.</p>
        </div>
        <div className="sh-picks" role="group" aria-label="Choose what Dana writes">
          <span>Pick her answer:</span>
          {CASES.map((x, i) => <button key={x.pick} type="button" aria-pressed={c === i} onClick={() => choose(i)}>{x.pick}</button>)}
        </div>
        <div className="sh-desk">
          <div className="sh-him">
            <div className="sh-him-p"><PennFace mood={mood} /></div>
            <ul key={c} aria-label="What Penn thinks">{k.thinks.map((t, i) => <li key={t} className={step >= i + 2 ? "is-on" : ""}>{t}</li>)}</ul>
          </div>
          <div className="pp-win sh-mailwin" aria-live="polite">
            <div className="pp-win-bar"><i /><i /><i /><b>Re: your phone at 5 past 6</b><span className="pp-ex">Example</span></div>
            <div key={c} className={`sh-thread is-${k.out} s${step}`}>
              <div className="sh-msg m1"><b>Dana Reyes</b><p>{k.says}</p></div>
              {k.out === "later" && <div className="sh-cal" aria-hidden="true">{["Jan", "Feb", "March"].map((m) => <span key={m}>{m}</span>)}</div>}
              <div className="sh-msg m2"><b>Penn, for <You /><em>{k.out === "asks" ? "Draft, waiting for a person" : k.out === "later" ? "Sent 2 March" : "Sent"}</em></b><p>{k.answer}</p>
                {k.out === "asks" && <div className="sh-btns"><p>Why I stopped: she wants a signature, and I may not give one.</p><u>Send</u><u>Adjust</u><u>Don&apos;t send</u></div>}
              </div>
              {k.after && <div className="sh-msg m3"><b>Dana Reyes</b><p>{k.after}</p><span className="sh-booked">Thursday 10:00, in your calendar</span></div>}
            </div>
          </div>
        </div>
      </div>
      <TornEdge tone="paper" side="bottom" seed={54} />
    </section>
  );
}
