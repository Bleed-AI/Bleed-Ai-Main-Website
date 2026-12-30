"use client";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { readCompany, saveCompany } from "../kit/company";
import "./NameLine.css";

/** The visitor's own company, set as large as it fits. Up to 60 letters: it is measured and shrinks to one line on a laptop, and may take more
 *  lines on a phone, never breaking inside a word. Kept by kit/company.ts, so it stands in the work further down the page. Enter = onDone. */
const longest = (s: string) => s.split(" ").reduce((a, b) => (b.length > a.length ? b : a), "");
export default function NameLine({ className = "", fallback = "Your company", onDone, onName, field: given }: { className?: string; fallback?: string; onDone?: () => void; onName?: (name: string) => void; field?: RefObject<HTMLTextAreaElement | null> }) {
  const [name, setName] = useState(""), [fit, setFit] = useState(1), [word, setWord] = useState(1);
  const own = useRef<HTMLTextAreaElement>(null), field = given ?? own, full = useRef<HTMLElement>(null), one = useRef<HTMLElement>(null), room = useRef<HTMLElement>(null);
  const shown = name || fallback;
  const measure = useCallback(() => { const w = room.current?.offsetWidth, a = full.current?.offsetWidth, b = one.current?.offsetWidth; if (!w || !a || !b) return; setFit(Math.min(1, w / a)); setWord(Math.min(1, w / b)); }, []);
  useEffect(() => { const n = readCompany(); setName(n); onName?.(n); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { measure(); document.fonts?.ready.then(measure); window.addEventListener("resize", measure); return () => window.removeEventListener("resize", measure); }, [shown, measure]);
  const put = (v: string) => { const n = v.replace(/\s+/g, " ").replace(/^ /, "").slice(0, 60); setName(n); saveCompany(n); onName?.(n.trim()); };
  return (
    <label className={`hn ${name ? "is-named" : ""} ${className}`} style={{ "--fit": fit, "--word": word } as CSSProperties}>
      <i ref={room} className="hn-room" aria-hidden="true" /><i ref={full} className="hn-full" aria-hidden="true">{shown}</i><i ref={one} className="hn-full" aria-hidden="true">{longest(shown)}</i>
      <span className="hn-in">
        <span aria-hidden="true">{shown}</span>
        <textarea ref={field} rows={1} cols={1} value={name} placeholder={fallback} aria-label="Type your company's name" maxLength={60} autoComplete="organization" enterKeyHint="go" spellCheck={false}
          onChange={(e) => put(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); field.current?.blur(); if (name.trim()) onDone?.(); } }} />
      </span>
      {!name && <i className="hn-caret" aria-hidden="true" />}
    </label>
  );
}
