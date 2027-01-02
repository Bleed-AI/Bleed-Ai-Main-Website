"use client";
import { useEffect, useState } from "react";
import { CALL, START } from "../offers";
import { at, Ex, Go, Quiet, Say, useLoop } from "../kit";
import { cut, face, FIVE, type Id } from "./people";

/* eslint-disable @next/next/no-img-element */
const Acts = () => <><Go href={CALL.href}>Talk to Taha, 15 minutes</Go><Quiet href={START.any.href}>or get something free first</Quiet></>;
export const Name = ({ name, agent }: { name: string; agent?: boolean }) => <>{name}{agent && <> (agent)</>}</>;

/** One of us, cut out of the photo so all five stand on the same ground. Grey until it is their turn. */
export function Figure({ id, on, eager }: { id: Id; on: boolean; eager?: boolean }) {
  const p = { src: cut(id), width: id === "penn" ? 520 : 640, height: id === "penn" ? 432 : 860, decoding: "async", loading: eager ? "eager" : "lazy" } as const;
  return <span className={`at-fig is-${id} ${on ? "is-on" : ""}`}><img {...p} alt="" className="g" /><img {...p} alt="" className="c" /></span>;
}

/* ---------------------------------------------------------------- 1. the team picture: three people on sand, two agents on red */
export function HeroFive() {
  // Each says their line, the lines stay, and it comes to rest as one picture of all five in colour. A press brings one of them back.
  const { ref, i, go, calm } = useLoop(FIVE.length + 1, 1350, { loop: false }), all = calm || i === FIVE.length;
  const now = FIVE[Math.min(i, FIVE.length - 1)];
  return (
    <div className="at-five">
      <Say center title="Three people. Two agents. Your marketing." sub="For small B2B companies where the founder still does the marketing at night. This is all of us."><Acts /></Say>
      <div className="at-row" ref={ref}>
        {FIVE.map((p, k) => (
          <button key={p.id} type="button" className={`at-one is-${p.id} ${all || k === i ? "is-lit" : ""} ${k === i ? "is-on" : ""} ${all || k <= i ? "has-said" : ""}`} onClick={() => go(k)} aria-label={`${p.name}${p.agent ? " (agent)" : ""}, ${p.role}. ${p.says}`}>
            <span className="at-nm"><b><Name {...p} /></b><em>{p.short}</em></span>
            <Figure id={p.id} on={all || k === i} eager />
            <span className="at-say">“{p.says}”</span>
          </button>
        ))}
      </div>
      <p className={`at-said ${now.agent ? "is-agent" : ""}`} key={now.id} aria-hidden="true"><b><Name name={now.first} agent={now.agent} />:</b> “{now.says}”</p>
    </div>
  );
}

/* ---------------------------------------------------------------- 2. Taha's desk: the other four write to him all day */
const PINGS: { id: Id; t: string; when: string }[] = [
  { id: "elara", when: "8:10", t: "12 companies fit. Three have a reason to hear from us this week." },
  { id: "sophiya", when: "9:25", t: "No to Thursday’s post. We can’t prove the second line." },
  { id: "shahwaiz", when: "10:40", t: "All inboxes checked. One gets a rest." },
  { id: "penn", when: "11:22", t: "Dana said yes to Thursday at 2:30." },
];
export function HeroDesk() {
  const { ref, i, calm } = useLoop(5, [2400, 2400, 2400, 2600, 4200], { rest: 4 });
  return (
    <div className="at-desk" ref={ref}>
      <div className="at-desk-say"><Say title="Hi, I’m Taha. You’ll talk to me." sub="I started BleedAI and I take the first call myself. The other four write to me all day."><Acts /></Say></div>
      <div className="at-desk-pic">
        <img src="/images/rb/taha-desk.webp" width={1400} height={933} alt="Taha Anwar at his desk" />
        <ul className="at-pings">{PINGS.map((p, k) => { const w = FIVE.find((x) => x.id === p.id)!; return <li key={p.id} className={at(k, Math.min(i, 3), calm)} data-in={calm || k <= i || undefined}><img src={face(p.id)} width={44} height={44} alt="" /><p><b><Name name={w.first} agent={w.agent} /></b><small>{p.when}</small><span>{p.t}</span></p></li>; })}</ul>
        <Ex>An example morning. Dana is made up.</Ex>
      </div>
    </div>
  );
}

/** True once the page has loaded on the visitor's side. */
export function useReady() { const [r, s] = useState(false); useEffect(() => s(true), []); return r; }
