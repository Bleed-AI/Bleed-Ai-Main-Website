"use client";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AiAnswer, EmailThread } from "../exhibits";
import { Scene } from "../kit/kit";
import Calc from "./Calc";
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
  authority: "By the time they need someone, they’ve seen your name for months. Unlimited posts, up to 5 a week.",
  ai: "Your pages are there to be read when a buyer asks. Nobody can promise you a mention, so we ask every month and count.",
  inbound: "They find something useful to do there, and a place to leave an email.",
};
const LINK: Record<WayId, string> = { outbound: "How the emailing works", authority: "How the posts and films work", ai: "How we work on AI answers", inbound: "What we build for sites" };
const SHOW: Record<WayId, ReactNode> = { outbound: <EmailThread subject={SUBJECT} messages={THREAD.slice(0, 2)} tools={false} />, authority: <FilmPost />, ai: <AiAnswer short ask={false} />, inbound: <Calc /> };
const NOTE: Partial<Record<WayId, string>> = { authority: "A real post by Taha, 28 December 2026.", ai: "A real ChatGPT answer, through OpenAI’s API, 20 December 2026.", inbound: "Go on, drag the sliders." };

export default function WaysProblem() {
  const [id, show] = useState<WayId>("outbound"), [moved, setMoved] = useState(false), tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const setId = (x: WayId) => { setMoved(true); show(x); };
  const key = (e: KeyboardEvent, i: number) => { const d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0; if (!d) return; e.preventDefault(); const n = (i + d + 4) % 4; setId(WAYS[n].id); tabs.current[n]?.focus(); };
  const panel = (w: WayId, where: string) => (
    <div className="waysB-panel" id={`waysB-${where}-${w}`} role="tabpanel" aria-label={PLAIN[w]}>
      <div className={`waysB-show is-${w} ${moved ? "k-swap" : ""}`} key={w}>{SHOW[w]}</div>
      {NOTE[w] && <p className="k-cap waysB-note">{NOTE[w]}</p>}
    </div>
  );
  return (
    <Scene className="waysB" label="What we do" at={0.2}>
      <div className="waysB-in">
        <div className="waysB-left">
          <h2 className="k-h2">What’s true for you?</h2>
          <div className="waysB-tabs" role="tablist" aria-orientation="vertical" aria-label="Pick your problem">
            {WAYS.map((w, i) => {
              const on = w.id === id;
              return (
                <div key={w.id} className={`waysB-one ${on ? "is-on" : ""}`}>
                  <button ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" aria-selected={on} aria-controls={`waysB-wide-${w.id}`} tabIndex={on ? 0 : -1} onClick={() => setId(w.id)} onKeyDown={(e) => key(e, i)}><b>{TRUE[w.id]}</b><span>{PLAIN[w.id]}</span></button>
                  {on && <div className={`waysB-more ${moved ? "k-swap" : ""}`}><p>{THEN[w.id]}</p><a className="k-link" href={w.href}>{LINK[w.id]}</a></div>}
                  {on && <div className="waysB-phone">{panel(w.id, "phone")}</div>}
                </div>
              );
            })}
          </div>
        </div>
        <div className="waysB-right">{panel(id, "wide")}</div>
      </div>
    </Scene>
  );
}
