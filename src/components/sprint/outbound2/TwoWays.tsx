"use client";
import { useState } from "react";
import { useSeen } from "../outbound/useSeen";
/** One buyer, two ways to reach her. The visitor decides where she answers and sees everything else stop. The people are an example, the rules are ours:
 *  one email, one follow-up, one LinkedIn invitation, and an answer anywhere stops the rest. On LinkedIn the client answers. */
type Step = { t: string; k?: "her" | "off" };
type Case = { id: string; tab: string; email: Step[]; linkedin: Step[]; h: string; p: string };
const CASES: Case[] = [
  { id: "linkedin", tab: "She answers on LinkedIn", email: [{ t: "Email, about the new jobs" }, { t: "Follow-up", k: "off" }], linkedin: [{ t: "Your invitation" }, { t: "Accepted" }, { t: "“Who did you staff there?”", k: "her" }], h: "You answer her.", p: "It’s your profile, so it’s you. We tell you who wrote. No more emails go out." },
  { id: "email", tab: "She answers the email", email: [{ t: "Email, about the new jobs" }, { t: "“Sure, send it.”", k: "her" }], linkedin: [{ t: "Your invitation" }, { t: "Anything after it", k: "off" }], h: "Penn answers her.", p: "The LinkedIn side goes quiet, and the follow-up never goes out." },
  { id: "none", tab: "She says nothing", email: [{ t: "Email, about the new jobs" }, { t: "Follow-up" }, { t: "A third email", k: "off" }], linkedin: [{ t: "Your invitation" }, { t: "A second try", k: "off" }], h: "We leave her alone.", p: "One email, one follow-up, one invitation. Then we stop." },
];
export default function TwoWays() {
  const { ref, seen } = useSeen<HTMLDivElement>(0.35), [i, setI] = useState(0), c = CASES[i];
  const lane = (name: string, src: string, steps: Step[], from: number) => (
    <div className="ow-lane">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <p className="ow-way"><img src={src} width={28} height={28} alt="" />{name}</p>
      <ol>{steps.map((s, n) => <li key={n} className={s.k ? `is-${s.k}` : ""} style={{ "--i": n * 2 + from } as React.CSSProperties}><span>{s.t}</span>{s.k === "off" && <small>not sent</small>}</li>)}</ol>
    </div>
  );
  return (
    <div ref={ref} className={`ow-two ${seen ? "on" : ""}`}>
      <div className="ow-chips" role="group" aria-label="What does she do?">{CASES.map((x, n) => <button key={x.id} type="button" aria-pressed={n === i} onClick={() => setI(n)}>{x.tab}</button>)}</div>
      <div className="ow-lanes" key={c.id}>
        <div>{lane("Email", "/images/outbound/brand/gmail.png", c.email, 0)}{lane("LinkedIn", "/images/outbound/brand/linkedin.png", c.linkedin, 1)}</div>
        <div className="ow-then" role="status"><p className="ow-thenh">{c.h}</p><p>{c.p}</p></div>
      </div>
      <p className="pp-ex">Example. Up to 600 invitations a month, all from your own profile.</p>
    </div>
  );
}
