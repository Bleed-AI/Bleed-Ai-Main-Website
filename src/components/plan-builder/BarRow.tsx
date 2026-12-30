"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { NOTE_ID, type Note, type Pointed } from "./Explain";
import Ic from "./icons";
import { areaOf, lastIn, levelAt, money, nextIn, orderOf, put, sizeOf, total, type Bar, type Plan, type Spot } from "./math";

export const keyOf = (s: Spot) => `${s.area}${s.level}`;
/** A goal with its amount, in one breath: "Unlimited posts, up to 5 a week", "15,000 emails a month". */
export const full = (s: Spot) => { const l = levelAt(s); return `${l.name}${l.pace.startsWith("a ") ? " " : ", "}${l.pace}`; };
/** What a press does to the price, said before the press. */
export function effect(plan: Plan, next: Plan): string {
  const a = total(plan), b = total(next);
  return b > a ? `plan becomes ${money(b)}` : b < a ? `plan drops to ${money(b)}` : Object.values(next).reduce((x, y) => x + y, 0) > Object.values(plan).reduce((x, y) => x + y, 0) ? "included" : `plan stays ${money(b)}`;
}
/** Pressing a block: an empty one goes in with the ones before it, the last one comes off, one further back takes you back to it. */
export function press(plan: Plan, s: Spot): { next: Plan; does: "add" | "off" | "back" } {
  const now = plan[s.area] || 0;
  return s.level > now ? { next: put(plan, s.area, s.level), does: "add" } : s.level === now ? { next: put(plan, s.area, s.level - 1), does: "off" } : { next: put(plan, s.area, s.level), does: "back" };
}
export function noteOf(plan: Plan, s: Spot, touch = false): Note {
  const l = levelAt(s), { next, does } = press(plan, s), e = effect(plan, next), h = l.hover, say = does === "add" ? "add it" : does === "off" ? "take it off" : `go back to ${full(s)}`;
  return { key: keyOf(s), title: full(s), lines: [["What it is", h.what], ["You get", h.get], ["We need", h.need], ["You see it", h.when]], foot: touch ? undefined : `Press to ${say}: ${e === "included" ? "included at this price" : e}.` };
}

/** One bar: its goals are blocks in a tray. Plus drops the next one in, minus lifts the last one out, and any block can be pressed. */
export default function BarRow({ bar, plan, skip, fresh, peek, setPeek, onSet, onPress, onPoint, onAway, onTap, noteKey, children, top }: {
  bar: Bar; plan: Plan; skip: string[]; fresh: Record<string, number>; peek: string; setPeek: (k: string) => void;
  onSet: (next: Plan, bar: Bar) => void; onPress: (s: Spot) => void; onPoint: (p: Pointed, quick?: boolean) => void; onAway: () => void; onTap: (s: Spot) => void; noteKey: string; children?: ReactNode; top?: ReactNode;
}) {
  const finger = useRef(false), order = orderOf(bar), up = nextIn(bar, plan, skip), down = lastIn(bar, plan), any = order.some((s) => (plan[s.area] || 0) >= s.level);
  const units = order.reduce((n, s) => n + sizeOf(s), 0), plus = up && put(plan, up.area, up.level), minus = down && put(plan, down.area, down.level - 1);
  return (
    <div className={`br is-${bar.id}${any ? "" : " is-empty"}`} role="group" aria-label={bar.name}>
      <div className="br-h">
        <h3><span className="br-long">{bar.name}</span><span className="br-short" aria-hidden="true">{bar.short}</span></h3>
        <button type="button" className="br-b is-minus" aria-label={down && minus ? `Take off ${full(down)}: ${effect(plan, minus)}` : `${bar.name} is empty`} aria-disabled={!down} onClick={() => { if (minus) onSet(minus, bar); }}>&minus;</button>
        <button type="button" className="br-b is-plus" aria-label={up && plus ? `Add ${full(up)}: ${effect(plan, plus)}` : `${bar.name} is full`} aria-disabled={!up}
          onPointerEnter={(e) => { if (up && e.pointerType === "mouse") setPeek(keyOf(up)); }} onPointerLeave={() => setPeek("")} onFocus={() => { if (up) setPeek(keyOf(up)); }} onBlur={() => setPeek("")}
          onClick={() => { if (plus && up) { onSet(plus, bar); const n = nextIn(bar, plus, skip); setPeek(n && peek ? keyOf(n) : ""); } }}>
          <b aria-hidden="true">+</b><span aria-hidden="true">{up && plus ? <>{full(up)}<small>{effect(plan, plus)}</small></> : <>This bar is full</>}</span>
        </button>
      </div>
      {top}
      <div className="tr" style={{ "--units": units } as CSSProperties}>
        {order.map((s) => {
          const l = levelAt(s), k = keyOf(s), on = (plan[s.area] || 0) >= s.level;
          return (
            <button key={k} type="button" className={`bk${on ? " is-on" : ""}${k in fresh ? " is-new" : ""}${peek === k ? " is-peek" : ""}`} style={{ "--w": sizeOf(s), "--i": fresh[k] ?? 0 } as CSSProperties}
              aria-pressed={on} aria-label={full(s)} aria-describedby={noteKey === k ? NOTE_ID : undefined}
              onPointerDown={(e) => { finger.current = e.pointerType !== "mouse"; }} onKeyDown={() => { finger.current = false; }}
              onPointerEnter={(e) => { if (e.pointerType === "mouse") onPoint({ note: noteOf(plan, s), el: e.currentTarget }); }} onPointerLeave={(e) => { if (e.pointerType === "mouse") onAway(); }}
              onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) onPoint({ note: noteOf(plan, s), el: e.currentTarget }, true); }} onBlur={onAway}
              onClick={() => { if (finger.current) onTap(s); else onPress(s); }}>
              <span className="bk-f">
                <Ic id={s.area} />
                <span className="bk-l"><b>{l.tag}</b>{l.sub && <small>{l.sub}</small>}</span>
                <span className="bk-m" aria-hidden="true"><b>{l.mini[0]}</b><small>{l.mini[1]}</small></span>
              </span>
            </button>
          );
        })}
      </div>
      {children}
    </div>
  );
}
export const areaName = (id: string) => areaOf(id).name;
