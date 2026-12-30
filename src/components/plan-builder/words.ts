import type { Note } from "./Explain";
import { areaOf, levelAt, money, onceOf, points, put, total, type Plan, type Spot } from "./math";

/** The sentences around a price, in one place, so the box, the note, the sheet and a screen reader never differ. */
/** A goal with its amount, in one breath: "15,000 emails a month", "Posts that give away a guide, up to 2 a month". */
export const full = (s: Spot) => { const l = levelAt(s); return `${l.name}${l.pace.startsWith("a ") ? " " : ", "}${l.pace}`; };
/** What a press does to the monthly price, said before the press. */
export function monthly(plan: Plan, next: Plan): string {
  const a = total(plan), b = total(next);
  return b > a ? `plan becomes ${money(b)}` : b < a ? `plan drops to ${money(b)}` : points(next) > points(plan) ? "included" : `plan stays ${money(b)}`;
}
/** What happens to the one-time domains. Empty when nothing does. */
export function domains(plan: Plan, next: Plan): string {
  const x = onceOf(plan), y = onceOf(next);
  return x === y ? "" : y && x ? `Sending domains go from ${money(x)} to ${money(y)}, once.` : y ? `Sending domains are ${money(y)}, once.` : next.email ? "Sending domains are included." : "No sending domains to pay.";
}
/** Both, for the note, the sheet and a screen reader. */
export const effect = (plan: Plan, next: Plan) => [`${monthly(plan, next)}.`, domains(plan, next)].filter(Boolean).join(" ");
/** The goal a box talks about: what is in the plan, or what the first press would put there. */
export const spotOf = (plan: Plan, area: string): Spot => ({ area, level: Math.max(1, plan[area] || 0) });
export function noteOf(plan: Plan, s: Spot): Note {
  const h = levelAt(s).hover, now = plan[s.area] || 0, up = areaOf(s.area).levels[now + 1], say = (sign: string, to: number) => `${sign} ${effect(plan, put(plan, s.area, to)).replace(/^included/, "included at this price")}`;
  return { key: s.area, title: full(s), lines: [["What it is", h.what], ["You get", h.get], ["We need", h.need], ["You see it", h.when]], foot: [up ? say("Plus:", now + 1) : "", now ? say("Minus:", now - 1) : ""].filter(Boolean) };
}
