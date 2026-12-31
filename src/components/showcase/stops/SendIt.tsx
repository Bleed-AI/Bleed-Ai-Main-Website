"use client";
/** Stop 6, and the way out of every state where the table could not be filled. Two fields, one button. */
import { useId, useRef, useState } from "react";
import type { BuildId } from "@/lib/free-build";
import type { Kind } from "../types";
import { KIND, MADE, ORDER, PRIVACY, PRIVACY_ONLY, PROMISE, type HandWhy } from "../words";
import { mailOk, sendBuild } from "../send";

const AFTER = ["A person reads your site and what you wrote.", "Within one working day we write to you: when it's ready, or that we're not the right team for it.", "When it's made, it lands in your inbox and you say what to change.", "If you like it, we ask for a short review. It's yours either way."];
export const EMPTY = { name: "", email: "", website: "", more: "", hp: "" };
export default function SendIt({ f, setF, host, name, hand, build, onBuild, note, page, sent, onSent, table, again }: {
  f: typeof EMPTY; setF: React.Dispatch<React.SetStateAction<typeof EMPTY>>; host: string; name: string; hand: HandWhy | null; build: BuildId; onBuild: (b: Kind) => void; note: string[]; page: string; sent: "" | "sent" | "preview"; onSent: (s: "sent" | "preview") => void;
  table: { sells: React.ReactNode; question?: string; line: string; piece: string; title: string }; again: () => void;
}) {
  const id = useId(), [tried, setTried] = useState(false), [state, setState] = useState<"" | "sending" | "failed">("");
  const lock = useRef(false), form = useRef<HTMLFormElement>(null);
  const needSite = !host && hand !== "none";
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF((p) => ({ ...p, [k]: e.target.value }));
  const site = hand === "none" ? "No website yet" : host || f.website.trim();
  const err = { website: needSite && !f.website.trim(), more: hand === "none" && !f.more.trim(), name: !f.name.trim(), email: !mailOk(f.email) };
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setTried(true);
    const wrong = (["website", "more", "name", "email"] as const).find((k) => err[k]);
    if (wrong) { form.current?.querySelector<HTMLElement>(`[name="${wrong}"]`)?.focus(); return; }
    if (lock.current) return;
    lock.current = true; setState("sending");
    const r = f.hp ? "preview" : await sendBuild({ name: f.name, email: f.email, website: site, build, note: [f.more.trim(), ...note], page });
    lock.current = false;
    if (r === "failed") { setState("failed"); return; }
    setState(""); onSent(r);
  };

  if (sent) return (
    <div className="sc-sheet sc-sent">
      <p className="sc-big">{build !== "any" && hand !== "not_served" ? `${MADE[build as Kind]}${host ? `, for ${name || host}` : ""}.` : "A person reads it next."}</p>
      <ol>{(hand === "not_served" ? AFTER.slice(0, 1).concat("Within one working day a person writes back and tells you if we can help.") : AFTER).map((x) => <li key={x}>{x}</li>)}</ol>
      {sent === "preview" && <p className="sc-bad is-calm">Preview site: nothing was sent. On bleedai.com this goes to the team.</p>}
      <p><a className="k-link" href="/pricing/">See what a month with us looks like</a> <button type="button" className="k-link" onClick={again}>Look at another website</button></p>
    </div>
  );

  const bad = (k: "website" | "more" | "name" | "email", t: string) => tried && err[k] ? <em id={`${id}-${k}`}>{t}</em> : null;
  const a11y = (k: "website" | "more" | "name" | "email") => ({ "aria-invalid": tried && err[k], "aria-describedby": tried && err[k] ? `${id}-${k}` : undefined });
  return (
    <div className={`sc-sheet sc-send ${hand ? "is-hand" : ""} ${hand === "not_served" ? "is-one" : ""}`}>
      <form ref={form} onSubmit={submit} noValidate aria-label="Where should we send it?">
        {hand && hand !== "not_served" && (
          <fieldset className="sc-chips"><legend>What should we make first?</legend>
            {ORDER.map((k) => <label key={k} className={build === k ? "is-on" : ""}><input type="radio" name="hand-build" checked={build === k} onChange={() => onBuild(k)} />{KIND[k].name}</label>)}
          </fieldset>
        )}
        {needSite && <label>Your website<input className="sc-field" name="website" value={f.website} onChange={set("website")} inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} maxLength={200} {...a11y("website")} />{bad("website", "Your site, so we can read it first.")}</label>}
        {hand === "none" && <label>What you sell, and to whom<textarea className="sc-field" name="more" rows={2} value={f.more} onChange={set("more")} maxLength={600} {...a11y("more")} />{bad("more", "One line is enough.")}</label>}
        <label>Your name<input className="sc-field" name="name" value={f.name} onChange={set("name")} autoComplete="name" maxLength={120} {...a11y("name")} />{bad("name", "Your name, please.")}</label>
        <label>Work email<input className="sc-field" name="email" type="email" value={f.email} onChange={set("email")} autoComplete="email" maxLength={200} {...a11y("email")} />{bad("email", "An email we can reply to.")}</label>
        {hand !== "none" && <details><summary>Anything we should know?</summary><textarea className="sc-field" name="more" aria-label="Anything we should know?" rows={3} value={f.more} onChange={set("more")} maxLength={600} /></details>}
        <input type="text" tabIndex={-1} autoComplete="off" name="company_fax" value={f.hp} onChange={set("hp")} className="hidden" aria-hidden="true" />
        {state === "failed" && <p role="alert" className="sc-bad">That didn&rsquo;t reach us. Check your connection and press it again. Everything you typed is still here.</p>}
        <button type="submit" className="k-btn" disabled={state === "sending"}>{state === "sending" ? "Sending" : hand === "not_served" ? "Send it to the team" : hand ? "Make mine, free" : "Finish mine, free"}</button>
        <div className="sc-who">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/taha-headshot.jpg" alt="" width={48} height={48} loading="lazy" />
          <p>{hand === "not_served" ? <><b>Taha Anwar&rsquo;s team reads it.</b> No card.</> : <><b>Taha Anwar&rsquo;s team makes it.</b> {hand ? "No card." : <>{PROMISE} It&rsquo;s yours to keep. If you like it, we ask for a short review. No card.</>}</>}</p>
        </div>
        <p className="k-cap">{hand === "not_served" ? PRIVACY_ONLY : PRIVACY} <a className="k-link" href="/privacy-policy/">Privacy policy</a></p>
      </form>
      {hand && hand !== "not_served" && <div className="sc-sum"><p className="sc-big">What happens then</p><ol>{AFTER.map((x) => <li key={x}>{x}</li>)}</ol></div>}
      {!hand && (
        <div className="sc-sum" aria-label="On the table so far">
          <p className="sc-cap">{name || host}, on the table</p>
          {table.title && <p className="sc-big">{table.title}</p>}
          <dl>
            <div><dt>You</dt><dd>{table.sells}</dd></div>
            {table.question && <div><dt>They ask</dt><dd>{table.question}</dd></div>}
            {table.line && <div><dt>Named</dt><dd>{table.line}</dd></div>}
            {build !== "any" && <div><dt>First</dt><dd>{MADE[build as Kind]}</dd></div>}
          </dl>
        </div>
      )}
    </div>
  );
}
