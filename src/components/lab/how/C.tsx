"use client";
import { useState } from "react";
import { Scene, css } from "../kit/kit";
import { freeBuildHref } from "@/lib/free-build";
import { PRICING_LINK } from "@/lib/offer";
import { FINE } from "./plans";
import "./C.css";

/** One month of Launch on one page. The amounts are Launch for "book meetings" (PRICING-ROUND-2.md); the company and its posts are made up. */
type Day = { post: string; more?: [string, string] };
const WEEKS: Day[][] = [
  [{ post: "The rota lives in one person's head" }, { post: "What a no-show costs on a Friday", more: ["Call", "Your strategy call. What to push this month."] }, { post: "Two sites, two spreadsheets", more: ["Article", "How do you plan shifts across two warehouses?"] }, { post: "Ask your shift leads this on Monday" }, { post: "We got overtime wrong for a year" }],
  [{ post: "Night shift is a different job" }, { post: "The 6am phone call" }, { post: "Why good people leave in week three", more: ["Article", "What does overtime really cost a cold store?"] }, { post: "Four new leads won't fix the plan", more: ["Page", "Your landing page goes live."] }, { post: "A rota you can read across the room" }],
  [{ post: "Peak season starts in August" }, { post: "Who covers when Sam is off?" }, { post: "Swap requests, and who says yes", more: ["Article", "How many shift leads do 140 people need?"] }, { post: "The real cost of a late truck" }, { post: "Our founder's first warehouse job" }],
  [{ post: "Overtime is a planning problem" }, { post: "One screen for both docks" }, { post: "What cold rooms do to a schedule", more: ["Article", "Shift software, or a better spreadsheet?"] }, { post: "Stop texting the whole team" }, { post: "Ask this before you buy software", more: ["Report", "Who ChatGPT named this month, and where you weren't."] }],
];
const NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const SUM: [string, string][] = [["15,000", "emails, up to"], ["600", "LinkedIn requests, up to"], ["20", "posts"], ["4", "articles"], ["1", "landing page"], ["1", "strategy call"]];

export default function HowC() {
  const [week, setWeek] = useState(0);
  return (
    <Scene room="paperroom" label="What a month of Launch holds" className="howC" at={0.35}>
      <div className="k-in">
        <div className="howC-head"><h2 className="k-h2">This is a month for $2,500. <span className="k-soft">You hired nobody.</span></h2></div>
        <div className="howC-page">
          <a className="howC-free" href={freeBuildHref()} data-penn-cta=""><b>Before day one: your first build, free.</b><span>Like it, and the month starts. Don&apos;t, and it&apos;s still yours.</span></a>
          <div className="k-sheet k-lay howC-sheet">
            <div className="howC-bar"><p><b>Launch</b><i>Best place to start</i></p><p className="howC-every">Every working day: up to 750 emails, up to 30 LinkedIn requests, and Penn, our AI, on the email replies.</p></div>
            <div className="howC-tabs" role="group" aria-label="Week">{WEEKS.map((_, w) => <button key={w} type="button" aria-pressed={w === week} onClick={() => setWeek(w)}>Week {w + 1}</button>)}</div>
            <div className="howC-grid">
              {WEEKS.map((days, w) => <ol key={w} className="howC-week" data-on={w === week || undefined} aria-label={`Week ${w + 1}`}>
                {days.map((d, i) => <li key={d.post}><span className="howC-d">{w ? <>{w * 7 + i + 1}</> : <>{NAMES[i]} {i + 1}</>}</span><span className="howC-dm">{NAMES[i]}</span>
                  <p className="k-line" style={css({ "--i": w * 0.55 })}><small>Post</small>{d.post}</p>
                  {d.more && <p className={`k-line is-${d.more[0].toLowerCase()}`} style={css({ "--i": w * 0.55 + 0.5 })}><small>{d.more[0]}</small>{d.more[1]}</p>}
                </li>)}
              </ol>)}
            </div>
            <ul className="howC-sum">{SUM.map(([n, t]) => <li key={t}><b>{n}</b><span>{t}</span></li>)}</ul>
          </div>
        </div>
        <div className="howC-foot">
          <p className="k-cap">Example: a month for a made-up shift planning company that wants meetings, once its inboxes are warm (about two weeks). Posts run up to 5 a week, articles up to 1. {FINE}</p>
          <div><a className="k-btn" href={freeBuildHref()} data-penn-cta="">Get your first build free</a><a className="k-link" href={PRICING_LINK.href}>See Growth and Full team</a></div>
        </div>
      </div>
    </Scene>
  );
}
