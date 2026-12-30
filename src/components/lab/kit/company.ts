"use client";
import { useEffect, useState } from "react";
/** THE ONE IDEA OF THE PAGE: a founder types the company's name once, in the first screen, and it stands in the work further down
 *  (the email, the post, ChatGPT's example answer, the last headline). This tab only, sent nowhere. */
export const NAME_KEY = "lab-name";
const EVENT = "lab-name";
export const readCompany = () => { try { return (sessionStorage.getItem(NAME_KEY) ?? "").replace(/\s+/g, " ").trim().slice(0, 40); } catch { return ""; } };
export function saveCompany(v: string) {
  const n = v.replace(/\s+/g, " ").trim().slice(0, 40);
  try { if (n) sessionStorage.setItem(NAME_KEY, n); else sessionStorage.removeItem(NAME_KEY); } catch { /* private window: it lives until the page closes */ }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: n }));
}
/** The typed name, live, or "" while nobody typed one. Always write the example so that it reads well with the made-up name too. */
export function useCompany() {
  const [name, setName] = useState("");
  useEffect(() => { setName(readCompany()); const on = (e: Event) => setName((e as CustomEvent<string>).detail); window.addEventListener(EVENT, on); return () => window.removeEventListener(EVENT, on); }, []);
  return name;
}
