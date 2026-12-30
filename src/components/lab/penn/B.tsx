"use client";
import { useState } from "react";
import { Scene } from "../kit/kit";
import PennBody from "./PennBody";
import MailWin from "./Mail";
import type { Mood } from "./rig";
import "./sec.css";
import "./B.css";

/**
 * B. The ones he held back. 51 = follow-ups due on BleedAI's own campaigns between 18 November and 30 December 2026 where Penn himself read the
 * thread, decided to send nothing and wrote the reason (penn_cases: client bleedai, kind followup, status closed, gate verdict close, decision.action
 * close, a written strategy). Checked again on 30 December: 184 closed in all = 51 his own decision, 78 owned by another sequence, 38 not due yet,
 * 6 out of office, 11 he wanted to send. The five shown are among the 51 (9c2b9711, a8fd98f1, 406c47a6, c0f2c152, 6d94d964), reworded, with people
 * and drafts changed. Count again on the day it goes live.
 */
const HELD: { to: string; subject: string; draft: string; why: string; mood: Mood }[] = [
  { to: "Marcus", subject: "Re: the plan you asked for", draft: "Hi Marcus, did you get a chance to look at the plan? I have Tuesday at 10 or Thursday at 2 if you’d like to go through it on a quick call.", why: "He asked for the plan and no call. This asks for a call.", mood: "concerned" },
  { to: "Helena", subject: "Re: one last note", draft: "Hi Helena, one more idea for your spring range. We could rewrite the three product pages people leave the fastest.", why: "We told her that was our last email. Keep our word.", mood: "proud" },
  { to: "Priya", subject: "Re: out of office", draft: "Hi Priya, welcome back! Hope the break was good. Picking up where we left off, I looked at your pricing page again.", why: "I welcomed her back two days ago. Twice, and I’m a machine.", mood: "startled" },
  { to: "Jonas", subject: "Re: the two posts", draft: "Hi Jonas, just coming back to this in case it got buried. Any thoughts on the posts?", why: "He has everything he asked for. I’ve got nothing new, so this is only a nudge.", mood: "sleepy" },
  { to: "Amara", subject: "Re: distributors first", draft: "Hi Amara, a quick thought before the holidays about the distributor page we talked about.", why: "Taha promised her a note on the 5th. This one would spoil it.", mood: "thinking" },
];

export default function B() {
  const [i, setI] = useState(0), n = HELD.length, next = () => setI((x) => (x + 1) % n), h = HELD[i];
  return (
    <Scene className="pnB" label="The follow-ups Penn did not send">
      <div className="k-in pnB-g">
        <div className="pnB-l">
          <p className="k-num pnB-num">51</p>
          <h2 className="k-h2">follow-ups were due. Penn read the thread and sent nothing.</h2>
          <p className="k-p">Penn is our AI. He answers the people who write back to your emails, and he knows when one more message would only annoy them.</p>
          <button type="button" className="ps-ask" data-ask-penn="pennstop">Ask him when he stops</button>
          <p className="k-cap pnB-c">Counted in our own campaigns, 18 November to 30 December 2026. He wrote down why each time.</p>
        </div>
        <div className="pnB-r">
          <div className="k-red k-slide pnB-red" aria-hidden="true" />
          <div className="pnB-stack">
            <div className="pnB-penn" data-penn-stage=""><PennBody mood={h.mood} /></div>
            {[1].map((d) => <div key={d} className={`k-win pnB-back b${d}`} aria-hidden="true"></div>)}
            <div className="pnB-front k-lay" onClick={next}>
              <MailWin key={i} className="pnB-win" label={`A draft to ${h.to} that was not sent`} lines={[{ to: h.to.toLowerCase(), when: "Not sent", body: [<b key="s" className="pnB-s">{h.subject}</b>, h.draft] }]}
                foot={<div className="ps-foot"><u className="pnB-off">Send</u><span>{i + 1} of {n}</span><button type="button" className="pnB-nx">Next one<svg viewBox="0 0 24 14" aria-hidden="true"><path d="M1 7h21M16 1l6 6-6 6" /></svg></button></div>} />
            </div>
          </div>
          <div className="pnB-why">
            <p key={i} className="k-swap" role="status">{h.why}</p>
          </div>
        </div>
      </div>
      <p className="k-in k-cap pnB-ex">Real reasons, in shorter words. The people and the drafts are changed.</p>
    </Scene>
  );
}
