"use client";
// The ask of this page. It carries the question to the free build form in the address (?q=). No AI is called here.
import { useState } from "react";
import type { FormEvent } from "react";

export const FORM = "/free-build/";
export default function AskBox({ id }: { id: string }) {
  const [v, setV] = useState("");
  const [bad, setBad] = useState(false);
  const send = (e: FormEvent) => {
    const q = v.replace(/\s+/g, " ").trim();
    if (q.length < 8) { e.preventDefault(); setBad(true); document.getElementById(id)?.focus(); }
  };
  return (
    <form action={FORM} method="get" onSubmit={send} noValidate className="av-ask">
      <input type="hidden" name="outcome" value="shortlisted" />
      <input type="hidden" name="want" value="ai" />
      <label htmlFor={id}>Type a question your buyers ask</label>
      <div className="av-ask-r">
        <input id={id} name="q" className="pp-input" maxLength={200} autoComplete="off" value={v} placeholder="Who should run IT for a 60 person law firm?"
          onChange={(e) => { setV(e.target.value); setBad(false); }} aria-invalid={bad} aria-describedby={`${id}-n`} />
        <button type="submit" className="pp-btn">Check it for me</button>
      </div>
      <p id={`${id}-n`} className="av-ask-n" role={bad ? "alert" : undefined}>
        {bad ? "Write it the way a buyer would, in a few words." : "Next: your name and your site. A person on the team writes back within one working day."}
      </p>
    </form>
  );
}
