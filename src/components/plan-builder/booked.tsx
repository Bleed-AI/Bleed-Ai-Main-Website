"use client";

import { useEffect, useState } from "react";
import { AREAS, GOALS, decode, encode, goalOf, money, nameOf, points, total, type Plan } from "./math";

/** From "Send and pick a time" to the calendar page. The plan travels in the address, in the same code as a shared plan. The name and
 *  the email never do: they wait in this browser tab for two hours, and only the calendar gets them. */
const KEY = "pb-booked", FOR = 2 * 36e5;
export type Booked = { goal: string; plan: Plan; line: string; rows: string[]; name: string; email: string };
export const bookHref = (site: string, goal: string, plan: Plan) => `${site}/book-call/?${new URLSearchParams({ goal, plan: encode(plan) })}`;
export function keepWho(name: string, email: string) { try { sessionStorage.setItem(KEY, JSON.stringify({ name, email, at: Date.now() })); } catch { /* private window: they type it once more */ } }
export function readBooked(): Booked | null {
  const q = new URLSearchParams(location.search), p = decode(q.get("plan")), g = q.get("goal") || "";
  if (!p || !points(p.plan)) return null;
  let who = { name: "", email: "", at: 0 };
  try { who = { ...who, ...JSON.parse(sessionStorage.getItem(KEY) || "{}") }; } catch { /* nothing kept */ }
  const fresh = Date.now() - who.at < FOR;
  return { goal: GOALS.some((x) => x.id === g) ? goalOf(g).name : "", plan: p.plan, line: `${nameOf(p.plan)}, ${money(total(p.plan))} a month`, rows: AREAS.filter((a) => p.plan[a.id]).map((a) => a.levels[p.plan[a.id]].row), name: fresh ? String(who.name) : "", email: fresh ? String(who.email) : "" };
}
/** The calendar's address with what we already know: name, email, and the plan in its first question. */
export function withBooked(src: string): string {
  const b = readBooked(); if (!b) return src;
  const add = { ...(b.name && { name: b.name }), ...(b.email && { email: b.email }), a1: `Plan: ${b.line}. ${b.rows.join(", ")}.${b.goal ? ` Wants most: ${b.goal}.` : ""}` };
  return `${src}${src.includes("?") ? "&" : "?"}${Object.entries(add).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&")}`;
}
export function useBooked() { const [b, set] = useState<Booked | null>(null); useEffect(() => set(readBooked()), []); return b; }
/** Words that change when somebody arrives with a plan. {plan} is "Growth, $4,600 a month". */
export function BookedText({ plain, booked }: { plain: string; booked: string }) { const b = useBooked(); return <>{b ? booked.replace("{plan}", b.line) : plain}</>; }
/** The plan itself, on the calendar page. Nothing for somebody who came without one. */
export function BookedSlip({ className = "" }: { className?: string }) {
  const b = useBooked(); if (!b) return null;
  return <div className={className} data-booked=""><b>Your plan: {b.line}</b><span>{b.rows.join(" · ")}</span></div>;
}
/** A plain calendar frame that already knows them. */
export function BookedFrame({ src, title, height = 700, className }: { src: string; title: string; height?: number; className?: string }) {
  const [url, setUrl] = useState(""); useEffect(() => setUrl(withBooked(src)), [src]);
  return url ? <iframe src={url} width="100%" height={height} title={title} className={className} style={{ border: 0, display: "block" }} /> : <div style={{ height }} />;
}
