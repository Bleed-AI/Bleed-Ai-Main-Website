"use client";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { JOBS } from "@/components/sprint/home/jobs";
import { FreeButton, reduced, Scene } from "../kit/kit";
import "./new.css";
import "./N.css";

/** N. WHO DOES YOUR MARKETING? The page asks, the visitor answers, and the board of thirty jobs (components/sprint/home/jobs.ts) fills with that answer. Then the jobs change hands:
 *  thirty go to us, three stay with them (the same three as in why/C). Nobody presses anything: it answers "I do" by itself. Built 2027-01-01. */
const YOURS = ["Say yes or no", "Know your trade", "Take the call"];
/** Five groups in the order of jobs.ts: [name, first job, jobs]. With their headings they fill two columns of nineteen lines. */
const GROUPS: [string, number, number][] = [["Emails and outreach", 0, 10], ["LinkedIn and films", 10, 7], ["Articles and AI search", 17, 9], ["Pages and tools", 26, 4]];
const WAYS = [{ id: "me", say: "I do, at night.", cell: "You", left: "with you" }, { id: "one", say: "One person.", cell: "One person", left: "with one person" }, { id: "agency", say: "An agency.", cell: "Ask them", left: "ask them which" }, { id: "nobody", say: "Nobody, really.", cell: "Nobody", left: "with nobody" }] as const;
export default function HeroN() {
  const [way, setWay] = useState(0), [ours, setOurs] = useState(0), timers = useRef<number[]>([]), touched = useRef(false);
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  const play = useCallback((k: number, wait: number) => { clear(); setWay(k); setOurs(0); if (reduced()) { setOurs(JOBS.length); return; } for (let i = 1; i <= JOBS.length; i++) timers.current.push(window.setTimeout(() => setOurs(i), wait + i * 62)); }, []);
  useEffect(() => { const t = window.setTimeout(() => { if (!touched.current) play(0, 1500); }, 300); return () => { clearTimeout(t); clear(); }; }, [play]);
  const done = ours >= JOBS.length, w = WAYS[way];
  return (
    <Scene className="hs heroN" label="First screen" at={0}>
      <span className="k-in" hidden />{/* keeps the menu as wide as the page */}
      <div className="heroN-left" data-penn-stage="">
        <h1 className="k-h1">Who does your marketing?</h1>
        <div className="heroN-ways" role="group" aria-label="Who does your marketing?">{WAYS.map((x, k) => <button key={x.id} type="button" aria-pressed={k === way} onClick={() => { touched.current = true; play(k, 1000); }}>{x.say}</button>)}</div>
        <p className="heroN-end" data-done={done || undefined}><b>Meet the last marketing team you&rsquo;ll ever hire.</b> Thirty jobs can move to us, as many a month as your plan holds. Three stay with you.</p>
        <FreeButton />
      </div>
      <div className="heroN-board">
        <p className="heroN-count" aria-hidden="true"><span><b>{ours}</b> with us</span><span><b>{done ? YOURS.length : JOBS.length - ours + (way === 0 ? YOURS.length : 0)}</b> {done ? "with you" : w.left}</span></p>
        <ul>{GROUPS.map(([name, from, len]) => <Fragment key={name}><li className="is-head">{name}</li>{JOBS.slice(from, from + len).map((j, k) => { const i = from + k, us = i < ours; return <li key={j.id} data-us={us || undefined}><span>{j.name}</span><i><b key={us ? "us" : w.id}>{us ? "BleedAI" : w.cell}</b></i></li>; })}</Fragment>)}<li className="is-head">Yours</li>{YOURS.map((y) => <li key={y} className="is-yours"><span>{y}</span><i><b>You</b></i></li>)}</ul>
        <p className="heroN-cap">All thirty are jobs we do today.</p>
      </div>
    </Scene>
  );
}
