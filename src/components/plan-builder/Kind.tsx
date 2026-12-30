"use client";

import { useRef, useState, type CSSProperties } from "react";
import { NOTE_ID, type Pointed } from "./Explain";
import Ic from "./icons";
import Roll from "./Roll";
import { areaOf, levelAt, put, type Plan, type Spot } from "./math";
import { effect, full, monthly, spotOf } from "./words";

/** Three of our own films, one more for every press. */
const REELS = ["email-credit-score", "circle-back", "tap-the-song"];

/** One kind of work is one box with a counter. Red = in the plan. The amount is the big thing, plus goes to the next step and says
 *  what the plan becomes before you press, minus goes one back, and the box fills up as the amount grows. */
export default function Kind({ id, wide, plan, about, onSet, onPoint, onAway, onTap, noteKey }: {
  id: string; wide?: boolean; plan: Plan; /** more words under the amount */ about?: string;
  onSet: (next: Plan) => void; onPoint: (p: Pointed, quick?: boolean) => void; onAway: () => void; onTap: (s: Spot) => void; noteKey: string;
}) {
  const finger = useRef(false), [peek, setPeek] = useState(0), plusB = useRef<HTMLButtonElement>(null);
  const a = areaOf(id), now = plan[id] || 0, most = a.levels.length - 1, s = spotOf(plan, id), l = levelAt(s), up = now < most ? put(plan, id, now + 1) : null, down = now ? put(plan, id, now - 1) : null;
  const says = up ? monthly(plan, up) : "", at = says.split("plan becomes ");   // a narrow box says "plan: $2,800"
  const go = up && a.levels[now + 1], n = Number(l.big.replace(/,/g, ""));
  return (
    <div className={`kd is-${id}${now ? " is-on" : ""}${wide ? " is-wide" : ""}`} role="group" aria-label={a.name} onPointerEnter={(e) => { if (e.pointerType === "mouse") onPoint({ spot: s, el: e.currentTarget }); }} onPointerLeave={(e) => { if (e.pointerType === "mouse") onAway(); }}
      style={{ "--f": now / most, "--p": Math.max(0, now + peek) / most } as CSSProperties}>
      <button type="button" className="kd-b" aria-describedby={noteKey === id ? NOTE_ID : undefined}
        onPointerDown={(e) => { finger.current = e.pointerType !== "mouse"; }} onKeyDown={() => { finger.current = false; }}
        onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) onPoint({ spot: s, el: e.currentTarget.parentElement! }, true); }} onBlur={onAway}
        onClick={(e) => { if (finger.current) onTap(s); else onPoint({ spot: s, el: e.currentTarget.parentElement! }, true); }}>
        <Ic id={id} />
        <span className="pb-sr">{now ? `In your plan: ${full(s)}` : `Not in your plan: ${full(s)}`}. What it is</span>
        <span className="kd-n" aria-hidden="true"><Roll value={n} /></span>
        <span className="kd-u" aria-hidden="true">{l.unit}{now && about ? <small>{about}</small> : null}</span>
      </button>
      {id === "video" && <span className="kd-r" aria-hidden="true">{REELS.map((f, i) => <img key={f} src={`/images/sprint-home/${f}.webp`} alt="" width={70} height={125} loading="lazy" className={i < now ? "is-on" : ""} />)}</span>}{/* eslint-disable-line @next/next/no-img-element */}
      {id === "automation" && <p className="kd-pick"><b>Pick one:</b> {a.parts.map((x) => x.name[0].toLowerCase() + x.name.slice(1)).join(", ").replace(/, ([^,]*)$/, ", or $1")}.</p>}
      {now > 0 && most > 1 && <span className="kd-x" key={now} aria-hidden="true">&times;{now}</span>}
      <span className="kd-f" aria-hidden="true">{Array.from({ length: most }, (_, i) => <i key={i} className={i < now + Math.min(0, peek) ? "is-on" : i < now + peek ? "is-peek" : i < now ? "is-leaving" : ""} />)}</span>
      <div className="kd-c">
        {down && <button type="button" className="kd-m" aria-label={`Less: ${now > 1 ? full({ area: id, level: now - 1 }) : `take ${a.name} out`}. ${effect(plan, down)}`}
          onPointerEnter={(e) => { if (e.pointerType === "mouse") setPeek(-1); }} onPointerLeave={() => setPeek(0)}
          onClick={(e) => { onSet(down); if (now === 1) { setPeek(0); if (e.currentTarget.matches(":focus-visible")) requestAnimationFrame(() => plusB.current?.focus({ preventScroll: true })); } }}><b aria-hidden="true">&minus;</b></button>}
        {up && go ? <button ref={plusB} type="button" className="kd-p" onPointerEnter={(e) => { if (e.pointerType === "mouse") setPeek(1); }} onPointerLeave={() => setPeek(0)} onClick={() => { onSet(up); if (now + 1 === most) setPeek(0); }}>
          <b aria-hidden="true">+</b><span><span className="pb-sr">{now ? "More: " : "Add: "}{full({ area: id, level: now + 1 })}, </span><span aria-hidden="true">{now ? go.step : "Add"}</span> <small>{at.length > 1 ? <>plan<i> becomes</i><u aria-hidden="true">:</u> {at[1]}</> : says}</small></span></button>
          : <span className="kd-full">{most > 1 ? "The most we do" : "In your plan"}</span>}
      </div>
    </div>
  );
}
