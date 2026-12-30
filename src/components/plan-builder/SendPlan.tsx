"use client";

import { useEffect, useRef, useState } from "react";
import Ic from "./icons";
import { bookHref, keepWho } from "./booked";
import { ALWAYS, AREAS, KINDS, encode, money, onceOf, nameOf, total, type Plan } from "./math";

/** Where a plan is saved: the small functions on services.bleedai.com (campaign-master apps/services-page/api). */
const API = process.env.NEXT_PUBLIC_PLAN_API || "https://services.bleedai.com/api";

export type Form = { name: string; email: string; site: string; note: string; hp: string };
/** The site opens its own booking window on every link to /book-call/. From inside this window that one would open behind it and the press would look dead, so these links go to the calendar page itself. */
const toCalendar = (e: React.MouseEvent<HTMLAnchorElement>) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); location.assign(e.currentTarget.href); };
type Err = { name?: string; email?: string; all?: string };
const NAME = "Please add your name.", MAIL = "That email looks incomplete. It should look like name@company.com.";

/** Saves the plan with a name and email, then goes straight to the calendar page with the plan (booked.tsx). What they typed lives in the parent, so closing loses nothing. */
export default function SendPlan({ site, call, goal, plan, who, was, form: f, setForm, company, slug, sent, onSent, onClose }: { site: string; call: boolean; goal: string; plan: Plan; who: string; was: number; form: Form; setForm: (f: Form) => void; company: string; slug: string; sent: boolean; onSent: () => void; onClose: () => void }) {
  const box = useRef<HTMLDialogElement>(null), nameI = useRef<HTMLInputElement>(null), emailI = useRef<HTMLInputElement>(null), doneH = useRef<HTMLHeadingElement>(null), down = useRef(false), born = useRef(0), going = useRef(false);   // going = one save at a time, however fast the presses come
  const [state, setState] = useState<"form" | "busy" | "done">(sent ? "done" : "form");
  const [err, setErr] = useState<Err>({});
  const [how, setHow] = useState("");   // on a call: what really happened to the plan
  useEffect(() => { const d = box.current; if (d && !d.open) { d.showModal(); born.current = performance.now(); (nameI.current ?? doneH.current)?.focus(); } }, []);
  useEffect(() => { if (state === "done") doneH.current?.focus(); }, [state]);
  const up = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setForm({ ...f, [k]: e.target.value }); setErr((x) => ({ ...x, [k]: undefined, all: undefined })); };
  const kind = KINDS.find((k) => k.id === who) ?? KINDS[0], once = onceOf(plan), calendar = bookHref(site, goal, plan);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (going.current) return;
    const bad: Err = { ...(!f.name.trim() && { name: NAME }), ...(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim()) && { email: MAIL }) };
    if (bad.name || bad.email) { setErr(bad); (bad.name ? nameI : emailI).current?.focus(); return; }
    going.current = true; setState("busy"); setErr({});
    const c = new AbortController(), cut = setTimeout(() => c.abort(), 25000);
    let status = 0;
    try {
      const r = await fetch(`${API}/plan`, { method: "POST", headers: { "Content-Type": "application/json" }, signal: c.signal, body: JSON.stringify({ name: f.name, email: f.email, site: f.site, note: f.note, website: f.hp, company, for: slug, goal, plan: encode(plan), who: kind.id, was: was || undefined, shown: total(plan), mode: call ? "call" : "alone", test: new URLSearchParams(location.search).get("test") === "1" }) });
      status = r.status;
      const j = await r.json().catch(() => ({}));
      if (!r.ok || j.ok !== true) throw new Error();
      setHow(j.stored === false ? "The mail reached the team, but the plan was not stored. Copy the link to keep it." : j.mailed === false ? "Saved. The mail did not go out, so copy the link too." : "The plan is stored and in Taha's inbox.");
      setState("done"); onSent();
      if (!call) { keepWho(f.name.trim(), f.email.trim()); location.assign(calendar); }
    } catch {
      setState("form");   // always our own words: a server's own sentence is never shown
      setErr({ all: status === 429 ? "You've sent a few plans already. Pick a time now, and we'll go through them together." : "That didn't send. Your plan is still here, so try again in a moment." });
    } finally { clearTimeout(cut); going.current = false; }
  };
  const field = (k: "name" | "email") => ({ required: true, "aria-invalid": !!err[k], "aria-describedby": err[k] ? `pb-err-${k}` : undefined, value: f[k], onChange: up(k) });
  const why = (k: "name" | "email") => err[k] && <span id={`pb-err-${k}`} className="pp-err" role="alert">{err[k]}</span>;
  return (
    <dialog ref={box} className="pb-dialog" aria-labelledby="pb-send-h" aria-describedby={state === "done" ? undefined : "pb-send-d"} onClose={onClose} onCancel={(e) => { if (state === "busy") e.preventDefault(); }}
      onMouseDown={(e) => { down.current = e.target === box.current; }} onClick={(e) => { if (e.target === box.current && down.current && performance.now() - born.current > 500 && state !== "busy") box.current?.close(); }}>
      <div className="pb-dialog-in">
        <button type="button" className="pb-x" aria-label="Close" onClick={() => { if (state !== "busy") box.current?.close(); }}>&times;</button>
        <p className="pb-sr" role="status">{state === "busy" ? "Sending your plan" : ""}</p>
        {state === "done" ? (
          <div>
            <h2 ref={doneH} tabIndex={-1} id="pb-send-h" className="pb-dh">{call ? "Saved." : "Taha has your plan."}</h2>
            {call ? <p>{how || "The plan is stored."}</p> : <a className="pp-btn" href={calendar} onClick={toCalendar}>Pick a time</a>}
          </div>
        ) : (
          <form onSubmit={send} noValidate>
            <h2 id="pb-send-h" className="pb-dh">{call ? "Save this plan" : "Two details, then pick a time"}</h2>
            {!call && <p className="pb-lead">Taha reads your plan before you talk. Nothing is charged.</p>}
            <div id="pb-send-d" className="pb-slip">
              <p><b>{nameOf(plan)}, {money(total(plan))} a month</b>{once > 0 && `, plus ${money(once)} once for sending domains`}</p>
              <ul>{[...ALWAYS.slice(0, 2), ...AREAS.filter((a) => plan[a.id]).map((a) => ({ id: a.id, row: a.levels[plan[a.id]].row }))].map((x) => <li key={x.id}><Ic id={x.id} />{x.row}</li>)}{kind !== KINDS[0] && (plan.email || plan.linkedin) ? <li><Ic id={kind.id} />Written to: {kind.name.toLowerCase()}</li> : null}</ul>
            </div>
            <div className="pp-field"><label htmlFor="pb-name">Name</label><input id="pb-name" ref={nameI} className="pp-input" autoComplete="name" maxLength={120} {...field("name")} />{why("name")}</div>
            <div className="pp-field"><label htmlFor="pb-email">Work email</label><input id="pb-email" ref={emailI} className="pp-input" type="email" autoComplete="email" maxLength={200} {...field("email")} />{why("email")}</div>
            <label className="pp-field">Website (optional)<input className="pp-input" inputMode="url" autoComplete="url" maxLength={200} value={f.site} onChange={up("site")} /></label>
            <label className="pp-field">Anything we should know? (optional)<textarea className="pp-input" rows={2} maxLength={2000} value={f.note} onChange={up("note")} /></label>
            <input className="pb-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.hp} onChange={up("hp")} />
            <div className="pb-go">
            {err.all && <p className="pp-err" role="alert">{err.all}{!call && <> <a className="pp-link" href={calendar} onClick={(e) => { keepWho(f.name.trim(), f.email.trim()); toCalendar(e); }}>Pick a time without it</a></>}</p>}
            <button type="submit" className="pp-btn" aria-disabled={state === "busy"}>{state === "busy" ? "Sending" : call ? "Save it" : "Send and pick a time"}</button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
