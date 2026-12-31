"use client";
/** Stop 2. One very large question in a chat window. The visitor can put it in their own words. */
import { useId, useState } from "react";
import type { QuestionData, StepState } from "../types";

export default function Question({ step, open, show, own, onOwn }: { step: { state: StepState; headline?: string; data: QuestionData }; open: boolean; show: boolean; own: string; onOwn: (t: string) => void }) {
  const id = useId(), [edit, setEdit] = useState(false), [t, setT] = useState("");
  const q = own || step.data.question || step.headline || "";
  return (
    <div className="k-win sc-chat">
      <div className="sc-chat-in">
        {open && q ? (
          <>
            <p className={`sc-ask ${show ? "is-in" : ""}`} key={q}>{q.split(" ").map((w, i) => <span key={i} style={{ "--i": i } as React.CSSProperties}>{w} </span>)}</p>
            {!edit && <p className="sc-ask-low">
              {own ? <>Your words. We use this question for the finished piece; the names on the next sheet are for ours. <button type="button" className="k-link" onClick={() => { onOwn(""); setT(""); }}>Undo</button></>
                : <button type="button" className="k-link" onClick={() => { setT(q); setEdit(true); }}>They&rsquo;d ask it another way</button>}
            </p>}
            {edit && (
              <form className="sc-ask-edit k-swap" onSubmit={(e) => { e.preventDefault(); onOwn(t.trim() === step.data.question ? "" : t.trim().slice(0, 200)); setEdit(false); }}>
                <label htmlFor={id}>How would your buyer ask it?</label>
                <textarea id={id} className="sc-field" rows={2} maxLength={200} value={t} onChange={(e) => setT(e.target.value)} />
                <button className="k-btn is-ink" type="submit">Use this</button>
              </form>
            )}
          </>
        ) : open ? <p className="sc-ask is-in">We couldn&rsquo;t settle on one question from your site. A person picks it for the finished piece.</p>
          : <p className="sc-ask is-wait">Who sits on the other side, and what would they type?</p>}
      </div>
      {!!step.data.others?.length && open && !edit && (
        <div className="sc-more"><p className="sc-cap">They might also ask</p>{step.data.others.slice(0, 2).map((o) => <p key={o}>{o}</p>)}</div>
      )}
      <div className="sc-chat-bar" aria-hidden="true"><span>Ask anything</span><i><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M6 11l6-6 6 6" /></svg></i></div>
    </div>
  );
}
