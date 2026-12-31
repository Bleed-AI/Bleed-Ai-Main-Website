"use client";
/** Stop 1. The first sheet: the visitor types the address on it, and their own lines land under it. The telling words are ink, the rest is grey. */
import { useId, useState, type CSSProperties, type RefObject } from "react";
import type { CompanyData, StepState } from "../types";
import type { Kept } from "../engine";
import { START } from "../words";

const STOP = new Set("and the for our are can has its not all any but was were who why how out get one two about after also been from have into more most only other over some than that their them then they this those through very what when where which while will with your yours ours".split(" "));
const root = (w: string) => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "").replace(/(ing|ers|er|ed|es|s)$/u, "");
/** Which words of their line carried the answer: the ones that come back in "what you sell" and "to whom". */
export function telling(text: string, said: string): { t: string; on: boolean }[] {
  const key = [...new Set(said.split(/[\s/-]+/).map(root).filter((w) => w.length > 2 && !STOP.has(w)))];
  const hit = (w: string) => w.length > 2 && !STOP.has(w) && key.some((k) => k === w || (Math.min(k.length, w.length) >= 3 && Math.abs(k.length - w.length) <= 4 && (k.startsWith(w) || w.startsWith(k))));
  const out: { t: string; on: boolean }[] = [];
  for (const w of text.split(/(\s+)/)) {
    const on = !!w.trim() && w.split(/[/-]+/).some((x) => hit(root(x))), last = out[out.length - 1];
    if (last && (last.on === on || !w.trim())) last.t += w; else out.push({ t: w, on });
  }
  return out;
}

export default function Company({ typed, onType, onStart, bad, box, started, busy, host, step, open, fixed, onFix, onOther, onNone, onSkip, onAgain, back, onBack, onForget, short }: {
  typed: string; onType: (t: string) => void; onStart: (t: string) => void; bad: string; box: RefObject<HTMLInputElement | null>; started: boolean; busy: boolean; host: string;
  step: { state: StepState; lines?: string[]; data: CompanyData }; open: boolean; fixed: string; onFix: (t: string) => void; onOther: (t: string) => void; onNone?: () => void;
  onSkip?: () => void; onAgain?: boolean; back: Kept | null; onBack?: (k: Kept) => void; onForget?: () => void; short?: boolean;
}) {
  const id = useId(), [no, setNo] = useState<"" | "sells" | "site">(""), [fix, setFix] = useState<"" | "ask" | "done">(fixed ? "done" : ""), [other, setOther] = useState(""), [sells, setSells] = useState("");
  const lit = (t: string) => telling(t, `${step.data.sells ?? ""} ${step.data.buyers ?? ""}`).some((p) => p.on);
  const len = Math.max(15, started ? host.length : typed.length), every = step.data.quotes ?? [], marked = every.filter((q) => lit(q.text)), quotes = open && marked.length ? marked : every, said = `${step.data.sells ?? ""} ${step.data.buyers ?? ""}`;

  if (!started) return (
    <form className={`sc-sheet sc-first ${short ? "is-short" : ""}`} noValidate onSubmit={(e) => { e.preventDefault(); onStart(typed); }}>
      <label className="sc-cap" htmlFor={id}>Your website</label>
      <input ref={box} id={id} name="website" className="sc-type" style={{ "--len": len } as CSSProperties} value={typed} onChange={(e) => onType(e.target.value)} placeholder="yourcompany.com" inputMode="url" autoComplete="url" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="go" maxLength={200} aria-invalid={!!bad} aria-describedby={bad ? `${id}-bad` : undefined} />
      {bad && <p id={`${id}-bad`} role="alert" className="sc-bad">{bad}</p>}
      <div className="sc-first-low">
        <button type="submit" className="k-btn" disabled={busy}>{short ? "Try this one" : START.button}</button>
        {!short && <p className="k-cap">{START.small} {onNone && <button type="button" className="k-link" onClick={onNone}>{START.none}</button>}</p>}
      </div>
      {back && !short && (
        <p className="sc-back k-swap"><b>{back.company || back.host}</b> is still on the table. <button type="button" className="k-link" onClick={() => onBack?.(back)}>Carry on</button> <button type="button" className="k-link" onClick={onForget}>Clear it</button></p>
      )}
    </form>
  );

  return (
    <div className={`sc-sheet sc-you ${open ? "is-read" : ""}`}>
      <p className="sc-type is-set" style={{ "--len": len } as CSSProperties}>{host}</p>
      {open && (
        <div className="sc-fix">
          {fix === "" && <button type="button" className="k-link" onClick={() => setFix("ask")}>Not right? Fix it</button>}
          {fix === "done" && <p className="k-swap">Thanks. {onAgain ? <>The finished piece uses your words. </> : <>The finished piece uses your words. The next sheets came from our first reading, so you can skip them. </>}<button type="button" className="k-link" onClick={() => setFix("ask")}>Change it</button> {onSkip && <button type="button" className="k-link" onClick={onSkip}>Skip to the last sheet</button>}</p>}
          {fix === "ask" && (
            <div className="sc-fix-two k-swap">
              <form onSubmit={(e) => { e.preventDefault(); const t = sells.trim(); setNo(t ? "" : "sells"); if (!t) e.currentTarget.querySelector("input")?.focus(); if (t) { onFix(t.replace(/^we sell\s+/i, "").slice(0, 140)); setFix("done"); } }}>
                <label htmlFor={`${id}-s`}>Say it in your words: you sell</label>
                <span><input id={`${id}-s`} className="sc-field" value={sells} maxLength={140} placeholder={fixed || step.data.sells || "what, and to whom"} aria-invalid={no === "sells"} aria-describedby={no === "sells" ? `${id}-sb` : undefined} onChange={(e) => setSells(e.target.value)} /><button className="k-btn is-ink" type="submit">Use this</button></span>
                {no === "sells" && <p id={`${id}-sb`} role="alert" className="sc-bad">One line is enough.</p>}
              </form>
              <form noValidate onSubmit={(e) => { e.preventDefault(); if (other.trim()) { setNo(""); onOther(other); } else { setNo("site"); e.currentTarget.querySelector("input")?.focus(); } }}>
                <label htmlFor={`${id}-o`}>Wrong company? The right address</label>
                <span><input id={`${id}-o`} className="sc-field" value={other} inputMode="url" autoCapitalize="none" spellCheck={false} maxLength={200} placeholder="yourcompany.com" aria-invalid={no === "site" || !!bad} aria-describedby={no === "site" || bad ? `${id}-ob` : undefined} onChange={(e) => setOther(e.target.value)} /><button className="k-btn is-ink" type="submit">Look again</button></span>
                {(no === "site" || bad) && <p id={`${id}-ob`} role="alert" className="sc-bad">{bad || "Type the right address first."}</p>}
              </form>
            </div>
          )}
        </div>
      )}
      {quotes.length > 0 ? (
        <>
          <p className="sc-cap">Your own words{open ? ", and the ones that told us" : ""}</p>
          <ul className="sc-quotes">
            {quotes.slice(0, 4).map((q, i) => (
              <li key={q.text} className="sc-in" style={{ "--i": i } as CSSProperties}>
                <q>{open && said.trim() ? telling(q.text, said).map((p, k) => p.on ? <b key={k} style={{ "--k": k } as CSSProperties}>{p.t}</b> : p.t) : q.text}</q>
              </li>
            ))}
          </ul>
        </>
      ) : open ? (
        <ul className="sc-quotes">{(step.lines ?? []).slice(0, 4).map((l, i) => <li key={l} className="sc-in" style={{ "--i": i } as CSSProperties}>{l}</li>)}</ul>
      ) : (
        <ol className="sc-coming" aria-label="What you'll see in the next minute">
          {["What you sell, and who buys it.", "What that buyer asks an AI assistant.", "Which companies it names today.", "The first thing we'd make for you."].map((t, i) => <li key={t} className="sc-in" style={{ "--i": i } as CSSProperties}>{t}</li>)}
        </ol>
      )}
      {open && step.data.thin && <p className="k-cap">Your site says little about this, so check us here.</p>}
    </div>
  );
}
