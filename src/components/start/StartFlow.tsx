"use client";

import { useEffect, useRef, useState } from "react";
import { START_API, START_CALENDLY, START_WEBHOOK, isLiveSite, type StartSelection } from "./startQuery";

/**
 * Book a call: a few details, then the calendar. Both the visitor and the team get a copy by email. Used in the popup that
 * opens from any /book-call/ link and on the page itself. If the copy cannot be sent the calendar still opens.
 */
type Fields = { name: string; email: string; website: string; note: string; hp: string };
/** Kept while the page is open, so closing the sheet by accident loses nothing and nobody sends twice. */
let kept: { f: Fields; step: "form" | "calendar" } = { f: { name: "", email: "", website: "", note: "", hp: "" }, step: "form" };
const mail = /\S+@\S+\.\S+/;

export default function StartFlow({ selection, page = "" }: { selection: StartSelection; page?: string }) {
  const [f, setF] = useState<Fields>(kept.f);
  const [step, setStep] = useState<"form" | "calendar">(kept.step);
  useEffect(() => { kept = { f, step }; }, [f, step]);
  const [sending, setSending] = useState(false);
  const once = useRef(false); // a fast double click must not send twice
  const [copied, setCopied] = useState(true);
  const [errs, setErrs] = useState<Partial<Record<keyof Fields, string>>>({});
  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement>) => { setF((p) => ({ ...p, [k]: e.target.value })); if (errs[k]) setErrs((p) => ({ ...p, [k]: undefined })); };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (once.current) return;
    const bad: typeof errs = {};
    if (!f.name.trim()) bad.name = "Tell us your name.";
    if (!mail.test(f.email)) bad.email = "This needs a full email address.";
    if (!f.website.trim()) bad.website = "We read your site before the call.";
    setErrs(bad);
    const first = Object.keys(bad)[0];
    if (first) { (e.target as HTMLFormElement).querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus(); return; }
    once.current = true; setSending(true);
    if (!isLiveSite()) { setCopied(false); setSending(false); setStep("calendar"); return; }
    const body = { mode: "book", name: f.name.trim(), email: f.email.trim(), website: f.website.trim(), note: f.note.trim(), sellsTo: "", selectionLabel: selection.label, lines: selection.lines, priceLabel: "", page, hp: f.hp };
    fetch(START_WEBHOOK, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...body, sells_to: "", route: "book", source: `bleedai.com${page}`, outcome: selection.outcome, package: selection.pkg, trial_slots: [], slots: "" }) }).catch(() => {});
    try {
      const stop = new AbortController(), t = setTimeout(() => stop.abort(), 10000); // our copy can fail, the calendar still opens
      const r = await fetch(START_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: stop.signal }).finally(() => clearTimeout(t));
      if (!r.ok) setCopied(false);
    } catch { setCopied(false); }
    setSending(false); setStep("calendar");
  };

  if (step === "calendar") {
    const a1 = [selection.label, f.note.trim()].filter(Boolean).join(". ");
    const src = `${START_CALENDLY}?embed_domain=bleedai.com&embed_type=Inline&hide_gdpr_banner=1&primary_color=c4161c&name=${encodeURIComponent(f.name.trim())}&email=${encodeURIComponent(f.email.trim())}&a1=${encodeURIComponent(a1)}`;
    return (
      <div>
        <h2 className="pp-h2" style={{ fontSize: 28 }} tabIndex={-1} ref={(el) => el?.focus()}>Now pick a time.</h2>
        <p className="pp-sub mt-2" style={{ fontSize: 16 }}>15 minutes with Taha.{copied ? ` We sent a copy to ${f.email.trim()}.` : ""}</p>
        <div className="mt-5 overflow-hidden rounded-[6px] bg-white shadow-[inset_0_0_0_1px_#E4E0D7]"><iframe src={src} title="Pick a time" className="block h-[640px] w-full" /></div>
        <p className="mt-3 text-[15px] text-[#55555F]">Calendar not showing? <a className="pp-link" href={src.replace(/embed_domain=[^&]*&embed_type=Inline&/, "")} target="_blank" rel="noopener noreferrer">Open it in a new tab</a>.</p>
      </div>
    );
  }
  const field = (k: "name" | "email" | "website" | "note", label: string, more: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="pp-field">
      {label}
      <input className="pp-input" name={k} value={f[k]} onChange={set(k)} aria-invalid={!!errs[k]} aria-describedby={errs[k] ? `sf-${k}` : undefined} {...more} />
      {errs[k] && <span id={`sf-${k}`} className="pp-err">{errs[k]}</span>}
    </label>
  );
  return (
    <form onSubmit={submit} noValidate>
      <h2 className="pp-h2" style={{ fontSize: 28 }}>Book a call</h2>
      <p className="pp-sub mt-2" style={{ fontSize: 16 }}>15 minutes with Taha. Tell us where to look and we will have read it by then.</p>
      {selection.label && <p className="pp-tag mt-4">About: {selection.label}</p>}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {field("name", "Your name", { autoComplete: "name" })}
        {field("email", "Work email", { type: "email", autoComplete: "email", inputMode: "email" })}
        {field("website", "Company website", { placeholder: "yourcompany.com", autoComplete: "url", inputMode: "url" })}
        {field("note", "Anything we should know (optional)")}
      </div>
      <input tabIndex={-1} autoComplete="off" value={f.hp} onChange={set("hp")} className="hidden" aria-hidden="true" />
      <button type="submit" disabled={sending} className="pp-btn mt-6 w-full">{sending ? "Sending..." : "Next, pick a time"}</button>
      <p className="mt-5 text-center text-[15px] text-[#55555F]">Rather see some work first? <a className="pp-link" href="/free-build/">Get your first build free</a></p>
    </form>
  );
}
