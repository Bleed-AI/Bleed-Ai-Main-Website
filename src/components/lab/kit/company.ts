"use client";
import { useEffect, useState } from "react";
/** THE ONE IDEA OF THE PAGE: a founder types the company's name once, in the first screen, and it stands in the work further down
 *  (the email, the post, ChatGPT's example answer, the last headline). This tab only, sent nowhere. */
export const NAME_KEY = "lab-name";
const EVENT = "lab-name";
export const readCompany = () => { try { return (sessionStorage.getItem(NAME_KEY) ?? "").replace(/\s+/g, " ").trim().slice(0, 60); } catch { return ""; } };
export function saveCompany(v: string) {
  const n = v.replace(/\s+/g, " ").trim().slice(0, 60);
  try { if (n) sessionStorage.setItem(NAME_KEY, n); else sessionStorage.removeItem(NAME_KEY); } catch { /* private window: it lives until the page closes */ }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: n }));
}
/** The typed name, live, or "" while nobody typed one. Always write the example so that it reads well with the made-up name too. */
export function useCompany() {
  const [name, setName] = useState("");
  useEffect(() => { setName(readCompany()); const on = (e: Event) => setName((e as CustomEvent<string>).detail); window.addEventListener(EVENT, on); return () => window.removeEventListener(EVENT, on); }, []);
  return name;
}

/** What the visitor's company sells, chosen with one press after the name. The examples further down are written for each kind, so nobody
 *  reads an email a company like theirs would never send. "" = not chosen: the examples stay as they are without a name. */
export type Kind = "" | "product" | "software" | "service" | "trade";
export const KINDS: [Exclude<Kind, "">, string][] = [["product", "A product"], ["software", "Software"], ["service", "A service"], ["trade", "A trade"]];
const KIND_KEY = "lab-kind", KIND_EVENT = "lab-kind";
export const readKind = (): Kind => { try { const k = sessionStorage.getItem(KIND_KEY) as Kind | null; return k && KINDS.some(([x]) => x === k) ? k : ""; } catch { return ""; } };
export function saveKind(k: Kind) { try { if (k) sessionStorage.setItem(KIND_KEY, k); else sessionStorage.removeItem(KIND_KEY); } catch { /* same as the name */ } window.dispatchEvent(new CustomEvent(KIND_EVENT, { detail: k })); }
export function useKind() {
  const [kind, setKind] = useState<Kind>("");
  useEffect(() => { setKind(readKind()); const on = (e: Event) => setKind((e as CustomEvent<Kind>).detail); window.addEventListener(KIND_EVENT, on); return () => window.removeEventListener(KIND_EVENT, on); }, []);
  return kind;
}
