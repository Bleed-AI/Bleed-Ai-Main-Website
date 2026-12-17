"use client";

import { useEffect, useRef, useState } from "react";
import { BOOK } from "@/lib/slots";
import { FREE_BUILD_PAGE as C } from "@/lib/free-build";

// The free build door (Taha 2026-12-16, DECISIONS #18 #33): who you are, your site, what you want built.
// It records the ask in our CRM and Slack through the site's existing start webhook (route "free_build").
// No automatic email goes to the visitor: a person on the team writes back (the old start API sent a
// "plan" or "trial" email, which is wrong for this offer).
// Only bleedai.com sends. On a preview or local host nothing leaves the page, so reviewers can click through.
const WEBHOOK = "https://bleedai.app.n8n.cloud/webhook/bleedai-trial";
const LIVE_HOSTS = ["bleedai.com", "www.bleedai.com"];

type F = { name: string; email: string; website: string; want: string; note: string; hp: string };

export default function FreeBuildForm({ page = "", compact = false }: { page?: string; compact?: boolean }) {
  const [f, setF] = useState<F>({ name: "", email: "", website: "", want: "", note: "", hp: "" });
  const [state, setState] = useState<"form" | "sending" | "done">("form");
  const [preview, setPreview] = useState(false);
  const [touched, setTouched] = useState(false);
  const [failed, setFailed] = useState(false);
  const doneRef = useRef<HTMLHeadingElement>(null);

  // On a phone the confirmation is shorter than the form it replaces, so it can land above the screen: bring it into view and focus it.
  useEffect(() => {
    if (state !== "done" || !doneRef.current) return;
    doneRef.current.scrollIntoView({ block: "center", behavior: "smooth" });
    doneRef.current.focus({ preventScroll: true });
  }, [state]);

  const set = (k: keyof F) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));
  const emailOk = /^\S+@\S+\.\S+$/.test(f.email.trim());
  const ready = f.name.trim() && emailOk && f.website.trim() && f.want;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!ready || state === "sending") return;
    if (f.hp) {
      setState("done");
      return;
    }
    setFailed(false);
    // Offline: keep everything they typed and say so, never a fake "done".
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      setFailed(true);
      return;
    }
    setState("sending");
    const live = LIVE_HOSTS.includes(window.location.hostname);
    if (live) {
      try {
        const r = await fetch(WEBHOOK, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            route: "free_build",
            mode: "free_build",
            name: f.name.trim(),
            email: f.email.trim(),
            website: f.website.trim(),
            build_wanted: f.want,
            note: f.note.trim(),
            selectionLabel: `Free build: ${f.want}`,
            source: `bleedai.com${page || window.location.pathname}`,
          }),
        });
        if (!r.ok) throw new Error(`webhook ${r.status}`);
      } catch {
        // A network failure or a server error means nothing arrived: keep the form and let them send again.
        setState("form");
        setFailed(true);
        return;
      }
    } else {
      setPreview(true);
    }
    setState("done");
  };

  if (state === "done") {
    return (
      <div className="rounded-2xl border border-[#1f1f30] bg-[linear-gradient(165deg,#141420,#0b0b14)] p-6 sm:p-8" role="status">
        <img src="/images/penn/face-celebrating.webp" alt="" width={64} height={64} className="mb-4 h-16 w-16 rounded-full" />
        <h3 ref={doneRef} tabIndex={-1} className="font-display m-0 text-[24px] font-bold text-white outline-none">{C.doneTitle}</h3>
        <p className="mb-0 mt-3 text-[15.5px] leading-relaxed text-[#c3c8dc]">{C.doneBody}</p>
        {preview && (
          <p className="mb-0 mt-3 rounded-xl bg-white/5 px-4 py-3 text-[14px] text-[#9099b8]">
            Preview site: nothing was sent. On bleedai.com this goes to the team.
          </p>
        )}
        <a href={BOOK.href} className="mt-5 inline-block text-[15px] font-semibold text-white underline decoration-[#ff5a52]/60 underline-offset-4 hover:decoration-[#ff5a52]">
          {C.doneCall}
        </a>
      </div>
    );
  }

  const field = "mt-2 w-full rounded-xl border border-[#2a2a3e] bg-[#0d0d16] px-4 py-3.5 text-[16px] text-white outline-none transition-colors placeholder:text-[#5d6280] focus:border-[#ff5a52]";
  const lab = "block text-[15px] font-medium text-white";
  const err = (show: boolean, msg: string) => (show ? <span className="mt-1.5 block text-[14px] text-[#ff6b67]">{msg}</span> : null);

  return (
    <form onSubmit={submit} noValidate className={`rounded-2xl border border-[#1f1f30] bg-[linear-gradient(165deg,#141420,#0b0b14)] ${compact ? "p-5 sm:p-6" : "p-6 sm:p-8"}`} aria-label="Get your first build free">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={lab}>
          {C.fields.name}
          <input className={field} value={f.name} onChange={set("name")} autoComplete="name" required aria-invalid={touched && !f.name.trim()} />
          {err(touched && !f.name.trim(), "Your name, please.")}
        </label>
        <label className={lab}>
          {C.fields.email}
          <input className={field} type="email" value={f.email} onChange={set("email")} autoComplete="email" required aria-invalid={touched && !emailOk} />
          {err(touched && !emailOk, "An email we can reply to.")}
        </label>
      </div>
      <label className={`${lab} mt-5`}>
        {C.fields.website}
        <input className={field} value={f.website} onChange={set("website")} placeholder="yourcompany.com" autoComplete="url" required aria-invalid={touched && !f.website.trim()} />
        {err(touched && !f.website.trim(), "Your site, so we can read it first.")}
      </label>
      <fieldset className="mt-5 border-0 p-0">
        <legend className={lab}>{C.fields.want}</legend>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {C.wants.map((w) => (
            <label
              key={w}
              className={`flex min-h-[48px] cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 text-[15px] leading-snug transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#1f6feb] ${
                f.want === w ? "border-[#ff5a52] bg-[#B1130F]/15 text-white" : "border-[#2a2a3e] text-[#c3c8dc] hover:border-[#4a4f68]"
              }`}
            >
              <input type="radio" name="want" value={w} checked={f.want === w} onChange={set("want")} className="peer sr-only" />
              <span
                aria-hidden="true"
                className={`mt-[3px] flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border-[1.5px] ${f.want === w ? "border-[#ff5a52]" : "border-[#4a4f68] bg-[#0d0d16]"}`}
              >
                {f.want === w && <span className="h-2 w-2 rounded-full bg-[#ff5a52]" />}
              </span>
              <span>{w}</span>
            </label>
          ))}
        </div>
        {err(touched && !f.want, "Pick one. If you're not sure, pick the last one.")}
      </fieldset>
      <label className={`${lab} mt-5`}>
        {C.fields.note}
        <textarea className={`${field} min-h-[96px] resize-y`} value={f.note} onChange={set("note")} maxLength={1200} />
      </label>
      <input type="text" tabIndex={-1} autoComplete="off" value={f.hp} onChange={set("hp")} className="hidden" aria-hidden="true" />
      {failed && (
        <p role="alert" className="mb-0 mt-6 rounded-xl bg-[#B1130F]/15 px-4 py-3 text-[15px] text-[#ffb3b0]">
          That did not reach us. Check your connection and press send again, or book 15 minutes with Taha instead. Everything you typed is still here.
        </p>
      )}
      <p className="mb-0 mt-6 text-[15px] text-[#c3c8dc]">{C.replyLine}</p>
      <button type="submit" className="btn-red mt-4 inline-flex w-full items-center justify-center gap-2 disabled:opacity-60 sm:w-auto" disabled={state === "sending"}>
        {state === "sending" ? C.sending : C.submit} <span aria-hidden="true">&rarr;</span>
      </button>
      <p className="mb-0 mt-4 text-[13.5px] text-[#7d84a3]">{C.privacy}</p>
    </form>
  );
}
