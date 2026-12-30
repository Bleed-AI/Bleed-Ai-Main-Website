"use client";

import { useId, useRef, type CSSProperties, type ReactNode } from "react";
import { NOTE_ID, type Note, type Pointed } from "./Explain";
import Ic from "./icons";
import { lastIn, levelAt, money, nextIn, onceOf, orderOf, points, put, sizeOf, total, type Bar, type Plan, type Spot } from "./math";

export const keyOf = (s: Spot) => `${s.area}${s.level}`;
/** A goal with its amount, in one breath: "Unlimited posts, up to 5 a week", "15,000 emails a month". */
export const full = (s: Spot) => { const l = levelAt(s); return `${l.name}${l.pace.startsWith("a ") ? " " : ", "}${l.pace}`; };
/** What a press does to the monthly price, said before the press. Short enough for a phone button. */
export function monthly(plan: Plan, next: Plan): string {
  const a = total(plan), b = total(next);
  return b > a ? `plan becomes ${money(b)}` : b < a ? `plan drops to ${money(b)}` : points(next) > points(plan) ? "included" : `plan stays ${money(b)}`;
}
/** The same with the one-time domains, for the note, the sheet and a screen reader. On the page the receipt carries them. */
export function effect(plan: Plan, next: Plan): string {
  const month = monthly(plan, next), x = onceOf(plan), y = onceOf(next);
  return x === y ? month : `${month}. ${y && x ? `The one-time sending domains go from ${money(x)} to ${money(y)}` : y ? `Sending domains are ${money(y)}, once` : next.email ? "Sending domains are included" : "No sending domains to pay"}`;
}
/** Pressing a block: an empty one goes in with the ones before it, the last one comes off, one further back takes you back to it. */
export function press(plan: Plan, s: Spot): { next: Plan; does: "add" | "off" | "back" } {
  const now = plan[s.area] || 0;
  return s.level > now ? { next: put(plan, s.area, s.level), does: "add" } : s.level === now ? { next: put(plan, s.area, s.level - 1), does: "off" } : { next: put(plan, s.area, s.level), does: "back" };
}
/** "Press to add it: plan becomes $2,800" */
export function pressWords(plan: Plan, s: Spot): string {
  const { next, does } = press(plan, s), e = effect(plan, next), jump = s.level - (plan[s.area] || 0) > 1;
  return `Press to ${does === "add" ? (jump ? "add everything up to here" : "add it") : does === "off" ? "take it off" : `go back to ${full(s)}`}: ${e.replace(/^included/, "included at this price")}.`;
}
export function noteOf(plan: Plan, s: Spot, touch = false): Note {
  const h = levelAt(s).hover;
  return { key: keyOf(s), title: full(s), lines: [["What it is", h.what], ["You get", h.get], ["We need", h.need], ["You see it", h.when]], foot: touch ? undefined : pressWords(plan, s) };
}
/** The words on plus: short, and the pace beside "unlimited". A goal that adds to the one before it says how much more. */
const plusName = (s: Spot) => { const l = levelAt(s); return l.more ?? (/^Unlimited/.test(l.name) ? `${l.name}, ${l.sub}` : l.name); };

/** One bar: its goals are blocks in a tray. Plus drops the next one in, minus lifts the last one out, and any block can be pressed. */
export default function BarRow({ bar, main, plan, skip, fresh, ghost, setGhost, leaving, setLeaving, onSet, onPress, onPoint, onAway, onTap, noteKey, children, top }: {
  bar: Bar; main: boolean; plan: Plan; skip: string[]; fresh: Record<string, number>; ghost: Spot | null; setGhost: (s: Spot | null) => void; leaving: Spot | null; setLeaving: (s: Spot | null) => void;
  onSet: (next: Plan) => void; onPress: (s: Spot, stay: boolean) => void; onPoint: (p: Pointed, quick?: boolean) => void; onAway: () => void; onTap: (s: Spot) => void; noteKey: string; children?: ReactNode; top?: ReactNode;
}) {
  const uid = useId(), finger = useRef(false), order = orderOf(bar), up = nextIn(bar, plan, skip), down = lastIn(bar, plan);
  const units = order.reduce((n, s) => n + sizeOf(s), 0), plus = up && put(plan, up.area, up.level), minus = down && put(plan, down.area, down.level - 1);
  return (
    <div className={`br is-${bar.id}${main ? " is-main" : ""}`} role="group" aria-label={bar.name}>
      <div className="br-h">
        <h3><span className="br-long">{bar.name}</span><span className="br-short" aria-hidden="true">{bar.short}</span></h3>
        <button type="button" className={`br-b is-minus${down ? "" : " is-gone"}`} aria-label={down && minus ? `Take off ${full(down)}: ${effect(plan, minus)}` : `Nothing to take off in ${bar.name}`} aria-disabled={!down}
          onPointerEnter={(e) => { if (e.pointerType === "mouse") setLeaving(down); }} onPointerLeave={() => setLeaving(null)} onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setLeaving(down); }} onBlur={() => setLeaving(null)}
          onClick={(e) => { if (!minus) return; onSet(minus); if (leaving) setLeaving(lastIn(bar, minus));
            // nothing left to take off: the button goes away, so the keyboard moves to plus
            if (!lastIn(bar, minus) && e.currentTarget.matches(":focus-visible")) (e.currentTarget.nextElementSibling as HTMLButtonElement | null)?.focus({ preventScroll: true }); }}><b aria-hidden="true">&minus;</b>{minus && <small aria-hidden="true">{money(total(minus))}</small>}</button>
        <button type="button" className="br-b is-plus" aria-disabled={!up}
          onPointerEnter={(e) => { if (e.pointerType === "mouse") setGhost(up); }} onPointerLeave={() => setGhost(null)} onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setGhost(up); }} onBlur={() => setGhost(null)}
          onClick={() => { if (plus) { onSet(plus); if (ghost) setGhost(nextIn(bar, plus, skip)); } }}>
          <b aria-hidden="true">+</b><span>{up && plus ? <><span className="pb-sr">Add </span>{plusName(up)} <small>{monthly(plan, plus)}</small></> : <>This bar is full</>}</span>
        </button>
      </div>
      {top}
      <div className="tr" style={{ "--units": units } as CSSProperties}>
        {order.map((s, i) => {
          const l = levelAt(s), k = keyOf(s), now = plan[s.area] || 0, on = now >= s.level, said = [l.tag, l.sub].filter(Boolean).join(" ");
          return (
            <button key={k} type="button" className={`bk${on ? " is-on" : ""}${k in fresh ? " is-new" : ""}${!on && ghost?.area === s.area && s.level <= ghost.level ? " is-peek" : ""}${leaving && keyOf(leaving) === k ? " is-leaving" : ""}${i && order[i - 1].area !== s.area ? " is-other" : ""}`} style={{ "--w": sizeOf(s), "--i": fresh[k] ?? 0 } as CSSProperties}
              aria-pressed={on} aria-describedby={noteKey === k ? NOTE_ID : `${uid}-${k}`}
              onPointerDown={(e) => { finger.current = e.pointerType !== "mouse"; }} onKeyDown={() => { finger.current = false; }}
              onPointerEnter={(e) => { if (e.pointerType === "mouse") { setGhost(s); onPoint({ spot: s, el: e.currentTarget }); } }} onPointerLeave={(e) => { if (e.pointerType === "mouse") { setGhost(null); onAway(); } }}
              onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) { setGhost(s); onPoint({ spot: s, el: e.currentTarget }, true); } }} onBlur={() => { setGhost(null); onAway(); }}
              onClick={() => { if (finger.current) onTap(s); else onPress(s, true); }}>
              <span className="bk-f">
                <Ic id={s.area} />
                <span className="bk-l"><b>{l.tag}</b> {l.sub && <small>{l.sub}</small>}</span>
                <span className="bk-m"><b>{l.mini[0]}</b> {l.mini[1] && <small>{l.mini[1]}</small>}</span>
                {full(s) !== said && <span className="pb-sr">: {full(s)}</span>}
              </span>
              <span id={`${uid}-${k}`} hidden>{pressWords(plan, s)}</span>
            </button>
          );
        })}
      </div>
      {children}
    </div>
  );
}
