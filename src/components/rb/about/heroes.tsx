"use client";
import { CALL, START } from "../offers";
import { at, Ex, Go, Quiet, Say, useLoop } from "../kit";
import { cut, face, FIVE, type Id } from "./people";

/* eslint-disable @next/next/no-img-element */
export const ASK = "Talk to Taha, 15 minutes";
const Acts = () => <><Go href={CALL.href}>{ASK}</Go><Quiet href={START.any.href}>or get something free first</Quiet></>;
export const Name = ({ name, agent }: { name: string; agent?: boolean }) => <>{name}{agent && <> (agent)</>}</>;

/** One of us, cut out of the photo so all five stand on the same ground, at one eye line. */
export function Figure({ id, eager }: { id: Id; eager?: boolean }) {
  const p = { src: cut(id), width: id === "penn" ? 520 : 640, height: id === "penn" ? 432 : 830, decoding: "async", loading: eager ? "eager" : "lazy" } as const;
  return <span className={`at-fig is-${id}`}><img {...p} alt="" /></span>;
}

/* ---------------------------------------------------------------- 1. the team picture: three people on sand, two agents on red */
export function HeroFive() {
  // All five in colour from the first moment. Each says their line, the lines stay, and it comes to rest.
  const { ref, i, go, calm } = useLoop(FIVE.length + 1, 1150, { loop: false }), all = calm || i === FIVE.length;
  const now = FIVE[Math.min(i, FIVE.length - 1)];
  return (
    <div className="at-five">
      <Say center title="Three people. Two agents. Your marketing." sub="For companies of 2 to 25 people where the founder does the marketing at night. The agents are software."><Acts /></Say>
      <div className="at-row" ref={ref}>
        {FIVE.map((p, k) => (
          <button key={p.id} type="button" className={`at-one is-${p.id} ${k === i ? "is-on" : ""} ${all || k <= i ? "has-said" : ""}`} onClick={() => go(k)}>
            <span className="at-nm"><b><Name {...p} /></b><em>{p.short}</em></span>
            <Figure id={p.id} eager />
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
      <div className="at-desk-say"><Say title="Hi, I’m Taha. You’ll talk to me." sub="You run a company of 2 to 25 people and do the marketing at night. We take that over."><Acts /></Say></div>
      <div className="at-desk-pic">
        <img src="/images/rb/taha-desk.webp" width={1400} height={933} alt="Taha Anwar at his desk" />
        <ul className="at-pings">{PINGS.map((p, k) => { const w = FIVE.find((x) => x.id === p.id)!; return <li key={p.id} className={at(k, Math.min(i, 3), calm)} data-in={calm || k <= i || undefined}><img src={face(p.id)} width={44} height={44} alt="" /><p><b><Name name={w.first} agent={w.agent} /></b><small>{p.when}</small><span>{p.t}</span></p></li>; })}</ul>
        <Ex>An example morning. Dana is made up.</Ex>
      </div>
    </div>
  );
}
