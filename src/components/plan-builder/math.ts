import model from "./model.json";

/** Prices and amounts come from model.json only (a copy of campaign-master knowledge-base/company/pricing-model.json).
 *  THE BLOCK MODEL (30 Dec 2026): a goal is one or two blocks, five blocks are the base price, every block above adds the same amount.
 *  Blocks are internal: draw them, never print the word, their number, or a price beside one goal. */
export type Hover = { what: string; get: string; need: string; when: string };
export type Level = { pts: number; n: number; name: string; pace: string; /** the amount and the words under it in the box */ big: string; unit: string; /** what the counter says when it is not the step: emails count in 5,000s */ x?: number; /** what plus says */ step: string; row: string; text: string; once?: boolean; hover: Hover };
export type Kind = { id: string; name: string; short: string; line: string };
export type Area = { id: string; name: string; levels: Level[]; kinds?: Kind[]; /** an addition, one and several: "10,000 more emails" */ more: [string, string]; parts: { id: string; name: string; line: string }[] };
export type Bar = { id: string; name: string; short: string; areas: string[] };
export type Goal = { id: string; bar?: string; tag: string; name: string; short: string; line: string; /** what the wish brings, with no promise in it */ gain: string; plan: Plan; strong: Plan };
export type Tier = { id: "steady" | "strong" | "full"; name: string; blocks: number; calls: number; badge?: string; line: string };
/** What every plan holds and no goal pays for: unlimited posts and articles first (S34). bar = the bar it is shown in. */
export type Always = { id: string; bar?: string; name: string; pace: string; row: string; note: string; link?: { href: string; label: string } };
/** { area: level }. A level is one goal and holds the ones under it. */
export type Plan = Record<string, number>;
/** One goal: the level of one kind of work. */
export type Spot = { area: string; level: number };

export const AREAS = model.areas as unknown as Area[];
export const BARS = model.bars as Bar[];
export const GOALS = model.goals as unknown as Goal[];
export const TIERS = model.levels as Tier[];
export const ALWAYS = model.always as Always[];
export const BASE = model.base;
export const KINDS = AREAS.find((a) => a.kinds)!.kinds!;
export const DOMAINS_IN_FROM = model.onTop.domains.includedFrom;
export const money = (n: number) => `$${n.toLocaleString("en-US")}`;
export const areaOf = (id: string) => AREAS.find((a) => a.id === id) as Area;
export const goalOf = (id: string) => GOALS.find((g) => g.id === id) || GOALS[0];
export const levelAt = (s: Spot) => areaOf(s.area).levels[s.level];

export function clean(plan: Plan): Plan {
  const out: Plan = {};
  for (const a of AREAS) {
    const v = Math.max(0, Math.min(a.levels.length - 1, Math.floor(Number(plan[a.id]) || 0)));
    if (v) out[a.id] = v;
  }
  return out;
}
export const points = (plan: Plan) => Object.entries(clean(plan)).reduce((s, [id, l]) => s + areaOf(id).levels[l].pts, 0);
export const priceOf = (blocks: number) => model.base + Math.max(0, blocks - model.basePoints) * model.pointPrice;
export const total = (plan: Plan) => priceOf(points(plan));
export const room = (plan: Plan) => Math.max(0, model.basePoints - points(plan));
export const FULL: Plan = Object.fromEntries(AREAS.map((a) => [a.id, a.levels.length - 1]));
export const ALL_BLOCKS = points(FULL);
export const tierOf = (plan: Plan): Tier => [...TIERS].reverse().find((t) => points(plan) >= t.blocks) ?? TIERS[0];

/** The name on the plan: the level it stands on, or "Launch plus" on the way to the next one. */
export const nameOf = (plan: Plan) => { const t = tierOf(plan); return points(plan) > t.blocks ? `${t.name} plus` : t.name; };

/** The goals of a bar in the order plus adds them. */
export const orderOf = (bar: Bar): Spot[] => bar.areas.flatMap((id) => areaOf(id).levels.slice(1).map((_, i) => ({ area: id, level: i + 1 })));
export const sizeOf = (s: Spot) => levelAt(s).pts - areaOf(s.area).levels[s.level - 1].pts;
export const put = (plan: Plan, area: string, level: number): Plan => clean({ ...plan, [area]: level });
export const readyFor = (goal: string, tier: Tier["id"]): Plan => (tier === "full" ? FULL : tier === "strong" ? goalOf(goal).strong : goalOf(goal).plan);
/** A level shortcut: from above it is the ready plan; from below everything stays and the bars fill up to it. */
export function fillTo(goal: string, tier: Tier["id"], plan: Plan): Plan {
  const ready = readyFor(goal, tier), want = TIERS.find((t) => t.id === tier)!.blocks, p = clean(plan);
  if (points(p) >= want) return clean(ready);
  const at = (id: string) => p[id] || 0, cost = (id: string) => areaOf(id).levels[at(id) + 1].pts - areaOf(id).levels[at(id)].pts;
  for (const [upTo, cap] of [[ready, want], [FULL, want], [FULL, want + 1]] as [Plan, number][])
    while (points(p) < want) {
      const id = AREAS.map((a) => a.id).find((x) => at(x) < (upTo[x] || 0) && points(p) + cost(x) <= cap);
      if (!id) break;
      p[id] = at(id) + 1;
    }
  return clean(p);
}

export function inboxes(plan: Plan): number {
  const l = clean(plan).email;
  if (!l) return 0;
  const c = model.onTop.inboxes, n = areaOf("email").levels[l].n, even = (k: number) => k + (k % 2), sending = Math.max(2, even(Math.ceil(n / c.sendDays / c.perDay)));
  return sending + Math.max(2, even(Math.ceil(sending * 0.15)));
}
export const domainsOf = (plan: Plan) => Math.min(model.onTop.domains.most, Math.ceil(inboxes(plan) / model.onTop.inboxes.perDomain));
/** The one thing on top: the sending domains, paid once, only under Growth. */
export const onceOf = (plan: Plan) => (total(plan) >= DOMAINS_IN_FROM ? 0 : domainsOf(plan) * model.onTop.domains.each);
/** Kept for the ROI calculator: nothing is paid monthly on top any more. */
export const tools = (plan: Plan) => ({ monthly: 0, once: onceOf(plan) });

/** How many of the people we write to would be interested, at our own average with and without our best campaign. */
export const interested = (plan: Plan): [number, number] | null => { const l = clean(plan).email; if (!l) return null; const p = areaOf("email").levels[l].n / 2, [a, b] = model.average.interested; return [Math.floor(p * a), Math.floor(p * b)]; };

/** What a bigger plan really adds to this one: "10,000 more emails", never the new total. */
export const adds = (from: Plan, to: Plan) => AREAS.filter((a) => (to[a.id] || 0) > (from[a.id] || 0)).map((a) => {
  const l = a.levels[to[a.id]], d = l.n - a.levels[from[a.id] || 0].n;
  return { id: a.id, label: from[a.id] ? `${d.toLocaleString("en-US")} more ${a.more[d === 1 ? 0 : 1]}` : l.row };
});

/** The plan in a link: ?goal=meetings&plan=b.linkedin1.email3.pages1&who=picked. b = today's blocks. Without it, a link from before 30 Dec 2026.
 *  posts and articles in an older link are dropped: every plan holds more of them now. */
export const encode = (plan: Plan) => ["b", ...Object.entries(clean(plan)).map(([k, v]) => `${k}${v}`)].join(".");
export function decode(s: string | null): { plan: Plan; old: boolean; was: number } | null {
  if (!s) return null;
  const raw: Plan = {};
  for (const part of s.slice(0, 300).split(".")) { const m = /^([a-z]+)(\d{1,2})$/.exec(part); if (m) raw[m[1]] = Number(m[2]); }
  if (s.split(".")[0] === "b") { const plan = clean(raw); return Object.keys(plan).length || s === "b" ? { plan, old: false, was: 0 } : null; }
  const plan: Plan = {}; let pts = 0;
  for (const [id, a] of Object.entries(model.old.areas as unknown as Record<string, { to: [string, number[]][]; pts: number[] }>)) {
    const l = Math.min(raw[id] || 0, a.pts.length - 1);
    if (!l) continue;
    pts += a.pts[l];
    for (const [to, map] of a.to) plan[to] = Math.max(plan[to] || 0, map[l]);
  }
  return pts ? { plan: clean(plan), old: true, was: Math.max(BASE, pts * model.old.pointPrice) } : null;   // of only posts or articles: an empty plan, the page puts the goal's Launch plan there
}
/** Who we write to, from a link of today or from the old ticks (?do=broad.picked, ?email=own). */
export function readWho(q: URLSearchParams): string {
  const has = (x: string | null | undefined) => KINDS.some((k) => k.id === x), old = (q.get("do") || "").split(".");
  return [q.get("who"), q.get("email"), ...old.filter((x) => x !== "broad")].find(has) ?? KINDS[0].id;
}
