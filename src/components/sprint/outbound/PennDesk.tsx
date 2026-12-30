"use client";
import { useState } from "react";
import { PENN } from "./data";
import { useSeen } from "./useSeen";

/** Two replies. Penn answers the easy one and holds the hard one, and the visitor gets the three buttons a client gets. */
type Did = null | "send" | "adjust" | "yes3" | "no" | "dont";
export default function PennDesk() {
  const { ref, seen } = useSeen<HTMLDivElement>(0.3);
  const [did, setDid] = useState<Did>(null);
  const draft = did === "yes3" ? "Yes, for your first three months. After that it goes back to the normal rate. Does that work for you?" : did === "no" ? "I'd rather say it straight: we can't match that. What you get for the difference is a full crew on night one. Worth a quick call?" : "Let me check that and come back to you this afternoon with a straight answer.";
  return (
    <div ref={ref} className={`ox-penn ${seen ? "on" : ""}`}>
      <div className="ox-desk">
        <article className="ox-talk">
          <p className="ox-kind">The easy one</p>
          <div className="ox-them"><small>Dana, Brindlewood Pet Food</small>Sure, send it. Thursday after 2 works.</div>
          <div className="ox-us"><small>Penn, in your voice</small>Here it is, two pages. I&rsquo;ve put us down for 2:30 on Thursday, fifteen minutes. Shout if that moves.</div>
          <p className="ox-done"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.4 10.8C5 12.2 6.4 13.9 7.7 15.8 10 10.9 12.8 7.2 16.8 4" /></svg>Answered, and on your calendar</p>
        </article>
        <article className="ox-talk is-held">
          <p className="ox-kind">The hard one</p>
          <div className="ox-them"><small>Marcus, Quillan Outdoor</small>We pay $3 an hour less today. Can you match it?</div>
          <div className="ox-hold">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/images/penn/face-${did === "send" || did === "yes3" || did === "no" ? "happy" : "thinking"}.webp`} width={64} height={64} alt="" loading="lazy" />
            {did === "send" || did === "yes3" || did === "no" ? <p><b>Sent.</b> I&rsquo;ll follow up if Marcus goes quiet.</p> : did === "dont" ? <p><b>Not sent.</b> Nothing goes out. Marcus is yours.</p> : <p><b>Held for you.</b> It&rsquo;s your price, so it&rsquo;s your answer. My draft is ready.</p>}
          </div>
          <div className={`ox-us is-draft ${did === "dont" ? "is-off" : ""}`} aria-live="polite"><small>{did && did !== "adjust" && did !== "dont" ? "Penn, in your voice" : "Draft"}</small>{draft}</div>
          <div className="ox-btns" aria-live="polite">
            {did === null && (<><button type="button" onClick={() => setDid("send")}>Send</button><button type="button" onClick={() => setDid("adjust")}>Adjust</button><button type="button" onClick={() => setDid("dont")}>Don&rsquo;t send</button></>)}
            {did === "adjust" && (<><span>Tell Penn what to say:</span><button type="button" onClick={() => setDid("yes3")}>Yes, for three months</button><button type="button" onClick={() => setDid("no")}>No, but nicely</button></>)}
            {(did === "send" || did === "yes3" || did === "no") && (<><button className="is-plain" type="button" onClick={() => setDid(null)}>Try another</button></>)}
            {did === "dont" && (<><button className="is-plain" type="button" onClick={() => setDid(null)}>Try another</button></>)}
          </div>
        </article>
      </div>
      <p className="ox-pennline"><span>You choose: Penn waits for your yes every time, or answers by itself and holds the hard ones.</span> <a className="pp-link" href={PENN} target="_blank" rel="noopener">Meet Penn</a></p>
      <p className="pp-ex">Example. Penn answers email. On LinkedIn, a person does.</p>
    </div>
  );
}
