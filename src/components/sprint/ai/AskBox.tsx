"use client";
// The ask of this page. It opens the free build form with this service picked and the question filled in. No AI is called here.
// The address is the one src/lib/free-build.ts reads (freeBuildHref on the plumbing branch): the question sits behind the #,
// so it never reaches a server log or analytics. Without JavaScript the plain form sends the same two words in the query.
import { useState } from "react";
import type { FormEvent } from "react";

export const FORM = "/free-build/";
export default function AskBox({ id }: { id: string }) {
  const [v, setV] = useState("");
  const [bad, setBad] = useState("");
  const send = (e: FormEvent) => {
    const q = v.replace(/\s+/g, " ").trim();
    e.preventDefault();
    if (q.length < 8) { setBad("Please type a question first, the way a buyer would ask it."); document.getElementById(id)?.focus(); return; }
    if (navigator.onLine === false) { setBad("You are offline. Your question is still here, press again when you are back."); return; }
    window.location.assign(`${FORM}?build=ai#q=${encodeURIComponent(q)}`);
  };
  return (
    <form action={FORM} method="get" onSubmit={send} noValidate className="av-ask">
      <input type="hidden" name="build" value="ai" />
      <label htmlFor={id}>Type a question your buyers ask</label>
      <div className="av-ask-r">
        <input id={id} name="q" className="pp-input" maxLength={160} autoComplete="off" value={v} placeholder="Who should run IT for a 60 person law firm?"
          onChange={(e) => { setV(e.target.value); setBad(""); }} aria-invalid={!!bad} aria-describedby={`${id}-n`} />
        <button type="submit" className="pp-btn">Check it for me</button>
      </div>
      <p id={`${id}-n`} className="av-ask-n" role={bad ? "alert" : undefined}>
        {bad || "Next: your name and your site. A person on the team writes back within one working day."}
      </p>
    </form>
  );
}
