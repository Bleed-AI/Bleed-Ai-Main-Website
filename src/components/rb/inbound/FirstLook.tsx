"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Tick } from "../kit";

/* The app that really works: /api/first-look opens the visitor's website and a small AI model says what a stranger would understand.
   Server: api/first-look.mjs and lib/first-look.mjs. Where the server part is missing or off, the room shows the homepage check instead. */
type Look = { host: string; understands: string; seems_for: string; loses_quote: string; loses_why: string; better: string; seconds?: number };
type Say = { ok: boolean; reason?: string } & Partial<Look>;
/** What the same AI answered on 3 January 2027 about a page written for a made-up company. Word for word. */
const EXAMPLE: Look = { host: "larkfield.example", understands: "They repair walk-in cold rooms and freezers, check them yearly, and serve Columbus and the area around it.", seems_for: "Restaurants and food warehouses in Columbus and nearby areas", loses_quote: "Larkfield is a leading provider of innovative refrigeration solutions, committed to quality and customer satisfaction.", loses_why: "This leaves open what refrigeration work they do and who they do it for.", better: "We repair walk-in cold rooms and freezers for restaurants and food warehouses in Columbus and nearby areas." };
const NO: Record<string, string> = {
  site: "Type an address like yourcompany.com.",
  closed: "That website turns away readers like ours, so we can’t open it. Some AI assistants may get the same answer. Paste your first lines below instead.",
  away: "We couldn’t open that website. Check the address and try once more.",
  thin: "We opened it and found almost no words. Some pages only show their text to a full browser. Paste your first lines below instead.",
  nothing: "That doesn’t look like a company’s website. Try yours.",
  yours: "That was your twentieth today. It’s back tomorrow, and the quick check below never gets tired.",
  day: "A lot of people tried this today, so it’s resting until tomorrow. The quick check below still works.",
  ai: "The AI didn’t give an answer we’d trust. Try again in a minute, or use the quick check below.",
};
const BUSY = ["Opening the page", "Reading it like a stranger", "Looking for the sentence that loses them"];

/** An open connection can die without a word (seen on 3 January 2027: Chrome then waits 20 seconds). So after 5 quiet seconds we ask once more
 *  on a new connection ("omit" never shares one with "same-origin"), and the first answer wins. The server does the work only once per site. */
function ask(site: string): Promise<Say> {
  const stop = new AbortController(), url = `/api/first-look/?site=${encodeURIComponent(site)}`;
  const one = async (credentials: RequestCredentials): Promise<Say> => (await fetch(url, { signal: stop.signal, credentials, cache: "no-store" })).json();
  const t = setTimeout(() => stop.abort(), 28_000); let late: ReturnType<typeof setTimeout> | undefined;
  const second = new Promise<Say>((ok, no) => { late = setTimeout(() => one("omit").then(ok, no), 5000); });
  return Promise.any([one("same-origin"), second]).finally(() => { clearTimeout(t); clearTimeout(late); stop.abort(); });
}
/** null while we ask, then whether the server part is there and switched on. */
export function useFirstLook() {
  const [on, setOn] = useState<boolean | null>(null);
  useEffect(() => { const c = new AbortController(); fetch("/api/first-look/", { signal: c.signal }).then((r) => r.json().then((j) => setOn(!!j?.ready), () => { if (!c.signal.aborted) setOn(false); }), () => { /* the network hiccuped: keep the app, sending says more */ }); return () => c.abort(); }, []);
  return on;
}
export default function FirstLook({ quick, openQuick }: { quick: boolean; openQuick: (x: boolean) => void }) {
  const [v, setV] = useState(""), [look, setLook] = useState<Look>(EXAMPLE), [no, setNo] = useState(""), [step, setStep] = useState(-1), [up, setUp] = useState(false);
  useEffect(() => setUp(true), []); // before this the button would reload the page and lose what they typed
  const busy = step >= 0, mine = look !== EXAMPLE, box = useRef<HTMLDivElement>(null), input = useRef<HTMLInputElement>(null);
  useEffect(() => { if (step < 0 || step > 1) return; const t = setTimeout(() => setStep(step + 1), step ? 2200 : 1400); return () => clearTimeout(t); }, [step]);
  const send = async (e: FormEvent) => {
    e.preventDefault(); if (busy) return; const site = v.trim(); if (!site) { setNo("site"); input.current?.focus(); return; }
    setNo(""); setStep(0);
    let r: Say; try { r = await ask(site); } catch { r = { ok: false, reason: "ai" }; }
    setStep(-1);
    if (r.ok && r.better) { setLook(r as Look); openQuick(false); if (window.innerWidth < 900) requestAnimationFrame(() => box.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })); }
    else { const why = r.reason && NO[r.reason] ? r.reason : "ai"; setNo(why); setLook(EXAMPLE); if (why === "site") input.current?.focus(); if (!["site", "away", "nothing"].includes(why)) openQuick(true); }
  };
  return (
    <div className="fl">
      <form className="fl-ask" onSubmit={send} noValidate>
        <label htmlFor="fl-site">Type your website. AI reads it like a stranger.</label>
        <div><input id="fl-site" ref={input} value={v} onChange={(e) => { setV(e.target.value); setNo(""); }} placeholder="yourcompany.com" inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} maxLength={200} aria-describedby="fl-note" aria-invalid={no === "site"} /><button type="submit" className="pp-btn" disabled={!up} aria-disabled={busy}>{busy ? "Reading" : "Read my website"}</button></div>
        <p id="fl-note" role={no ? "alert" : undefined} className={no ? "is-no" : ""}>{no ? NO[no] : "It really opens your page. Takes about ten seconds."}</p>
      </form>
      <div ref={box} className={`fl-out ${busy ? "is-busy" : ""}`} aria-live="polite" aria-busy={busy}>
        {busy ? <ol className="fl-busy">{BUSY.map((x, k) => <li key={x} className={k < step ? "done" : k === step ? "on" : ""}><i>{k < step && <Tick s={18} />}</i>{x}</li>)}</ol> : (
          <div key={look.host} className={mine ? "fl-res k-up" : "fl-res"}>
            <p className="fl-host"><b>{look.host}</b><span>{mine ? `read in ${look.seconds ?? 1} ${look.seconds === 1 ? "second" : "seconds"}` : "Example, a made-up company"}</span></p>
            <div className="fl-a"><h3>In five seconds they get</h3><p>{look.understands}</p></div>
            <div className="fl-b"><h3>It seems to be for</h3><p>{look.seems_for}</p></div>
            <div className="fl-c"><h3>The sentence that loses them</h3><blockquote>{look.loses_quote}</blockquote><p>{look.loses_why}</p></div>
            <div className="fl-d"><h3>Say this first</h3><p>{look.better}</p></div>
          </div>)}
      </div>
      <p className="fl-foot"><button type="button" aria-expanded={quick} onClick={() => openQuick(!quick)}>{quick ? "Close the quick check" : "No website yet? Check a sentence"}</button><span>One public page is read, by AI. It can be wrong.</span></p>
    </div>
  );
}
