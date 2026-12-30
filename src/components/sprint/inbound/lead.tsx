"use client";

// One visitor, shared by the whole page: what they type in the calculator shows up in the inbox, on the rebuilt
// page and in the giveaway post. It lives in memory only. No form element, no storage, no request.

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type Door = "article" | "post" | "google";
export const DOORS: { id: Door; label: string; from: string }[] = [
  { id: "article", label: "An article", from: "The article on payment terms, then the calculator" },
  { id: "post", label: "A LinkedIn post", from: "Your LinkedIn post, then the calculator" },
  { id: "google", label: "Google", from: "Google, straight to the calculator" },
];

export const EXAMPLE = { name: "Omar", company: "Harbor Supply", sales: "2,400,000", days: 52 };

/** "2.4m", "$2,400,000", "850k" all work. */
export function parseMoney(s: string): number {
  const m = s.toLowerCase().replace(/[$,\s]/g, "").match(/^(\d+(?:\.\d+)?|\.\d+)(k|m|mil|million|bn|b)?/);
  if (!m) return 0;
  const f = !m[2] ? 1 : m[2] === "k" ? 1e3 : m[2].startsWith("m") ? 1e6 : 1e9;
  return Math.min(parseFloat(m[1]) * f, 5e9);
}
/** The big sums are rounded, because the days are a rough number too. */
export function money(n: number): string {
  const step = n >= 1e5 ? 1000 : n >= 1e4 ? 500 : 50;
  return `$${(Math.round(n / step) * step).toLocaleString("en-US")}`;
}
export function short(n: number): string {
  const f = (x: number) => String(+x.toFixed(1));
  return n >= 1e9 ? `$${f(n / 1e9)}B` : n >= 1e6 ? `$${f(n / 1e6)}M` : n >= 1e3 ? `$${Math.round(n / 1e3)}K` : `$${Math.round(n)}`;
}

/** The made-up address of the made-up lead. The reader never types an email on this page. */
export function madeUpEmail(name: string, company: string): string {
  const clean = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]/g, "").slice(0, 18);
  return `${clean(name) || "hello"}@${clean(company) || "company"}.example`;
}

export const TARGET = 30;

type Lead = {
  name: string; company: string; salesText: string; sales: number; days: number; door: Door;
  held: number; back: number; sends: number; touched: boolean;
  set: (p: Partial<{ name: string; company: string; salesText: string; days: number; door: Door }>) => void;
  send: () => void;
};
const Ctx = createContext<Lead | null>(null);
export function useLead(): Lead {
  const v = useContext(Ctx);
  if (!v) throw new Error("useLead outside LeadProvider");
  return v;
}

export function LeadProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState({ name: EXAMPLE.name, company: EXAMPLE.company, salesText: EXAMPLE.sales, days: EXAMPLE.days, door: "article" as Door });
  const [sends, setSends] = useState(0);
  const [touched, setTouched] = useState(false);
  const set = useCallback<Lead["set"]>((p) => { setTouched(true); setS((o) => ({ ...o, ...p })); }, []);
  const send = useCallback(() => setSends((n) => n + 1), []);
  const v = useMemo<Lead>(() => {
    const sales = parseMoney(s.salesText);
    const held = (sales * s.days) / 365;
    const back = Math.max(0, (sales * (s.days - TARGET)) / 365);
    return { ...s, name: s.name.trim(), company: s.company.trim(), sales, held, back, sends, touched, set, send };
  }, [s, sends, touched, set, send]);
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}

export type Bit = string | { mark: string };
export type Verdict = "call" | "guide" | "no" | "ask";

/** The first reply, written from the numbers. It also says no when the numbers say no. */
export function firstReply(l: Pick<Lead, "name" | "sales" | "days" | "held" | "back" | "door">): { verdict: Verdict; label: string; bits: Bit[] } {
  const hi = l.name ? `Hi ${l.name}, ` : "Hi there, ";
  const via = l.door === "post" ? "glad the post was useful. " : l.door === "article" ? "thanks for reading the piece on payment terms. " : "thanks for running the numbers. ";
  if (!l.sales)
    return { verdict: "ask", label: "One question first", bits: [hi, "the sales box came through empty, so I can't do the sum yet. Roughly what do you invoice in a year? Reply with a number and I'll send the plan back."] };
  if (l.days <= TARGET)
    return { verdict: "no", label: "Not a fit, tell them kindly", bits: [hi, via, "You're paid after ", { mark: `${l.days} days` }, ", which is already as quick as we'd get you. You don't need us. The plan is attached anyway, and if a big customer ever starts paying late, write to me."] };
  if (l.back < 15000)
    return { verdict: "guide", label: "Send the plan, no call", bits: [hi, via, "About ", { mark: money(l.held) }, " is out with your customers. Getting paid in 30 days brings back around ", { mark: money(l.back) }, ". That's worth an afternoon of yours, and less than we'd charge. The plan is attached, start with step two."] };
  return {
    verdict: "call",
    label: "Worth a call",
    bits: [hi, via, "At ", { mark: `${short(l.sales)} a year` }, " and ", { mark: `${l.days} days` }, ", about ", { mark: money(l.held) }, " of yours is sitting with customers. Getting to 30 days puts roughly ", { mark: money(l.back) }, " back in the bank. It usually starts with the five slowest payers. Do you know who yours are? I have Thursday at 10:00 or Friday at 14:00."],
  };
}
