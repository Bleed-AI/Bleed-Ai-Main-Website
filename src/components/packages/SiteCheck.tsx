"use client";

import { useState } from "react";
import c from "./SiteCheck.module.css";

/** Four questions about the visitor's own website. Every "no" turns into the piece of work that fixes it. Nothing is sent or saved. */
const Q = [
  { ask: "Does your first line say what you sell, in words a buyer would use?", fix: "Rebuild the page", href: "/services/page-revamp/" },
  { ask: "Is there something to do besides \u201ccontact us\u201d?", fix: "Put a tool on it", href: "/services/lead-magnet-app/" },
  { ask: "Is there a page that answers the question your buyers type into Google or ChatGPT?", fix: "Write the article", href: "/services/articles/" },
  { ask: "Did anyone send new people to your site this week?", fix: "Post about it", href: "/services/linkedin-posts/" },
];
const SAY = ["Answer honestly. Nobody sees this but you.", "One thing to fix. That is a good site.", "Two of the four are leaking.", "Three out of four. Most of your visitors leave without a trace.", "All four. Then there is a lot to win, and it starts with the page."];

export default function SiteCheck() {
  const [a, setA] = useState<(boolean | null)[]>(Q.map(() => null));
  const no = a.filter((x) => x === false).length, done = a.every((x) => x !== null);
  const say = done && no === 0 ? "Four times yes. You may not need us for this one." : SAY[no];
  return (
    <div className={c.board}>
      <span className={c.clip} aria-hidden="true" />
      <div className={c.sheet}>
        <h2>Check your own site</h2>
        <ol>
          {Q.map((q, i) => (
            <li key={q.fix}>
              <fieldset>
                <legend>{q.ask}</legend>
                <span className={c.pick}>
                  {([["Yes", true], ["No", false]] as const).map(([t, v]) => (
                    <label key={t} data-on={a[i] === v} data-no={!v}><input type="radio" name={`sc${i}`} checked={a[i] === v} onChange={() => setA((p) => p.map((x, k) => (k === i ? v : x)))} />{t}</label>
                  ))}
                </span>
                <a href={q.href} className={c.fix} data-show={a[i] === false} tabIndex={a[i] === false ? 0 : -1} aria-hidden={a[i] !== false}>{q.fix}</a>
              </fieldset>
            </li>
          ))}
        </ol>
        <p className={c.say} aria-live="polite">{say}</p>
      </div>
    </div>
  );
}
