"use client";

import { useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/paper";
import { BOOK } from "@/lib/slots";
import { FREE_BUILD_PAGE as C, readLink, siteName } from "@/lib/free-build";
import { PickArt, Piece } from "./BuildArt";
import t from "./Ticket.module.css";

// The free build form, drawn as a job ticket: the wide part is filled in, the stub shows the picked piece with the
// visitor's company on it, and after sending the stub is what stays.
// Only bleedai.com sends. On a preview or local host nothing leaves the page, so reviewers can click through.
const WEBHOOK = "https://bleedai.app.n8n.cloud/webhook/bleedai-trial";
const LIVE_HOSTS = ["bleedai.com", "www.bleedai.com"];

type F = { name: string; email: string; website: string; want: string; note: string; hp: string };

export default function FreeBuildForm({ page = "" }: { page?: string }) {
  const [f, setF] = useState<F>({ name: "", email: "", website: "", want: "", note: "", hp: "" });
  const [state, setState] = useState<"form" | "sending" | "done">("form");
  const [preview, setPreview] = useState(false);
  const [up, setUp] = useState(false); // the button wakes up with the script, a press before that would only reload the page
  const [touched, setTouched] = useState(false);
  const [failed, setFailed] = useState(false);
  const [from, setFrom] = useState({ company: "", outbound: false });
  const doneRef = useRef<HTMLHeadingElement>(null);
  // Set at once, before the next redraw, so a fast second click cannot send twice.
  const busy = useRef(false);

  // The confirmation is shorter than the form it replaces, so it can land above the screen: bring it into view and focus it.
  useEffect(() => {
    if (state !== "done" || !doneRef.current) return;
    doneRef.current.scrollIntoView({ block: "center", behavior: "smooth" });
    doneRef.current.focus({ preventScroll: true });
  }, [state]);

  // A link can bring a company name and a choice. Anything already typed wins.
  useEffect(() => {
    setUp(true);
    const l = readLink(window.location.search);
    setFrom({ company: l.company, outbound: l.outbound });
    setF((p) => ({ ...p, want: p.want || l.want, note: p.note || l.note }));
  }, []);

  const set = (k: keyof F) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));
  const emailOk = /^\S+@\S+\.\S+$/.test(f.email.trim());
  const siteOk = /^[^\s@]+\.[^\s@]{2,}$/.test(f.website.trim());
  const ready = f.name.trim() && emailOk && siteOk && f.want;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!ready) document.getElementById(!f.want ? "fb-want-0" : !siteOk ? "fb-website" : !f.name.trim() ? "fb-name" : "fb-email")?.focus();
    if (!ready || state === "sending" || busy.current) return;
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
    busy.current = true;
    setState("sending");
    const live = LIVE_HOSTS.includes(window.location.hostname);
    if (live) {
      try {
        const stop = new AbortController(), limit = setTimeout(() => stop.abort(), 12000); // no answer counts as not sent
        const r = await fetch(WEBHOOK, {
          signal: stop.signal,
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
        }).finally(() => clearTimeout(limit));
        if (!r.ok) throw new Error(`webhook ${r.status}`);
      } catch {
        // A network failure or a server error means nothing arrived: keep the form and let them send again.
        busy.current = false;
        setState("form");
        setFailed(true);
        return;
      }
    } else {
      setPreview(true);
    }
    setState("done");
  };

  const picked = C.wants.indexOf(f.want);
  const company = from.company || siteName(f.website);
  const size = company.length > 34 ? t.small : company.length > 20 ? t.mid : "";
  const piece = picked < 0
    ? <div className={t.blank}><div className={t.ghost} aria-hidden="true"><Piece i={0} company={company} name={f.name.trim()} /></div><p>Pick a piece and it lands here, with your name on it.</p></div>
    : <div key={picked} className={t.laid}><Piece i={picked} company={company} name={f.name.trim()} /></div>;

  if (state === "done") {
    return (
      <div className={`${t.ticket} ${t.done}`}>
        <div className={t.after}>
          <h3 ref={doneRef} tabIndex={-1} className="pp-h2 outline-none">{C.doneTitle}</h3>
          <p className="pp-sub mt-4">{C.doneBody}</p>
          <p className="mt-4 text-[17px]">We write to <b className={t.wrap}>{f.email.trim()}</b>. Not right? <button type="button" className="pp-link" onClick={() => { busy.current = false; setPreview(false); setState("form"); requestAnimationFrame(() => document.getElementById("fb-email")?.focus()); }}>Change it and send again</button></p>
          {preview && <p className={t.preview}>Preview site: nothing was sent. On bleedai.com this goes to the team.</p>}
          <p className="mt-7 text-[16.5px]"><a href={BOOK.href} className="pp-link">{C.doneCall}</a></p>
        </div>
        <div className={`${t.stubShadow} ${t.torn}`}>
          <div className={t.stub}>
            <p className={t.stubFor}>First build for <b className={t.wrap}>{company}</b></p>
            {piece}
            <span className={t.sent} aria-hidden="true">Sent</span>
          </div>
        </div>
      </div>
    );
  }

  const err = (id: string, show: boolean, msg: string) => (show ? <span id={id} className="pp-err" aria-hidden={id !== "fb-want-e" || undefined}>{msg}</span> : null);
  const miss = { want: touched && !f.want, site: touched && !siteOk, name: touched && !f.name.trim(), email: touched && !emailOk };
  const gaps = [miss.want && "what we build", miss.site && (f.website.trim() ? "a working website address" : "your website"), miss.name && "your name", miss.email && (f.email.trim() ? "a working email" : "your email")].filter(Boolean) as string[];

  return (
    <form id="ticket" onSubmit={submit} noValidate className={t.ticket} aria-label="Get your first build free">
      <span className={t.notch} aria-hidden="true" /><span className={t.notch} aria-hidden="true" />
      <div className={t.mainShadow}>
        <div className={t.main}>
          <span className={t.hole} aria-hidden="true" />
          <p className={t.head}>First build for <span className={`${t.who} ${company ? size : t.empty}`}>{company || "your company"}</span></p>

          {from.outbound && (
            <p className={t.slip}><span className="pp-tape is-left" aria-hidden="true" /><b>Email outbound opens in small groups.</b> Send this ticket and you are on the list for the next one. Your free build comes either way.</p>
          )}

          <fieldset className={t.set} aria-describedby={miss.want ? "fb-want-e" : undefined}>
            <legend>{C.fields.want}</legend>
            {err("fb-want-e", miss.want, "Pick one. If you're not sure, pick the last one.")}
            <div className={t.picks}>
              {C.wants.map((w, i) => (
                <label key={w} className={`${t.pick} ${f.want === w ? t.on : ""}`}>
                  <input type="radio" id={`fb-want-${i}`} name="want" value={w} checked={f.want === w} onChange={set("want")} className="sr-only" />
                  <span className={t.art}><PickArt i={i} /></span>
                  <span className={t.words}>
                    <span className={t.box} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3.500 12.500C6.500 14.500 8.500 17 10 20C12.500 13 16.500 7 22.500 2.500" /></svg></span>
                    <span>{w}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className={t.fields}>
            <label className={`pp-field ${t.wide}`} htmlFor="fb-website">
              {C.fields.website}
              <input id="fb-website" className="pp-input" value={f.website} onChange={set("website")} placeholder="yourcompany.com" autoComplete="url" inputMode="url" autoCapitalize="none" spellCheck={false} required aria-invalid={miss.site} aria-describedby={miss.site ? "fb-website-e" : undefined} />
              {err("fb-website-e", miss.site, f.website.trim() ? "Your site address, like yourcompany.com." : "Your site, so we can read it first.")}
            </label>
            <label className="pp-field" htmlFor="fb-name">
              {C.fields.name}
              <input id="fb-name" className="pp-input" value={f.name} onChange={set("name")} autoComplete="name" required aria-invalid={miss.name} aria-describedby={miss.name ? "fb-name-e" : undefined} />
              {err("fb-name-e", miss.name, "Your name, please.")}
            </label>
            <label className="pp-field" htmlFor="fb-email">
              {C.fields.email}
              <input id="fb-email" className="pp-input" type="email" value={f.email} onChange={set("email")} autoComplete="email" required aria-invalid={miss.email} aria-describedby={miss.email ? "fb-email-e" : undefined} />
              {err("fb-email-e", miss.email, "An email we can reply to.")}
            </label>
            <label className={`pp-field ${t.wide}`} htmlFor="fb-note">
              {C.fields.note}
              <textarea id="fb-note" className={`pp-input ${t.note}`} value={f.note} onChange={set("note")} maxLength={1200} rows={3} />
            </label>
          </div>
          <input type="text" tabIndex={-1} autoComplete="off" value={f.hp} onChange={set("hp")} className="hidden" aria-hidden="true" />
        </div>
      </div>

      <div className={t.stubShadow}>
        <div className={t.stub}>
          <div className={t.stick}>
            <div className={t.spot}>{piece}</div>
            <dl className={t.facts}>
              <div><dt>You get</dt><dd>One finished piece</dd></div>
              <div><dt>You pay</dt><dd>Nothing</dd></div>
              <div><dt>We reply</dt><dd>Within one working day</dd></div>
            </dl>
            {failed && (
              <p role="alert" className={t.failed}>
                That did not reach us. Check your connection and press send again, or <a className="pp-link" href="/book-call/">book 15 minutes with Taha</a> or email <a className="pp-link" href="mailto:contact@bleedai.com?subject=Free%20build">contact@bleedai.com</a>. Everything you typed is still here.
              </p>
            )}
            {gaps.length > 0 && <p className={t.gaps}>Still missing: {gaps.join(", ")}.</p>}
            <button type="submit" id="fb-send" className={`pp-btn ${t.send}`} disabled={!up || state === "sending"}>
              {state === "sending" ? C.sending : C.submit} <Arrow />
            </button>
            <noscript><style>{"#fb-send{display:none}"}</style><p className={t.gaps}>This form needs JavaScript. Without it, email contact@bleedai.com with your website and what you want built.</p></noscript>
            <p className={t.fine}>{C.replyLine} {C.privacy}</p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/bleed-ai-logo-ink.svg" alt="" width={104} height={38} className={t.maker} />
        </div>
      </div>
    </form>
  );
}
