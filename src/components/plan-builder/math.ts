import model from "./model.json";

/** Prices and amounts come from model.json only (a copy of campaign-master knowledge-base/company/pricing-model.json).
 *  Effort points are internal: never print them, never print a price beside one part. */
export type Level = { pts: number; n: number; picked?: number; own?: number };
export type Kind = { id: string; name: string; unit: string; say: string };
export type Area = { id: string; name: string; unit?: string; say?: string; one?: string; kinds?: Kind[]; levels: Level[]; depth: string[]; href: string };
export type Goal = { id: string; name: string; short: string; line: string; show: string[]; plan: Plan };
export type Plan = Record<string, number>;

export const AREAS = model.areas as unknown as Area[];
export const GOALS = model.goals as unknown as Goal[];
export const ALWAYS = model.always;
export const BASE = model.base;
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

export function inboxes(plan: Plan, kind: string): number {
  const l = clean(plan).email;
  if (!l) return 0;
  const c = model.onTop.inboxes, lv = areaOf("email").levels[l];
  const n = kind === "picked" ? (lv.picked ?? 0) * c.emailsPerPerson : kind === "own" ? (lv.own ?? 0) * c.emailsPerPerson : lv.n;
  if (n <= c.freeUpTo) return 0;
  const even = (k: number) => k + (k % 2);
  const sending = Math.max(2, even(Math.ceil(n / c.sendDays / c.perDay)));
  return sending + Math.max(2, even(Math.ceil(sending * 0.15)));
}
export function onTop(plan: Plan, kind: string): { name: string; monthly: number }[] {
  const out: { name: string; monthly: number }[] = [], c = model.onTop.inboxes, k = inboxes(plan, kind);
  if (k) {
    const hit = c.tiers.find((t) => k <= t.upTo), top = c.tiers[c.tiers.length - 1];
    out.push({ name: `${k} sending inboxes of your own`, monthly: hit ? hit.monthly : top.monthly + (k - top.upTo) * c.extraEach });
  }
  if (clean(plan).linkedin) out.push({ name: model.onTop.linkedinSeat.name, monthly: model.onTop.linkedinSeat.monthly });
  return out;
}
export function amount(a: Area, level: number, kind: string): { n: number; text: string } {
  const l = a.levels[level], k = a.kinds?.find((x) => x.id === kind) ?? a.kinds?.[0];
  const n = (k?.id === "picked" ? l.picked : k?.id === "own" ? l.own : l.n) ?? l.n;
  if (n === 1 && a.id === "articles") return { n, text: "One in-depth article that answers what your buyers ask" };
  return { n, text: n === 1 && a.one ? a.one : (k?.say ?? a.say ?? "").replace("{n}", n.toLocaleString("en-US")) };
}
/** Up to two ways to use effort that is still free in the plan. */
export function fits(plan: Plan, show: string[], kind: string): { id: string; level: number; label: string }[] {
  const free = room(plan);
  if (!free) return [];
  return show
    .map((id) => { const a = areaOf(id), now = plan[id] || 0, next = a.levels[now + 1]; return next && next.pts - a.levels[now].pts <= free ? { id, level: now + 1, cost: next.pts - a.levels[now].pts, label: `${amount(a, now + 1, kind).n.toLocaleString("en-US")} ${a.kinds?.find((k) => k.id === kind)?.unit ?? a.unit}` } : null; })
    .filter((x): x is NonNullable<typeof x> => !!x)
    .sort((a, b) => b.cost - a.cost)
    .slice(0, 2);
}

/** The plan in a link: ?goal=meetings&plan=email3.linkedin2.posts2&email=picked */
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
export function row(id: string, level: number, kind: string): { name: string; n: string } {
  const a = areaOf(id), { n } = amount(a, level, kind);
  const names: Record<string, string> = { email: kind === "picked" ? "People at accounts you pick" : kind === "own" ? "Contacts from your list" : "Emails to new buyers", linkedin: "LinkedIn requests", posts: "LinkedIn posts", articles: n === 1 ? "Article" : "Articles", mentions: "Outlets asked to name you", pages: n === 1 ? "Page or tool" : "Pages or tools", video: n === 1 ? "Explainer video" : "Explainer videos" };
  return { name: names[id] ?? a.name, n: n.toLocaleString("en-US") };
}
const DOMAIN_FEE = 13;
/** Inboxes sit 2 to 4 on a domain, 20 domains at most (the client app's inboxSplit rule). */
export function domains(k: number): { n: number; once: number } {
  const per = [2, 3, 4].find((p) => k % p === 0 && k / p <= 20) ?? 4, n = Math.ceil(k / per);
  return { n, once: n * DOMAIN_FEE };
}
