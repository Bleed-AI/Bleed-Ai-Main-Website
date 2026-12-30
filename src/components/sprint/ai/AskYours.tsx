"use client";
// The page's own ending: the same board as the opening, with the visitor's question on it and every slip face down.
// It opens the free build form with AI picked and the question filled in (src/lib/free-build.ts). No AI is called here.
import { useState } from "react";
import type { CSSProperties, FormEvent, ReactNode } from "react";
import { freeBuildHref } from "@/lib/free-build";

const SLIPS = [118, 164, 92, 140, 186, 104, 150, 128, 172, 96, 158, 112, 144, 180, 100, 134];
const ID = "buyer-question";
export default function AskYours({ you }: { you: ReactNode }) {
  const [v, setV] = useState("");
  const [bad, setBad] = useState("");
  const send = (e: FormEvent) => {
    const q = v.replace(/\s+/g, " ").trim();
    e.preventDefault();
    if (q.length < 8) { setBad("Please type a question first, the way a buyer would ask it."); document.getElementById(ID)?.focus(); return; }
    if (navigator.onLine === false) { setBad("You are offline. Your question is still here, press again when you are back."); return; }
    window.location.assign(freeBuildHref("ai", q));
  };
  return (
    <div className="av-yours">
      <form action="/free-build/" method="get" onSubmit={send} noValidate className="av-ask">
        <input type="hidden" name="build" value="ai" />
        <label htmlFor={ID}>Type a question your buyers ask</label>
        <div className="av-ask-r">
          <textarea id={ID} name="q" className="pp-input" rows={2} maxLength={160} autoComplete="off" value={v} placeholder="Who should run IT for a 60 person law firm?"
            onChange={(e) => { setV(e.target.value); setBad(""); }} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }} aria-invalid={!!bad} aria-describedby={`${ID}-n`} />
          <button type="submit" className="pp-btn">Ask it for me</button>
        </div>
        <p id={`${ID}-n`} className="av-ask-n" role={bad ? "alert" : undefined}>{bad || "Next, your name and your site. No card."}</p>
      </form>
      <div className="av-face" aria-hidden="true">
        {SLIPS.map((w, i) => <i key={i} data-lit={v.length > 0 && (v.length * 7 + i * 5) % 9 < 3 || undefined} style={{ width: w, "--r": `${((i * 37) % 5) - 2}deg` } as CSSProperties} />)}
        {you}
      </div>
    </div>
  );
}
