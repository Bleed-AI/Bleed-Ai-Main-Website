"use client";

import { useState } from "react";
import c from "./NoteBet.module.css";

/** Two real invite notes. The result sits under a paper flap; picking either one opens both. Without scripts there are no flaps. */
const NOTES = [
  { who: "The personal group", note: "[first name], saw your post on the foundation tests with three soil conditions. good to connect.", yes: "19.0%" },
  { who: "The plain group", note: "[first name], would love to connect.", yes: "17.8%" },
];

export default function NoteBet() {
  const [bet, setBet] = useState<number | null>(null);
  return (
    <div className={`${c.wrap} rv`} data-open={bet !== null || undefined}>
      <ul className={c.notes}>
        {NOTES.map((n, i) => (
          <li key={n.who} className={c.slip}>
            <h3 className={c.who}>{n.who}</h3>
            <p className={c.note}>{n.note}</p>
            <div className={c.under}>
              <p className={c.num}><b>{n.yes}</b> said yes</p>
              {bet === i && <span className={c.mine}>Your pick</span>}
              <button type="button" className={c.flap} onClick={() => setBet(i)} disabled={bet !== null} aria-label={`I think ${n.who.toLowerCase()} got more yeses`}>I bet on this one</button>
            </div>
          </li>
        ))}
      </ul>
      <div className={c.say}>
        <p className={c.hint} aria-hidden="true">Pick the group you would bet on. Both flaps open.</p>
        <p className={c.verdict} aria-live="polite">About the same, so no winner. Read on 22 October 2026. A few more people said yes after that, which is how the whole campaign ended at 20.8%.</p>
      </div>
    </div>
  );
}
