"use client";
import { useRef, useState } from "react";
import { KINDS, saveCompany, saveKind, useCompany, useKind } from "./company";
import "./NameField.css";
/** One quiet, optional line: the visitor's company name, typed once, stands in the work below it (kit/company.ts). After a name the hint under it
 *  makes room for "We sell", in the same place, so nothing on the page moves. Stays in this tab, sent nowhere. */
export default function NameField({ id = "your-company", className = "" }: { id?: string; className?: string }) {
  const name = useCompany(), kind = useKind(), [raw, setRaw] = useState<string | null>(null), box = useRef<HTMLInputElement>(null);
  return (
    <form className={`nf ${className}`} onSubmit={(e) => { e.preventDefault(); box.current?.blur(); }}>
      <input ref={box} id={id} aria-label="Your company’s name" value={raw ?? name} maxLength={60} autoComplete="organization" enterKeyHint="done" spellCheck={false} placeholder="Company name" onChange={(e) => { setRaw(e.target.value); saveCompany(e.target.value); }} onBlur={() => setRaw(null)} />
      {name
        ? <div className="nf-low k-swap" role="group" aria-label="What you sell"><span>We sell</span>{KINDS.map(([k, t]) => <button key={k} type="button" aria-pressed={kind === k} onClick={() => saveKind(kind === k ? "" : k)}>{t.toLowerCase()}</button>)}</div>
        : <label className="nf-low" htmlFor={id}>Type your company&rsquo;s name and see it in the work</label>}
    </form>
  );
}
