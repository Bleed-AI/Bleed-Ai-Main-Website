"use client";

import { useEffect, useRef, useState } from "react";
import { BUILDS, FREE_BUILD_PAGE as C, INBOUND_KINDS, buildById, readFreeBuild, typedAsNote, type BuildId, type InboundKind } from "@/lib/free-build";
import Example from "./Examples";
import ForYou from "./ForYou";
import "./free-build.css";

// The free build door (Taha 2026-12-16, DECISIONS #18 #33): who you are, your site, what you want built.
// It records the ask in our CRM and Slack through the site's existing start webhook (route "free_build").
// No automatic email goes to the visitor: a person on the team writes back (the old start API sent a
// "plan" or "trial" email, which is wrong for this offer).
// Only bleedai.com sends. On a preview or local host nothing leaves the page, so reviewers can click through.
// 2026-12-30: the choice moved to the top and shows a finished piece for each; the fields, the webhook and the shape of what
// it sends are unchanged. Other pages open it with freeBuildHref() (src/lib/free-build.ts).
const WEBHOOK = "https://bleedai.app.n8n.cloud/webhook/bleedai-trial";
const LIVE_HOSTS = ["bleedai.com", "www.bleedai.com"];

type F = { name: string; email: string; website: string; note: string; hp: string };

export default function FreeBuildForm({ page = "" }: { page?: string }) {
  const [want, setWant] = useState<BuildId>("any");
  /** Which inbound piece. Null until the visitor (or the link) says so. */
  const [kind, setKind] = useState<InboundKind | null>(null);
  /** What they typed on the page they came from. */
  const [typed, setTyped] = useState("");
  const [f, setF] = useState<F>({ name: "", email: "", website: "", note: "", hp: "" });
  const [state, setState] = useState<"form" | "sending" | "done">("form");
  const [preview, setPreview] = useState(false);
  const [touched, setTouched] = useState(false);
  const [failed, setFailed] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  // Opened from another page: take the choice and the typed question, then clean the address so the question stays here.
  useEffect(() => {
    const r = readFreeBuild(window.location.search, window.location.hash, (window as { __fbTyped?: string }).__fbTyped);
    // A choice pressed before the page was ready is on the radio but not in here yet.
    const early = form.current?.querySelector<HTMLInputElement>('input[name="want"]:checked')?.value as BuildId | undefined;
    if (early && early !== "any") setWant(early);
    else if (r.id) setWant(r.id);
    if (r.kind) setKind(r.kind);
    // The homepage's last section asks for the website; it waits here so nobody types it twice.
    try { const site = sessionStorage.getItem("fb-site"); if (site) { sessionStorage.removeItem("fb-site"); setF((p) => (p.website ? p : { ...p, website: site.slice(0, 200) })); } } catch {}
    if (!r.typed) return;
    setTyped(r.typed);
    setF((p) => (p.note ? p : { ...p, note: typedAsNote(r.id, r.typed).slice(0, 1200) }));
    // The script in the page head has usually done this already, before analytics looked.
    const u = new URL(window.location.href);
    u.hash = "";
    for (const k of ["q", "note"]) u.searchParams.delete(k);
    window.history.replaceState(window.history.state, "", u.pathname + u.search);
  }, []);

  // On a phone the confirmation is shorter than the form it replaces, so it can land above the screen: bring it into view and focus it.
  useEffect(() => {
    if (state !== "done" || !doneRef.current) return;
    doneRef.current.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    doneRef.current.focus({ preventScroll: true });
  }, [state]);

  const set = (k: keyof F) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF((p) => ({ ...p, [k]: e.target.value }));
  const emailOk = /^\S+@\S+\.\S+$/.test(f.email.trim());
  const ready = f.name.trim() && emailOk && f.website.trim();
  const base = buildById(want);
  const exact = want === "inbound" ? INBOUND_KINDS.find((k) => k.id === kind) : undefined;
  const picked = exact ? { ...base, name: exact.name, want: exact.want, line: exact.want.slice(exact.name.length).trim() } : base;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (state === "sending") return;
    if (!ready) {
      const bad = !f.website.trim() ? "website" : !f.name.trim() ? "name" : "email";
      (e.currentTarget as HTMLFormElement).querySelector<HTMLInputElement>(`[name="${bad}"]`)?.focus();
      return;
    }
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
            build_wanted: picked.want,
            note: f.note.trim(),
            selectionLabel: `Free build: ${picked.want}`,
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

  const err = (show: boolean, msg: string) => (show ? <span className="pp-err">{msg}</span> : null);
  const place = (i: number) => ({ "--o": i }) as React.CSSProperties;
  const at = BUILDS.findIndex((b) => b.id === want);

  // One flat grid: on a laptop the words are the left column and the finished piece stands beside them, on a phone the
  // finished piece opens right under the choice that was pressed (see --o in free-build.css).
  return (
    <form ref={form} onSubmit={submit} noValidate className={`fb ${state === "done" ? "is-done" : ""}`} aria-label="Get your first build free">
      {state === "done" ? (
        <div className="fb-end pp-sheet" role="status">
          <svg className="fb-done" viewBox="0 0 44 44" aria-hidden="true"><path d="M8 23 C 13 27, 16 31, 18 35 C 24 24, 30 15, 37 9" /></svg>
          <h2 ref={doneRef} tabIndex={-1} className="fb-h outline-none">{C.doneTitle}</h2>
          <p className="mt-3 text-[16.5px] leading-[1.6] text-[#55555F]">{C.doneBody}{C.fit} {C.doneNo}</p>
          {preview && <p className="fb-alert">Preview site: nothing was sent. On bleedai.com this goes to the team.</p>}
          <p className="mt-5"><a href="/book-call/" data-direct="" className="pp-link">{C.doneCall}</a></p>
        </div>
      ) : (
        <>
          <label className="fb-site" style={place(0)}>
            {C.fields.website}
            <input className="pp-input" name="website" value={f.website} onChange={set("website")} placeholder="yourcompany.com" inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} maxLength={200} required aria-invalid={touched && !f.website.trim()} />
            {err(touched && !f.website.trim(), "Your site, so we can read it first.")}
          </label>
          <p id="fb-want" className="fb-q" style={place(1)}>{C.fields.want}</p>
          {BUILDS.map((b, i) => (
            <label key={b.id} className={`fb-tab ${want === b.id ? "is-on" : ""}`} style={place(2 + i * 2)}>
              <input type="radio" name="want" value={b.id} checked={want === b.id} onChange={() => setWant(b.id)} className="sr-only" aria-describedby="fb-want" />
              <b>{b.name}</b>
              <span>{b.line}</span>
            </label>
          ))}
          <div className="fb-rest" style={place(40)}>
            <div className="fb-two">
              <label className="pp-field">
                {C.fields.name}
                <input className="pp-input" name="name" value={f.name} onChange={set("name")} autoComplete="name" maxLength={120} required aria-invalid={touched && !f.name.trim()} />
                {err(touched && !f.name.trim(), "Your name, please.")}
              </label>
              <label className="pp-field">
                {C.fields.email}
                <input className="pp-input" name="email" type="email" value={f.email} onChange={set("email")} autoComplete="email" maxLength={200} required aria-invalid={touched && !emailOk} />
                {err(touched && !emailOk, "An email we can reply to.")}
              </label>
            </div>
            <label className="pp-field">
              {C.fields.note}
              <textarea className="pp-input min-h-[76px] resize-y" name="note" value={f.note} onChange={set("note")} maxLength={1200} />
            </label>
            <input type="text" tabIndex={-1} autoComplete="off" value={f.hp} onChange={set("hp")} className="hidden" aria-hidden="true" />
            {failed && (
              <p role="alert" className="fb-alert">
                That did not reach us. Check your connection and press send again, or book 15 minutes with Taha instead. Everything you typed is still here.
              </p>
            )}
            <button type="submit" className="pp-btn w-full" disabled={state === "sending"}>{state === "sending" ? C.sending : C.submit}</button>
            <p className="fb-fit">{C.fit}</p>
            <ol className="fb-then" aria-label="What happens after you send it">{C.after.map((x) => <li key={x}>{x}</li>)}</ol>
            <p className="pp-small">{C.privacy} <a className="pp-link" href="/privacy-policy/">Privacy policy</a></p>
          </div>
          <div className={`fb-stage ${want === "any" ? "is-open" : ""}`} style={place(3 + at * 2)}>
            <ForYou site={f.website} />
            <div className="fb-piece" key={want} aria-live="off">
              <Example id={want} typed={typed} hold={!!f.website} kind={kind} onKind={setKind} onPick={setWant} />
            </div>
          </div>
        </>
      )}
    </form>
  );
}
