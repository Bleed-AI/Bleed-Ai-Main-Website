"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { LANES, WORK } from "./howdata";
import "./about.css";

/** One piece of work, start to finish, drawn as a line that moves between three hands: you, one of us, our agents. */
export default function WhoDoesWhat() {
  const [at, setAt] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const w = WORK[at];
  const lane = (who: string) => LANES.findIndex((l) => l.id === who);
  const count = (who: string) => w.steps.filter(([x]) => x === who).length;
  const n = w.steps.length;
  // The red line, in a box of n columns by 3 rows.
  const pts = w.steps.map(([who], i) => [i + 0.5, lane(who) + 0.5]);
  const path = pts.reduce((s, [x, y], i) => (i ? `${s} C ${pts[i - 1][0] + 0.5} ${pts[i - 1][1]}, ${x - 0.5} ${y}, ${x} ${y}` : `M ${x} ${y}`), "");
  const onKey = (e: KeyboardEvent) => {
    const to = e.key === "ArrowRight" ? at + 1 : e.key === "ArrowLeft" ? at - 1 : -9;
    if (to === -9) return;
    e.preventDefault();
    const i = (to + WORK.length) % WORK.length;
    setAt(i);
    tabs.current[i]?.focus();
  };
  return (
    <div className="ab-who">
      <div role="tablist" aria-label="Pick a piece of work" className="ab-tabs" onKeyDown={onKey}>
        {WORK.map((x, i) => (
          <button key={x.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`ab-t-${x.id}`} aria-selected={i === at} aria-controls="ab-panel" tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)} className="ab-tab">{x.tab}</button>
        ))}
      </div>
      <div id="ab-panel" role="tabpanel" aria-labelledby={`ab-t-${w.id}`} className="ab-board" key={w.id} style={{ "--n": n } as CSSProperties}>
        {LANES.map((l, i) => (
          <div key={l.id} className={`ab-lane is-${l.id}`} style={{ gridRow: i + 1 }}>
            <p className="ab-lane-t"><b>{l.name}{l.id === "agents" && /* eslint-disable-next-line @next/next/no-img-element */ <img src="/images/penn/face-reading.webp" alt="" width={34} height={34} className="ab-penn" />}</b><span>{l.line}</span></p>
          </div>
        ))}
        <svg className="ab-line" viewBox={`0 0 ${n} 3`} preserveAspectRatio="none" aria-hidden="true"><path d={path} /></svg>
        <ol className="ab-steps">
          {w.steps.map(([who, t], i) => (
            <li key={t} className={`ab-step is-${who}`} style={{ gridColumn: i + 1, gridRow: lane(who) + 1, "--d": `${180 + i * 150}ms` } as CSSProperties}>
              <span className="ab-who-m">{LANES[lane(who)].name}</span>{t}
            </li>
          ))}
        </ol>
      </div>
      <p className="ab-sum" aria-live="polite">
        <span><b>{count("agents")}</b> steps our agents do</span>
        <span><b>{count("us")}</b> {count("us") === 1 ? "needs" : "need"} one of us</span>
        <span><b>{count("you")}</b> {count("you") === 1 ? "needs" : "need"} you</span>
        <span>and it&apos;s {w.done}.</span>
      </p>
    </div>
  );
}
