"use client";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AiAnswer, EmailThread } from "../exhibits";
import { css, Scene } from "../kit/kit";
import Calc from "./Calc";
import { FilmPost, SUBJECT, THREAD } from "./own";
import { WAYS, type WayId } from "./ways";
import "./labels.css";
import "./B.css";

/** PICK YOUR PROBLEM. Four sentences a founder says out loud; press the one that's true and the work that fixes it lands beside it. */
const TRUE: Record<WayId, string> = { outbound: "Nobody knows we exist.", authority: "They know us, but they don't write.", ai: "ChatGPT names someone else.", inbound: "People visit the site and leave." };
const FIX: Record<WayId, string> = { outbound: "We go to them.", authority: "We put your founder in front of them.", ai: "We work on what it reads.", inbound: "We give them something to use." };
const SHOW: Record<WayId, ReactNode> = {
  outbound: <EmailThread subject={SUBJECT} messages={THREAD} tools={false} end={false} />, authority: <FilmPost />, ai: <AiAnswer play short ask={false} />, inbound: <Calc />,
};
const NOTE: Record<WayId, string> = { outbound: "Penn, our AI, wrote the last answer.", authority: "A real post by Taha, 28 December 2026.", ai: "A real answer from ChatGPT, 20 December 2026. None of these companies paid us.", inbound: "Try it. Drag the sliders." };
export default function WaysProblem() {
  const [id, show] = useState<WayId>("outbound"), [moved, setMoved] = useState(false), tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const setId = (x: WayId) => { setMoved(true); show(x); };
  const key = (e: KeyboardEvent, i: number) => { const d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0; if (!d) return; e.preventDefault(); const n = (i + d + 4) % 4; setId(WAYS[n].id); tabs.current[n]?.focus(); };
  const panel = (w: (typeof WAYS)[number]) => (
    <div className="waysB-panel" id={`waysB-${w.id}`} role="tabpanel" aria-label={w.name}>
      <div className={`waysB-show is-${w.id} ${moved ? "k-swap" : ""}`} key={w.id}>{SHOW[w.id]}</div>
      <p className="k-cap waysB-note">{NOTE[w.id]}</p>
    </div>
  );
  return (
    <Scene className="waysB" label="What we do" at={0.2}>
      <div className="k-in waysB-in">
        <div className="waysB-left">
          <h2 className="k-h2">What&apos;s true for you?</h2>
          <div className="waysB-tabs" role="tablist" aria-orientation="vertical" aria-label="Pick your problem">
            {WAYS.map((w, i) => {
              const on = w.id === id;
              return (
                <div key={w.id} className={`waysB-one ${on ? "is-on" : ""}`}>
                  <button ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" aria-selected={on} aria-controls={`waysB-${w.id}`} tabIndex={on ? 0 : -1} onClick={() => setId(w.id)} onKeyDown={(e) => key(e, i)}>{TRUE[w.id]}</button>
                  {on && <div className={`waysB-more ${moved ? "k-swap" : ""}`}><p><b>{w.name}. {FIX[w.id]}</b> {w.more}</p><a className="k-link" href={w.href}>See {w.name}</a></div>}
                  {on && <div className="waysB-phone">{panel(w)}</div>}
                </div>
              );
            })}
          </div>
        </div>
        <div className="waysB-right"><i className="k-red k-slide" style={css({ "--from": "120px" })} aria-hidden="true" />{panel(WAYS.find((w) => w.id === id)!)}</div>
      </div>
    </Scene>
  );
}
