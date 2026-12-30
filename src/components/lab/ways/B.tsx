"use client";
import NameField from "../kit/NameField";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AiAnswer, EmailThread } from "../exhibits";
import { useCompany, useKind, type Kind } from "../kit/company";
import { reduced, Scene } from "../kit/kit";
import Calc from "./Calc";
import { NamedAnswer, NamedCalc, NamedEmail, NamedPost } from "./named";
import { FilmPost, SUBJECT, THREAD } from "./own";
import { WAYS, type WayId } from "./ways";
import "./labels.css";
import "./B.css";

/** PICK YOUR PROBLEM. Four sentences a founder says out loud, each with what we'd do about it in plain words. Press the one that's true and the work lands beside it.
 *  The page has our own names for these (Outbound, Authority...) only on the links' pages: a phone visitor did not understand them (judges, 30 Dec 2026). */
const TRUE: Record<WayId, string> = { outbound: "Nobody knows we exist.", authority: "They know us, but they don’t write.", ai: "ChatGPT names someone else.", inbound: "People visit the site and leave." };
const PLAIN: Record<WayId, string> = { outbound: "Email and LinkedIn to your buyers", authority: "Posts and short films in your name", ai: "Being named by ChatGPT", inbound: "Pages and tools on your own site" };
const THEN: Record<WayId, string> = {
  outbound: "The right person at the right company hears from you, with a reason to answer. When they write back, Penn, our AI, answers the email.",
  authority: "By the time they need someone, they’ve seen your name for months. Up to 5 posts a week.",
  ai: "Your pages are there to be read when a buyer asks. Nobody can promise you a mention, so we ask every month and count.",
  inbound: "They find something useful to do there, and a place to leave an email.",
};
const LINK: Record<WayId, string> = { outbound: "How the emailing works", authority: "How the posts and films work", ai: "How we work on AI answers", inbound: "What we build for sites" };
const SHOW: Record<WayId, ReactNode> = { outbound: <EmailThread subject={SUBJECT} messages={THREAD.slice(0, 2)} tools={false} />, authority: <FilmPost />, ai: <AiAnswer short ask={false} />, inbound: <Calc /> };
const NOTE: Partial<Record<WayId, string>> = { authority: "A real post by Taha, 28 December 2026.", ai: "A real ChatGPT answer, through OpenAI’s API, 20 December 2026.", inbound: "Go on, drag the sliders." };

/** With a typed company name the same places carry it, in words for what they sell. */
const named = (n: string, kind: Kind): Record<WayId, ReactNode> => ({ outbound: <NamedEmail n={n} kind={kind} />, authority: <NamedPost n={n} kind={kind} />, ai: <NamedAnswer n={n} kind={kind} />, inbound: <NamedCalc key={kind} n={n} kind={kind} /> });
const SHORT: Record<WayId, string> = { outbound: "Nobody knows us", authority: "They don’t write", ai: "ChatGPT names others", inbound: "Visitors leave" };

export default function WaysProblem() {
  const name = useCompany(), kind = useKind(), show = name ? named(name, kind) : SHOW;
  const [id, pick] = useState<WayId>("outbound"), [moved, setMoved] = useState(false), tabs = useRef<(HTMLButtonElement | null)[]>([]), mob = useRef<HTMLDivElement | null>(null);
  const setId = (x: WayId) => { setMoved(true); pick(x); };
  const key = (e: KeyboardEvent, i: number) => { const d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0; if (!d) return; e.preventDefault(); const n = (i + d + 4) % 4; setId(WAYS[n].id); tabs.current[n]?.focus(); };
  // on a phone the four sentences stay under the menu while you read; a press far down brings you back to the start of the next answer
  const chip = (x: WayId, el: HTMLButtonElement) => {
    setId(x); el.parentElement?.scrollTo({ left: el.offsetLeft - 60, behavior: reduced() ? "instant" : "smooth" });
    const top = mob.current?.getBoundingClientRect().top ?? 0; if (top < 40) scrollTo({ top: scrollY + top - 56, behavior: "instant" });
  };
  const note = name ? (id === "ai" ? "" : "An example, with your name in it.") : NOTE[id];
  const panel = (where: string) => (
    <div className="waysB-panel" id={`waysB-${where}`} role="tabpanel" aria-label={PLAIN[id]}>
      <div className={`waysB-show is-${id} ${name ? "is-named" : ""} ${moved ? "k-swap" : ""}`} key={id}>{show[id]}</div>
      {note && <p className="k-cap waysB-note">{note}</p>}
    </div>
  );
  const w = WAYS.find((x) => x.id === id)!, more = <div className={`waysB-more ${moved ? "k-swap" : ""}`} key={`more-${id}`}><p>{THEN[id]}</p><a className="k-link" href={w.href}>{LINK[id]}</a></div>;
  return (
    <Scene className="waysB" label="What we do" at={0.2}>
      <div className="waysB-in">
        <div className="waysB-left">
          <NameField />
          <h2 className="k-h2">What’s true for {name || "you"}?</h2>
          <div className="waysB-tabs" role="tablist" aria-orientation="vertical" aria-label="Pick your problem">
            {WAYS.map((x, i) => {
              const on = x.id === id;
              return (
                <div key={x.id} className={`waysB-one ${on ? "is-on" : ""}`}>
                  <button ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" aria-selected={on} aria-controls="waysB-wide" tabIndex={on ? 0 : -1} onClick={() => setId(x.id)} onKeyDown={(e) => key(e, i)}><b>{TRUE[x.id]}</b><span>{PLAIN[x.id]}</span></button>
                  {on && more}
                </div>
              );
            })}
          </div>
        </div>
        <div className="waysB-right">{panel("wide")}</div>
      </div>
      <div className="waysB-mob" ref={mob}>
        <NameField id="your-company-phone" />
        <h2 className="k-h2">What’s true for {name || "you"}?</h2>
        <div className="waysB-chips" role="group" aria-label="Pick your problem">{WAYS.map((x) => <button key={x.id} type="button" aria-pressed={x.id === id} onClick={(e) => chip(x.id, e.currentTarget)}>{SHORT[x.id]}</button>)}</div>
        <div className={`waysB-now ${moved ? "k-swap" : ""}`} key={`now-${id}`}><h3>{TRUE[id]}</h3><p>{PLAIN[id]}</p></div>
        {more}
        {panel("phone")}
      </div>
    </Scene>
  );
}
