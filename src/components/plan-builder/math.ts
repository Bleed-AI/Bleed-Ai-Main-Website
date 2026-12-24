import model from "./model.json";

/** Prices and amounts come from model.json only (a copy of campaign-master knowledge-base/company/pricing-model.json).
 *  Effort points are internal: never print them, never print a price beside one part. */
export type Level = { pts: number; n: number };
/** Something we do inside a bar. on = ticked from the start. Ticking never changes the price. */
export type Part = { id: string; name: string; short: string; line: string; svc?: string; on?: boolean; note?: string };
export type Area = { id: string; name: string; unit: string; one_unit?: string; say: string; one?: string; kinds?: Part[]; parts: Part[]; levels: Level[]; depth: string[]; href: string };
export type Goal = { id: string; name: string; tag: string; short: string; line: string; show: string[]; plan: Plan };
export type Plan = Record<string, number>;

export const AREAS = model.areas as unknown as Area[];
export const GOALS = model.goals as unknown as Goal[];
export const ALWAYS = model.always;
export const BASE = model.base;
/** From this total on, all outside tools are included. */
export const ALL_IN = (model.onTop.covered as { from: number; all?: boolean }[]).find((x) => x.all)?.from ?? Infinity;
export const money = (n: number) => `$${n.toLocaleString("en-US")}`;
export const areaOf = (id: string) => AREAS.find((a) => a.id === id) as Area;
export const goalOf = (id: string) => GOALS.find((g) => g.id === id) || GOALS[0];

export function clean(plan: Plan): Plan {
  const out: Plan = {};
  for (const a of AREAS) {
    const v = Math.max(0, Math.min(a.levels.length - 1, Math.floor(Number(plan[a.id]) || 0)));
    if (v) out[a.id] = v;
  }
  return out;
}
export const points = (plan: Plan) => Object.entries(clean(plan)).reduce((s, [id, l]) => s + areaOf(id).levels[l].pts, 0);
export const total = (plan: Plan) => Math.max(model.base, points(plan) * model.pointPrice);
export const room = (plan: Plan) => Math.max(0, model.basePoints - points(plan));

export function inboxes(plan: Plan): number {
  const l = clean(plan).email;
  if (!l) return 0;
  const c = model.onTop.inboxes, n = areaOf("email").levels[l].n;
  if (n <= c.freeUpTo) return 0;
  const even = (k: number) => k + (k % 2);
  const sending = Math.max(2, even(Math.ceil(n / c.sendDays / c.perDay)));
  return sending + Math.max(2, even(Math.ceil(sending * 0.15)));
}
/** Two inboxes on a domain (sending-infra-package.md), 20 domains at most, so the setup never falls as the emails rise. */
const domains = (k: number) => Math.min(20, Math.ceil(k / 2));
export type Tools = { items: { name: string; monthly?: number; once?: number }[]; monthly: number; once: number; coverMonthly: number; coverOnce: number; all: boolean };
/** Outside tools a plan needs, the part our price covers at this total, and what is left to pay. */
export function tools(plan: Plan): Tools {
  const items: Tools["items"] = [], c = model.onTop.inboxes, k = inboxes(plan), t = total(plan);
  if (k) {
    const hit = c.tiers.find((x) => k <= x.upTo), top = c.tiers[c.tiers.length - 1], d = domains(k);
    items.push({ name: `${k} sending inboxes of your own`, monthly: hit ? hit.monthly : top.monthly + (k - top.upTo) * c.extraEach }, { name: `${d} sending domains, set up`, once: d * model.onTop.domainOnce });
  }
  if (clean(plan).linkedin) items.push({ name: "The LinkedIn tool, at cost", monthly: model.onTop.linkedinSeat.monthly });
  const tier = [...(model.onTop.covered as { from: number; monthly?: number; once?: number; all?: boolean }[])].reverse().find((x) => t >= x.from);
  const cover = { monthly: tier?.all ? Infinity : tier?.monthly ?? 0, once: tier?.all ? Infinity : tier?.once ?? 0 };
  const m = items.reduce((s, x) => s + (x.monthly ?? 0), 0), o = items.reduce((s, x) => s + (x.once ?? 0), 0), cm = Math.min(m, cover.monthly), co = Math.min(o, cover.once);
  return { items, monthly: m - cm, once: o - co, coverMonthly: cm, coverOnce: co, all: !!tier?.all };
}
/** The tools line, in the same words everywhere it stands. */
export function toolLine(t: Tools): string {
  if (!t.items.length) return "No outside tools to pay for.";
  const own = [t.monthly ? `${money(t.monthly)} a month` : "", t.once ? `${money(t.once)} once` : ""].filter(Boolean).join(" and ");
  return own ? `plus ${own} for outside tools. We pay the rest.` : "All outside tools included.";
}
export const partsOf = (a: Area): Part[] => [...(a.kinds ?? []), ...a.parts];
const ALL: Record<string, Part> = Object.fromEntries(AREAS.flatMap(partsOf).map((p) => [p.id, p]));
const FIRST = new Set(AREAS.flatMap((a) => [...(a.kinds ?? []).slice(0, 1), ...a.parts.filter((p) => p.on)]).map((p) => p.id));
/** What is ticked = the usual parts, minus or plus what somebody changed (`flips`). */
export const ticked = (id: string, flips: string[]) => FIRST.has(id) !== flips.includes(id);
export const readFlips = (s: string | null) => (s || "").split(".").filter((x, i, l) => ALL[x] && l.indexOf(x) === i);

const small = (s: string) => (/^(LinkedIn|AI|Google)/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));
/** The same in words, one phrase each: "to accounts you pick", "hiring companies", "without charts". */
export function wishes(plan: Plan, flips: string[], only?: string): string[] {
  return AREAS.filter((a) => plan[a.id] && (!only || a.id === only)).flatMap((a) => {
    const to = (a.kinds ?? []).filter((k) => ticked(k.id, flips)), moved = (a.kinds ?? []).some((k) => flips.includes(k.id));
    return [...(moved && to.length ? [`to ${to.map((k) => small(k.name)).join(" and ")}`] : []), ...a.parts.filter((p) => flips.includes(p.id)).map((p) => (FIRST.has(p.id) ? `without ${small(p.short)}` : small(p.short)))];
  });
}
export const amount = (a: Area, level: number) => { const n = a.levels[level].n, few = n.toLocaleString("en-US"); return { n: few, upTo: a.say.startsWith("Up to"), unit: n === 1 && a.one_unit ? a.one_unit : a.unit, text: n === 1 && a.one ? a.one : a.say.replace("{n}", few) }; };
/** Up to two ways to use effort that is still free in the plan. */
export function fits(plan: Plan, show: string[]): { id: string; level: number; label: string }[] {
  const free = room(plan);
  if (!free) return [];
  return show
    .map((id) => { const a = areaOf(id), now = plan[id] || 0, next = a.levels[now + 1]; return next && next.pts - a.levels[now].pts <= free ? { id, level: now + 1, cost: next.pts - a.levels[now].pts, label: `${amount(a, now + 1).n} ${amount(a, now + 1).unit}` } : null; })
    .filter((x): x is NonNullable<typeof x> => !!x)
    .sort((a, b) => b.cost - a.cost)
    .slice(0, 2);
}

/** The plan in a link: ?goal=meetings&plan=email3.linkedin2.posts2&do=hiring.rivals (do = ticks that differ from the usual) */
export const encode = (plan: Plan) => Object.entries(clean(plan)).map(([k, v]) => `${k}${v}`).join(".");
export function decode(s: string | null): Plan | null {
  if (!s) return null;
  const out: Plan = {};
  for (const part of s.split(".")) { const m = /^([a-z]+)(\d+)$/.exec(part); if (m) out[m[1]] = Number(m[2]); }
  const c = clean(out);
  return Object.keys(c).length ? c : null;
}
/** Where the base price ends on each bar. With room left: as far as that bar could go for free. Over the base: what the goal's own
 *  ready plan holds counts as included first, then whatever is left, the bar moved last coming last. So the marks stay still. */
export function marks(plan: Plan, ready: Plan, moved: string): Plan {
  const out: Plan = {}, free = room(plan);
  if (points(plan) <= model.basePoints) {
    for (const a of AREAS) { const cap = a.levels[plan[a.id] || 0].pts + free; out[a.id] = a.levels.reduce((at, l, i) => (l.pts <= cap ? i : at), 0); }
    return out;
  }
  let left = model.basePoints;
  for (const a of AREAS) { out[a.id] = Math.min(plan[a.id] || 0, ready[a.id] || 0); left -= a.levels[out[a.id]].pts; }
  for (const a of [...AREAS.filter((x) => x.id !== moved), ...AREAS.filter((x) => x.id === moved)]) {
    const from = a.levels[out[a.id]].pts;
    for (let i = out[a.id] + 1; i <= (plan[a.id] || 0) && a.levels[i].pts - from <= left; i++) out[a.id] = i;
    left -= a.levels[out[a.id]].pts - from;
  }
  return out;
}
/** One receipt row: a short name and a figure. */
export function row(id: string, level: number): { name: string; n: string } {
  const a = areaOf(id), m = amount(a, level), one = m.n === "1";
  const names: Record<string, string> = { email: "Emails to buyers", linkedin: "LinkedIn requests", posts: "LinkedIn posts", articles: one ? "Article" : "Articles", mentions: "Sites asked to mention you", tools: "Calculator, quiz or guide", pages: one ? "Website page" : "Website pages", video: one ? "Explainer video" : "Explainer videos" };
  return { name: names[id] ?? a.name, n: m.upTo ? `up to ${m.n}` : m.n };
}
