"use client";

import { useRef, useState, type CSSProperties } from "react";
import { NOTE_ID, type Pointed } from "./Explain";
import Ic from "./icons";
import Roll from "./Roll";
import { areaOf, levelAt, money, put, total, type Plan, type Spot } from "./math";
import { domains, effect, full, monthly, spotOf } from "./words";

/** Three of our own films, one more for every press. */
const REELS = ["email-credit-score", "circle-back", "tap-the-song"];
/** "plan becomes $2,800": a narrow box says "plan: $2,800". */
function Says({ t }: { t: string }) { const m = /^plan (.+) (\$[\d,]+)$/.exec(t); return <small>{m ? <>plan<i> {m[1]}</i><u aria-hidden="true">:</u> {m[2]}</> : t}</small>; }

/** One kind of work is one box with a counter. Red = in the plan. The amount is the big thing, plus goes to the next step and says
 *  what the plan becomes before you press, minus goes one back and says it too, and the box fills up as the amount grows. */
export default function Kind({ id, wide, plan, about, onSet, onPoint, onAway, onTap, noteKey }: {
  id: string; wide?: boolean; plan: Plan; /** more words under the amount */ about?: string;
  onSet: (next: Plan) => void; onPoint: (p: Pointed, quick?: boolean) => void; onAway: () => void; onTap: (s: Spot) => void; noteKey: string;
}) {
  const finger = useRef(false), [peek, setPeek] = useState(0), plusB = useRef<HTMLButtonElement>(null), minusB = useRef<HTMLButtonElement>(null);
  const a = areaOf(id), now = plan[id] || 0, most = a.levels.length - 1, s = spotOf(plan, id), l = levelAt(s), up = now < most ? put(plan, id, now + 1) : null, down = now ? put(plan, id, now - 1) : null;
  const go = up && a.levels[now + 1], n = Number(l.big.replace(/,/g, "")), at = (level: number) => a.levels[level]?.x ?? Math.max(0, Math.min(most, level)), fill = now ? at(now) : 0, next = up ? at(now + 1) : fill, prev = now > 1 ? at(now - 1) : 0, cells = at(most);
  const less = peek < 0 && down ? <><span>{now > 1 ? a.levels[now - 1].step : "Take it out"}</span> <Says t={monthly(plan, down)} /></> : null;   // under the pointer, minus speaks where plus does
  return (
    <div className={`kd is-${id}${now ? " is-on" : ""}${wide ? " is-wide" : ""}`} role="group" aria-label={a.name} style={{ "--cells": cells } as CSSProperties}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") onPoint({ spot: s, el: e.currentTarget }); }} onPointerLeave={(e) => { if (e.pointerType === "mouse") onAway(); }}>
      <button type="button" className="kd-b" aria-describedby={noteKey === id ? NOTE_ID : undefined}
        onPointerDown={(e) => { finger.current = e.pointerType !== "mouse"; }} onKeyDown={() => { finger.current = false; }}
        onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) onPoint({ spot: s, el: e.currentTarget.parentElement! }, true); }} onBlur={onAway}
        onClick={(e) => { if (finger.current) onTap(s); else onPoint({ spot: s, el: e.currentTarget.parentElement! }, true); }}>
        <Ic id={id} />
        <span className="pb-sr">{now ? "In your plan: " : "Not in your plan: "}</span>
        <span className="kd-n">{l.row.startsWith("Up to") && <small>up to </small>}{!now && <span aria-hidden="true">+</span>}<Roll value={n} /><span className="pb-sr">{l.big}</span></span>{" "}
        <span className="kd-u">{l.unit}{now && about ? <small>{about}</small> : null}<i className="kd-i" aria-hidden="true">i</i></span><span className="pb-sr">. What it is</span>
      </button>
      {id === "video" && <span className="kd-r" aria-hidden="true">{REELS.map((f, i) => <img key={f} src={`/images/sprint-home/${f}.webp`} alt="" width={70} height={125} loading="lazy" className={i < now ? "is-on" : ""} />)}</span>}{/* eslint-disable-line @next/next/no-img-element */}
      {now > 0 && <span className="kd-x" key={now} aria-hidden="true">&times;{fill}</span>}
      <span className="kd-f" aria-hidden="true">{Array.from({ length: cells }, (_, i) => <i key={i} className={i < (peek < 0 ? prev : fill) ? "is-on" : i < fill ? "is-leaving" : peek > 0 && i < next ? "is-peek" : ""} />)}</span>
      <div className="kd-c">
        {down && <button ref={minusB} type="button" className="kd-m" aria-label={`Less: ${now > 1 ? full({ area: id, level: now - 1 }) : `take ${a.name} out`}. ${effect(plan, down)}`}
          onPointerEnter={(e) => { if (e.pointerType === "mouse") setPeek(-1); }} onPointerLeave={() => setPeek(0)}
          onClick={(e) => { onSet(down); if (now === 1) { setPeek(0); if (e.currentTarget.matches(":focus-visible")) requestAnimationFrame(() => plusB.current?.focus({ preventScroll: true })); } }}><b aria-hidden="true">&minus;</b><small aria-hidden="true">plan {total(down) === total(plan) ? "stays" : "becomes"} <span>{money(total(down))}</span></small></button>}
        {up && go ? <button ref={plusB} type="button" className={`kd-p${less ? " is-less" : ""}`} onPointerEnter={(e) => { if (e.pointerType === "mouse") setPeek(1); }} onPointerLeave={() => setPeek(0)}
          onClick={(e) => { onSet(up); if (now + 1 === most) { setPeek(0); if (e.currentTarget.matches(":focus-visible")) requestAnimationFrame(() => minusB.current?.focus({ preventScroll: true })); } }}>
          <b aria-hidden="true">{less ? <>&minus;</> : "+"}</b><span className="kd-w">{less ?? <>{now > 0 ? <span>{go.step} </span> : <><span className="pb-sr">Add {full({ area: id, level: 1 })}, </span>{total(up) === total(plan) && <small className="kd-a">add it, </small>}</>}<Says t={monthly(plan, up)} /><span className="pb-sr">. {domains(plan, up)}</span></>}</span></button>
          : <span className="kd-full kd-w">{less ?? (most > 1 ? "The most we do" : "In your plan")}</span>}
      </div>
    </div>
  );
}
