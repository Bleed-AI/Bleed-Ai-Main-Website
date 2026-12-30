"use client";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { readCompany, saveCompany } from "../kit/company";
import "./NameLine.css";

/** The visitor's own company, set as large as it fits. Up to 40 letters: it is measured and shrinks to one line on a laptop, and may take a
 *  second line on a phone. Kept by kit/company.ts, so it stands in the work further down the page. Enter = onDone. */
export default function NameLine({ className = "", fallback = "Your company", onDone, field: given }: { className?: string; fallback?: string; onDone?: () => void; field?: RefObject<HTMLTextAreaElement | null> }) {
  const [name, setName] = useState(""), [fit, setFit] = useState(1);
  const own = useRef<HTMLTextAreaElement>(null), field = given ?? own, full = useRef<HTMLElement>(null), room = useRef<HTMLElement>(null);
  const shown = name || fallback;
  const measure = useCallback(() => { const a = full.current?.offsetWidth, w = room.current?.offsetWidth; if (a && w) setFit(Math.min(1, w / a)); }, []);
  useEffect(() => setName(readCompany()), []);
  useEffect(() => { measure(); document.fonts?.ready.then(measure); window.addEventListener("resize", measure); return () => window.removeEventListener("resize", measure); }, [shown, measure]);
  const put = (v: string) => { const n = v.replace(/\s+/g, " ").replace(/^ /, "").slice(0, 40); setName(n); saveCompany(n); };
  return (
    <label className={`hn ${name ? "is-named" : ""} ${className}`} style={{ "--fit": fit } as CSSProperties}>
      <i ref={room} className="hn-room" aria-hidden="true" /><i ref={full} className="hn-full" aria-hidden="true">{shown}</i>
      <span className="hn-in">
        <span aria-hidden="true">{shown}</span>
        <textarea ref={field} rows={1} cols={1} value={name} placeholder={fallback} aria-label="Type your company's name" maxLength={40} autoComplete="organization" enterKeyHint="go" spellCheck={false}
          onChange={(e) => put(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); field.current?.blur(); if (name.trim()) onDone?.(); } }} />
      </span>
    </label>
  );
}
