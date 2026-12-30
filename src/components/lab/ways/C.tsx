"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AiAnswer, EmailThread, LinkedInPost } from "../exhibits";
import { DANA_SUBJECT, DANA_THREAD } from "../exhibits/data";
import { css, reduced, Scene } from "../kit/kit";
import { WAITING } from "../part/pieces";
import Calc from "./Calc";
import "../part/pieces.css";
import "./labels.css";
import "./C.css";

/** ONE BUYER, ONE WEEK. What Dana sees from Monday to Friday, on one line you can drag. EXAMPLE people and companies all through (exhibits/data.ts). */
const Ad = () => <div className="pt-ad"><b>Where we found the pay</b><ol>{[88, 74, 91, 60, 83, 70, 94, 66, 80, 58, 86, 72, 63].map((w, i) => <li key={i}><i style={{ width: `${w}%` }} /></li>)}<li className="is-pay"><span>$23.50 an hour, nights</span></li></ol></div>;
const WEEK: { day: string; way: string; say: string; w: number; show: ReactNode }[] = [
  { day: "Monday", way: "Outbound", say: "An email lands. It's about her night shift, not about you.", w: 720, show: <EmailThread subject={DANA_SUBJECT} messages={[{ ...DANA_THREAD[0], to: "me", when: "Mon, Jan 11, 9:04 AM" }]} count="1 of 214" /> },
  { day: "Tuesday", way: "Authority", say: "She scrolls LinkedIn at lunch. There's your founder.", w: 520, show: <LinkedInPost example name="Leo Marsh" line="Founder, Harrow Lane Staffing" photo="/images/lab/leo.svg" when="3h" text={WAITING[0].text.slice(0, 2)} media={<Ad />} /> },
  { day: "Thursday", way: "AI visibility", say: "She asks ChatGPT. It reads your article to answer her.", w: 640, show: <AiAnswer example ask={false} q="How long does it take to fill 12 night shift jobs in a warehouse?" open={<><b>Plan on about eight weeks.</b> Nights take longer than days, mostly because fewer people want them.</>} named={[{ name: "Weeks 1 to 3", say: "Finding people who want nights. This is the slow part.", from: "harrowlanestaffing.com" }, { name: "Weeks 4 to 5", say: "Talking to them, checking them, agreeing the start.", from: "harrowlanestaffing.com" }, { name: "Week 6", say: "First shift, usually with half the crew.", from: "harrowlanestaffing.com" }]} close="If you tell me the town and the start time, I can be more exact." /> },
  { day: "Friday", way: "Inbound", say: "She works out what waiting costs her, and leaves her email.", w: 860, show: <Calc /> },
];
export default function WaysWeek() {
  const rail = useRef<HTMLDivElement | null>(null), [at, setAt] = useState(0);
  const go = (i: number) => { const r = rail.current, c = r?.children[i] as HTMLElement | undefined; if (r && c) r.scrollTo({ left: c.offsetLeft - parseFloat(getComputedStyle(r).paddingLeft), behavior: reduced() ? "instant" : "smooth" }); setAt(i); };
  useEffect(() => {
    const r = rail.current; if (!r) return;
    const on = () => { const pad = parseFloat(getComputedStyle(r).paddingLeft), end = r.scrollLeft + r.clientWidth >= r.scrollWidth - 8, kids = [...r.children] as HTMLElement[]; let k = 0; kids.forEach((c, i) => { if (c.offsetLeft - pad <= r.scrollLeft + 160) k = i; }); setAt(end ? kids.length - 1 : k); };
    r.addEventListener("scroll", on, { passive: true }); return () => r.removeEventListener("scroll", on);
  }, []);
  return (
    <Scene className="waysC" label="What we do" at={0.2}>
      <div className="k-in waysC-top">
        <h2 className="k-h2">On Monday she&apos;d never heard of you. <span className="k-soft waysC-then">On Friday she left her email.</span></h2>
        <div className="waysC-days" role="group" aria-label="Pick a day">{WEEK.map((d, i) => <button key={d.day} type="button" aria-pressed={at === i} onClick={() => go(i)}>{d.day}</button>)}</div>
      </div>
      <div className="waysC-rail" ref={rail} tabIndex={0} role="region" aria-label="The week, from Monday to Friday">
        {WEEK.map((d, i) => (
          <article key={d.day} className="waysC-day" style={css({ "--w": `${d.w}px` })}>
            <p className="waysC-line"><b>{d.day}</b><span>{d.way}</span></p>
            <h3 className="k-h3">{d.say}</h3>
            <div className="waysC-show k-lay" style={css({ "--i": i })}>{d.show}</div>
          </article>
        ))}
      </div>
      <p className="k-in k-cap waysC-cap">Dana and Harrow Lane are an example. And nobody can promise Thursday: we write what ChatGPT reads, then ask it every month and count.</p>
    </Scene>
  );
}
