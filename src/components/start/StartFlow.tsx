"use client";

import { useEffect, useRef, useState } from "react";
import { FREE_BUILD } from "@/lib/offer";
import { START_API, START_CALENDLY, START_WEBHOOK, type StartSelection } from "./startQuery";
import "./start.css";

/**
 * The call popup: details first, then the calendar. The fields and both places they go to are unchanged since 2026-10-30
 * (our CRM and Slack record through the webhook, and the email copy through the start API). Only the look and the words
 * changed on 2026-12-30. Like the free build form, only bleedai.com sends: on a preview nothing leaves the page.
 */
const LIVE_HOSTS = ["bleedai.com", "www.bleedai.com"];
type Fields = { name: string; email: string; website: string; note: string; hp: string };

export default function StartFlow({ selection, page = "" }: { selection: StartSelection; page?: string }) {
  const [f, setF] = useState<Fields>({ name: "", email: "", website: "", note: "", hp: "" });
  const [step, setStep] = useState<"form" | "calendar">("form");
  const [sending, setSending] = useState(false);
  const [touched, setTouched] = useState(false);
  const [copySent, setCopySent] = useState(false);
  const head = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (step === "calendar") head.current?.focus();
  }, [step]);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement>) => setF((p) => ({ ...p, [k]: e.target.value }));
  const emailOk = /^\S+@\S+\.\S+$/.test(f.email.trim());
  const ready = f.name.trim() && emailOk && f.website.trim();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!ready || sending) return;
    setSending(true);
    const body = {
      mode: "book",
      name: f.name.trim(),
      email: f.email.trim(),
      website: f.website.trim(),
      note: f.note.trim(),
      sellsTo: "",
      selectionLabel: selection.label,
      lines: selection.lines,
      priceLabel: "",
      page,
      hp: f.hp,
    };
    if (LIVE_HOSTS.includes(window.location.hostname)) {
      const post = (url: string, data: unknown) =>
        fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data), signal: AbortSignal.timeout(12000), keepalive: true });
      post(START_WEBHOOK, { ...body, sells_to: "", route: "book", source: `bleedai.com${page}`, outcome: selection.outcome, package: selection.pkg, trial_slots: [], slots: "" }).catch(() => {});
      try {
        setCopySent((await post(START_API, body)).ok);
      } catch {
        setCopySent(false);
      }
    }
    setSending(false);
    setStep("calendar");
  };

  if (step === "calendar") {
    const a1 = [selection.label, f.note.trim()].filter(Boolean).join(". ");
    const src = `${START_CALENDLY}?embed_domain=bleedai.com&embed_type=Inline&hide_gdpr_banner=1&primary_color=c4161c&name=${encodeURIComponent(f.name.trim())}&email=${encodeURIComponent(f.email.trim())}&a1=${encodeURIComponent(a1)}`;
    return (
      <div>
        <h2 ref={head} tabIndex={-1} className="st-h outline-none">Now pick a time.</h2>
        <p className="pp-sub mt-2" style={{ fontSize: 16 }}>15 minutes with Taha.{copySent ? ` We sent a copy to ${f.email.trim()}.` : ""}</p>
        <iframe src={src} title="Pick a time" className="st-cal mt-4" />
      </div>
    );
  }

  const err = (show: boolean, msg: string) => (show ? <span className="pp-err">{msg}</span> : null);
  return (
    <form onSubmit={submit} noValidate>
      <h2 className="st-h">15 minutes with Taha.</h2>
      <p className="pp-sub mt-2" style={{ fontSize: 16 }}>Tell him who you are, so he has read your site before you talk. Then pick a time.</p>
      {selection.label && (
        <p className="pp-tag mt-4">
          About: {selection.label}
          {selection.lines.length > 1 && ` (${selection.lines.map((l) => l.name).join(", ")})`}
        </p>
      )}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="pp-field">Your name<input className="pp-input" value={f.name} onChange={set("name")} autoComplete="name" required aria-invalid={touched && !f.name.trim()} />{err(touched && !f.name.trim(), "Your name, please.")}</label>
        <label className="pp-field">Work email<input className="pp-input" type="email" value={f.email} onChange={set("email")} autoComplete="email" required aria-invalid={touched && !emailOk} />{err(touched && !emailOk, "An email we can reply to.")}</label>
        <label className="pp-field">Company website<input className="pp-input" value={f.website} onChange={set("website")} placeholder="yourcompany.com" autoComplete="url" required aria-invalid={touched && !f.website.trim()} />{err(touched && !f.website.trim(), "Your site, so he can read it first.")}</label>
        <label className="pp-field">Anything we should know? (optional)<input className="pp-input" value={f.note} onChange={set("note")} maxLength={600} /></label>
      </div>
      <input tabIndex={-1} autoComplete="off" value={f.hp} onChange={set("hp")} className="hidden" aria-hidden="true" />
      <button type="submit" className="pp-btn mt-6 w-full" aria-busy={sending}>{sending ? "Sending" : "See the times"}</button>
      <p className="pp-small mt-4 text-center">
        Rather see our work first? <a className="pp-link" href={FREE_BUILD.href}>{FREE_BUILD.label}</a>
      </p>
    </form>
  );
}
