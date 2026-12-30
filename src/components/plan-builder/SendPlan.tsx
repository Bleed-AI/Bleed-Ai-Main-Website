"use client";

import { useEffect, useRef, useState } from "react";
import { ALWAYS, AREAS, KINDS, encode, money, onceOf, nameOf, total, type Plan } from "./math";

/** Where a plan is saved: the small functions on services.bleedai.com (campaign-master apps/services-page/api). */
const API = process.env.NEXT_PUBLIC_PLAN_API || "https://services.bleedai.com/api";

export type Form = { name: string; email: string; site: string; note: string; hp: string };
/** The site opens its own "Book a call" window on every link to /book-call/. From inside this window that one would open behind it and the press would look dead, so these links go to the calendar page itself. */
const toCalendar = (e: React.MouseEvent<HTMLAnchorElement>) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); location.assign(e.currentTarget.href); };
type Err = { f: "" | "name" | "email"; t: string };

/** Saves the plan with a name and email, then opens the calendar page (which does not know the name yet: pages/pricing.md, "For the merge"). What they typed lives in the parent, so closing loses nothing. */
export default function SendPlan({ site, call, goal, plan, who, was, form: f, setForm, company, slug, sent, onSent, onClose }: { site: string; call: boolean; goal: string; plan: Plan; who: string; was: number; form: Form; setForm: (f: Form) => void; company: string; slug: string; sent: boolean; onSent: () => void; onClose: () => void }) {
  const box = useRef<HTMLDialogElement>(null), nameI = useRef<HTMLInputElement>(null), emailI = useRef<HTMLInputElement>(null), doneH = useRef<HTMLHeadingElement>(null), down = useRef(false), born = useRef(0), going = useRef(false);   // going = one save at a time, however fast the presses come
  const [state, setState] = useState<"form" | "busy" | "done">(sent ? "done" : "form");
  const [err, setErr] = useState<Err>({ f: "", t: "" });
  const [how, setHow] = useState("");   // on a call: what really happened to the plan
  useEffect(() => { const d = box.current; if (d && !d.open) { d.showModal(); born.current = performance.now(); (nameI.current ?? doneH.current)?.focus(); } }, []);
  useEffect(() => { if (state === "done") doneH.current?.focus(); }, [state]);
  const up = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setForm({ ...f, [k]: e.target.value }); setErr({ f: "", t: "" }); };
  const fail = (k: "name" | "email", t: string) => { setErr({ f: k, t }); (k === "name" ? nameI : emailI).current?.focus(); };
  const siteV = f.site, kind = KINDS.find((k) => k.id === who) ?? KINDS[0], once = onceOf(plan);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (going.current) return;
    if (!f.name.trim()) return fail("name", "Please add your name.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim())) return fail("email", "Please add a valid email.");
    going.current = true; setState("busy"); setErr({ f: "", t: "" });
    const c = new AbortController(), cut = setTimeout(() => c.abort(), 25000);
    try {
      const r = await fetch(`${API}/plan`, { method: "POST", headers: { "Content-Type": "application/json" }, signal: c.signal, body: JSON.stringify({ name: f.name, email: f.email, site: siteV, note: f.note, website: f.hp, company, for: slug, goal, plan: encode(plan), who: kind.id, was: was || undefined, shown: total(plan), mode: call ? "call" : "alone", test: new URLSearchParams(location.search).get("test") === "1" }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || j.ok !== true) throw new Error(j.error || "");
      setHow(j.stored === false ? "The mail reached the team, but the plan was not stored. Copy the link to keep it." : j.mailed === false ? "Saved. The mail did not go out, so copy the link too." : "The plan is stored and in Taha's inbox.");
      setState("done"); onSent();
    } catch (x) {
      setState("form");
      setErr({ f: "", t: (x instanceof Error && x.name === "Error" && x.message) || "That didn't send. Your plan is still here, so try again in a moment." });
    } finally { clearTimeout(cut); going.current = false; }
  };
  return (
    <dialog ref={box} className="pb-dialog" aria-labelledby="pb-send-h" aria-describedby={state === "done" ? undefined : "pb-send-d"} onClose={onClose} onCancel={(e) => { if (state === "busy") e.preventDefault(); }}
      onMouseDown={(e) => { down.current = e.target === box.current; }} onClick={(e) => { if (e.target === box.current && down.current && performance.now() - born.current > 500 && state !== "busy") box.current?.close(); }}>
      <div className="pb-dialog-in">
        <button type="button" className="pb-x" aria-label="Close" onClick={() => { if (state !== "busy") box.current?.close(); }}>&times;</button>
        {state === "done" ? (
          <div>
            <h2 ref={doneH} tabIndex={-1} id="pb-send-h" className="pb-dh">{call ? "Saved." : "Got it. Now pick a time."}</h2>
            <p>{call ? how || "The plan is stored." : "Taha will have this plan open when you talk."}</p>
            {!call && <a className="pp-btn" href={`${site}/book-call/`} onClick={toCalendar}>See the calendar</a>}
          </div>
        ) : (
          <form onSubmit={send} noValidate>
            <h2 id="pb-send-h" className="pb-dh">{call ? "Save this plan" : "Your details, so Taha has this plan ready"}</h2>
            <div id="pb-send-d" className="pb-slip">
              <p><b>{nameOf(plan)}, {money(total(plan))} a month</b>{once > 0 && `, and ${money(once)} once for sending domains`}. Nothing is charged today.</p>
              <ul>{AREAS.filter((a) => plan[a.id]).map((a) => <li key={a.id}>{a.levels[plan[a.id]].row}</li>)}{ALWAYS.slice(0, 2).map((x) => <li key={x.id}>{x.row}</li>)}{kind !== KINDS[0] && (plan.email || plan.linkedin) ? <li>Written to: {kind.name.toLowerCase()}</li> : null}</ul>
            </div>
            <label className="pp-field">Name<input ref={nameI} className="pp-input" autoComplete="name" required aria-invalid={err.f === "name"} aria-describedby={err.f === "name" ? "pb-err" : undefined} maxLength={120} value={f.name} onChange={up("name")} /></label>
            <label className="pp-field">Work email<input ref={emailI} className="pp-input" type="email" autoComplete="email" required aria-invalid={err.f === "email"} aria-describedby={err.f === "email" ? "pb-err" : undefined} maxLength={200} value={f.email} onChange={up("email")} /></label>
            <label className="pp-field">Website (optional)<input className="pp-input" inputMode="url" autoComplete="url" maxLength={200} value={siteV} onChange={up("site")} /></label>
            <label className="pp-field">Anything we should know? (optional)<textarea className="pp-input" rows={2} maxLength={2000} value={f.note} onChange={up("note")} /></label>
            <input className="pb-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.hp} onChange={up("hp")} />
            <div className="pb-go">
            {err.t && <p id="pb-err" className="pp-err" role="alert">{err.t}{!err.f && !call && <> <a className="pp-link" href={`${site}/book-call/`} onClick={toCalendar}>Pick a time without it</a></>}</p>}
            <button type="submit" className="pp-btn" aria-disabled={state === "busy"}>{state === "busy" ? "Sending" : call ? "Save it" : "Send and pick a time"}</button>
            </div>
            {!call && <p className="pb-use">We use this to prepare your strategy call. <a className="pp-link" href={`${site}/book-call/`} onClick={toCalendar}>See the times first</a></p>}
          </form>
        )}
      </div>
    </dialog>
  );
}
