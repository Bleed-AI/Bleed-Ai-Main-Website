"use client";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import "./NameLine.css";

/** The visitor's own company, set as large as it fits. Up to 40 letters: it is measured and shrinks to one line on a laptop, and may take a
 *  second line on a phone. Kept for this tab only (sessionStorage "lab-name"), so the ending can use it. */
export const NAME_KEY = "lab-name";
export default function NameLine({ className = "", fallback = "Your company" }: { className?: string; fallback?: string }) {
  const [name, setName] = useState(""), [fit, setFit] = useState(1);
  const field = useRef<HTMLTextAreaElement>(null), full = useRef<HTMLElement>(null), room = useRef<HTMLElement>(null);
  const shown = name || fallback;
  const measure = useCallback(() => { const a = full.current?.offsetWidth, w = room.current?.offsetWidth; if (a && w) setFit(Math.min(1, w / a)); }, []);
  useEffect(() => { try { setName(sessionStorage.getItem(NAME_KEY) ?? ""); } catch { /* private window: it simply starts empty */ } }, []);
  useEffect(() => { measure(); document.fonts?.ready.then(measure); window.addEventListener("resize", measure); return () => window.removeEventListener("resize", measure); }, [shown, measure]);
  const put = (v: string) => { const n = v.replace(/\s+/g, " ").replace(/^ /, "").slice(0, 40); setName(n); try { if (n.trim()) sessionStorage.setItem(NAME_KEY, n.trim()); else sessionStorage.removeItem(NAME_KEY); } catch { /* same */ } };
  return (
    <label className={`hn ${className}`} style={{ "--fit": fit } as CSSProperties}>
      <i ref={room} className="hn-room" aria-hidden="true" /><i ref={full} className="hn-full" aria-hidden="true">{shown}</i>
      <span className="hn-in">
        <span aria-hidden="true">{shown}</span>
        <textarea ref={field} rows={1} cols={1} value={name} placeholder={fallback} aria-label="Type your company's name" maxLength={40} autoComplete="organization" spellCheck={false}
          onChange={(e) => put(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); field.current?.blur(); } }} />
      </span>
    </label>
  );
}
