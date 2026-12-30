"use client";
import { useState } from "react";
import Icon from "../exhibits/Icon";
import "./Calc.css";

/** A small tool on a client's site, working. EXAMPLE: the made-up staffing firm of the exhibits. Lays itself out by its own width (480 to 900).
 *  The sum: open spots x weeks x 40 hours x the extra half of time and a half on $23.50 an hour.
 *  It shows an email being left and nothing after that: the path from here to a client's inbox is not built (sprint-2027-01/pages/judge-truth.md, row 8). */
export default function Calc({ chrome = true, className = "" }: { chrome?: boolean; className?: string }) {
  const [spots, setSpots] = useState(12), [weeks, setWeeks] = useState(6), [sent, setSent] = useState(false);
  const cost = Math.round((spots * weeks * 40 * 11.75) / 100) * 100;
  const slide = (label: string, v: number, max: number, set: (n: number) => void) => (
    <label><span>{label}<b>{v}</b></span><input type="range" min={1} max={max} value={v} style={{ "--v": `${((v - 1) / (max - 1)) * 100}%` } as React.CSSProperties} onChange={(e) => { set(+e.target.value); setSent(false); }} /></label>
  );
  return (
    <div className={`wc k-win ${className}`} role="group" aria-label="A calculator on a staffing firm's site. Example">
      {chrome && <div className="wc-bar" aria-hidden="true"><i /><i /><i /><span><Icon n="lock" s={14} />harrowlanestaffing.com/night-shift-cost</span><em>Example</em></div>}
      <div className="wc-in">
        <div className="wc-ask">
          <h3>What does an empty night shift cost you?</h3>
          {slide("People you're short", spots, 40, setSpots)}
          {slide("Weeks it's been open", weeks, 20, setWeeks)}
        </div>
        <div className="wc-out">
          <p>Overtime so far</p>
          <output>${cost.toLocaleString("en-US")}</output>
          <p>The crew you have, at time and a half, covering {spots} {spots === 1 ? "person" : "people"}.</p>
          <div className="wc-send"><span>dana@brindlewoodpet.com</span><button type="button" onClick={() => setSent(true)}>{sent ? <Icon n="check" s={18} /> : null}{sent ? "Thanks, Dana" : "Leave my email"}</button></div>
        </div>
      </div>
    </div>
  );
}
