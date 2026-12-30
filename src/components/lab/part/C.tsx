"use client";
import { useState } from "react";
import { css, Scene } from "../kit/kit";
import "./C.css";

/** TWO HOURS. The first month as a wall calendar: our work in ink, yours a red strip, 30 minutes twice as high as 15. A switch leaves only the red.
 *  The two hours: 30 minutes interview + 4 x 15 minutes reading + a 30 minute call = 120 minutes, our estimate (components/sprint/authority/Hours.tsx; /outbound/ says "about two hours" too).
 *  Order of the month: posts and articles first, inboxes warm up for about two weeks, email from week three (Questions.tsx, outbound/FirstMonth.tsx). February 2027 starts on a Monday. */
type Day = { d: number; t: string; you?: number; y?: string };
const DAYS: Day[] = [
  { d: 1, t: "We read all you have", you: 30, y: "We interview you" }, { d: 2, t: "Your buyer list starts, new inboxes warm up" }, { d: 3, t: "First three posts written" }, { d: 4, t: "Posts checked, waiting in your app", you: 15, y: "Read, say yes" }, { d: 5, t: "Your first post goes out" },
  { d: 8, t: "First article researched" }, { d: 9, t: "Posts go out, the next ones are written" }, { d: 10, t: "Article written, every number checked" }, { d: 11, t: "Article and first emails in your app", you: 15, y: "Read, say yes" }, { d: 12, t: "The article is live on your site" },
  { d: 15, t: "Inboxes are warm, email starts" }, { d: 16, t: "Penn answers the first replies" }, { d: 17, t: "Posts go out, second article written" }, { d: 18, t: "Next posts and article in your app", you: 15, y: "Read, say yes" }, { d: 19, t: "Second article live" },
  { d: 22, t: "The weaker email goes, the better one stays" }, { d: 23, t: "Posts go out, follow-ups go out" }, { d: 24, t: "We ask the AI assistants again" }, { d: 25, t: "The first posts for March are ready", you: 15, y: "Read, say yes" }, { d: 26, t: "One page: what ran, what came back", you: 30, y: "One call about it" },
];
export default function PartMonth() {
  const [mine, setMine] = useState(false); let k = 0;
  return (
    <Scene className="partC" label="Your part of the month" at={0.2}>
      <div className="k-in">
        <div className="partC-top">
          <h2 className="k-h2">It&apos;s our month. <br />You give it two hours.</h2>
          <div className="partC-switch" role="group" aria-label="Show"><button type="button" aria-pressed={!mine} onClick={() => setMine(false)}>Everybody&apos;s work</button><button type="button" aria-pressed={mine} onClick={() => setMine(true)}>Only my part</button></div>
        </div>
        <div className={`partC-cal k-sheet ${mine ? "is-mine" : ""}`} role="group" aria-label="February 2027, a first month. Example">
          <p className="partC-month"><b>February</b><span>Example: a first month with posts, articles and email</span></p>
          <ol className="partC-week" aria-hidden="true">{["Mon", "Tue", "Wed", "Thu", "Fri"].map((x) => <li key={x}>{x}</li>)}</ol>
          <ol className="partC-days">{DAYS.map((x) => <li key={x.d}><b>{x.d}</b><p>{x.t}</p>{x.you && <span className={`k-lay is-${x.you}`} style={css({ "--i": 2 + k++ })}><b>{x.y}</b>{x.you} minutes</span>}</li>)}</ol>
        </div>
        <p className="k-cap partC-cap">Two hours is our estimate: an interview, four short reads and one call.</p>
      </div>
    </Scene>
  );
}
