import type { Note } from "./Explain";
import { levelAt, money, onceOf, points, put, total, type Plan, type Spot } from "./math";

/** The sentences around a price, in one place, so the box, the note, the sheet and a screen reader never differ. */
export const keyOf = (s: Spot) => `${s.area}${s.level}`;
/** A goal with its amount, in one breath: "15,000 emails a month", "Giveaway posts, up to 2 a month". */
export const full = (s: Spot) => { const l = levelAt(s); return `${l.name}${l.pace.startsWith("a ") ? " " : ", "}${l.pace}`; };
/** What a press does to the monthly price, said before the press. */
export function monthly(plan: Plan, next: Plan): string {
  const a = total(plan), b = total(next);
  return b > a ? `plan becomes ${money(b)}` : b < a ? `plan drops to ${money(b)}` : points(next) > points(plan) ? "included" : `plan stays ${money(b)}`;
}
/** The same with the one-time domains, for the note, the sheet and a screen reader. On the page the card carries them. */
export function effect(plan: Plan, next: Plan): string {
  const month = monthly(plan, next), x = onceOf(plan), y = onceOf(next);
  return x === y ? month : `${month}. ${y && x ? `The one-time sending domains go from ${money(x)} to ${money(y)}` : y ? `Sending domains are ${money(y)}, once` : next.email ? "Sending domains are included" : "No sending domains to pay"}`;
}
/** The goal a box talks about: what is in the plan, or what the first press would put there. */
export const spotOf = (plan: Plan, area: string): Spot => ({ area, level: Math.max(1, plan[area] || 0) });
export function noteOf(plan: Plan, s: Spot): Note {
  const h = levelAt(s).hover;
  return { key: s.area, title: full(s), lines: [["What it is", h.what], ["You get", h.get], ["We need", h.need], ["You see it", h.when]], foot: plan[s.area] ? undefined : `Press plus to add it: ${effect(plan, put(plan, s.area, 1)).replace(/^included/, "included at this price")}.` };
}
