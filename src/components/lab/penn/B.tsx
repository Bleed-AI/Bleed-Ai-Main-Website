"use client";
import { useState } from "react";
import { Scene } from "../kit/kit";
import PennBody from "./PennBody";
import type { Mood } from "./rig";
import "./sec.css";
import "./B.css";

/**
 * B. The ones he held back. 184 = follow-ups that were due on BleedAI's own campaigns between 18 November and 30 December 2026 and did not go out,
 * counted in Penn's records (penn_cases, kind followup, status closed) on 30 December; 62 carry a reason he wrote. The five shown are real reasons
 * (cases 9c2b9711, a8fd98f1, the 3 December return, the 10 December fourth touch, the 5 January promise) with names, dates and drafts changed.
 */
const HELD: { to: string; subject: string; draft: string; why: string; mood: Mood }[] = [
  { to: "Marcus", subject: "Re: the plan you asked for", draft: "Hi Marcus, did you get a chance to look at the plan? I have Tuesday at 10 or Thursday at 2 if you'd like to go through it on a quick call.", why: "He wrote \"don't call, just the doc\". This asks for a call.", mood: "concerned" },
  { to: "Helena", subject: "Re: one last note", draft: "Hi Helena, one more idea for your spring range. We could rewrite the three product pages people leave the fastest.", why: "We told her that was our last email. Keep our word.", mood: "proud" },
  { to: "Priya", subject: "Re: out of office", draft: "Hi Priya, welcome back! Hope the break was good. Picking up where we left off, I looked at your pricing page again.", why: "I welcomed her back two days ago. Twice, and I'm a machine.", mood: "startled" },
  { to: "Jonas", subject: "Re: the two posts", draft: "Hi Jonas, just coming back to this in case it got buried. Any thoughts on the posts?", why: "He has everything he asked for. I've got nothing new, so this is only a nudge.", mood: "sleepy" },
  { to: "Amara", subject: "Re: distributors first", draft: "Hi Amara, a quick thought before the holidays about the distributor page we talked about.", why: "Taha promised her a note on the 5th. This one would spoil it.", mood: "thinking" },
];

export default function B() {
  const [i, setI] = useState(0), n = HELD.length, next = () => setI((x) => (x + 1) % n), h = HELD[i];
  return (
    <Scene className="pnB" label="The follow-ups Penn did not send">
      <div className="k-in pnB-g">
        <div className="pnB-l">
          <p className="k-num pnB-num">184</p>
          <h2 className="k-h2">follow-ups were due. <span className="k-soft">Penn kept them back.</span></h2>
          <p className="k-p">He&apos;s the AI that answers people who write back to your emails. He reads everything first, so he also knows when to stay quiet.</p>
          <button type="button" className="ps-ask" data-ask-penn="pennstop">Ask him when he stops</button>
          <p className="k-cap pnB-c">Counted in our own campaigns, 18 November to 30 December 2026. In 62 of them he wrote down why.</p>
        </div>
        <div className="pnB-r">
          <div className="k-red k-slide pnB-red" aria-hidden="true" />
          <div className="pnB-stack">
            <div className="pnB-penn" data-penn-stage=""><PennBody mood={h.mood} /></div>
            {[1].map((d) => <div key={d} className={`k-win pnB-back b${d}`} aria-hidden="true"><div className="ps-mail"><header><b>Penn</b><span>to {HELD[(i + d) % n].to}</span></header></div></div>)}
            <button type="button" className="k-win pnB-front k-lay" onClick={next} aria-label="Show the next one he kept back">
              <span key={i} className="ps-mail k-swap pnB-mail"><header><b>Penn</b><span>to {h.to}</span><em>Not sent</em></header><span className="ps-body"><b className="pnB-s">{h.subject}</b><span>{h.draft}</span></span></span>
              <span className="ps-foot"><u className="pnB-off">Send</u><span>{i + 1} of {n}</span><span className="pnB-nx">Next one<svg viewBox="0 0 24 14" aria-hidden="true"><path d="M1 7h21M16 1l6 6-6 6" /></svg></span></span>
            </button>
          </div>
          <div className="pnB-why">
            <p key={i} className="k-swap" role="status">{h.why}</p>
          </div>
        </div>
      </div>
      <p className="k-in k-cap pnB-ex">Real reasons from his notes. Names, dates and the drafts are changed.</p>
    </Scene>
  );
}
