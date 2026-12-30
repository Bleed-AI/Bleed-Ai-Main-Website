"use client";
import { useEffect, useRef, useState } from "react";
import { Scene } from "../kit/kit";
import PennBody from "./PennBody";
import MailWin from "./Mail";
import type { Mood } from "./rig";
import "./sec.css";
import "./A.css";

/**
 * A. The long thread. An example built from several real threads of ours (November and December 2026): the kind of notes Penn writes to himself and the
 * moves he makes are real, the person, trade, words and days are not. Left: what he thought. Right: what went into the thread. The page's own scroll
 * carries the weeks. Nothing here says it ended in a sale. Taha's yes needed before it goes live (PENN-FACTS.md).
 */
type Step = { day: number; mood: Mood; thought: string; note: string; from: "penn" | "held"; text: string[]; back?: string };
const STEPS: Step[] = [
  { day: 1, mood: "reading", thought: "He’s confused. That isn’t a no.", note: "Plain words, no price, one idea.", from: "penn", back: "Not sure I understand. Can you explain?",
    text: ["Hi Oskar, in plain words. A café owner asks ChatGPT what to plan shifts with. It named two others and left you out.", "So I wrote a page for your site that answers that exact question. It’s yours to publish."] },
  { day: 4, mood: "concerned", thought: "A signature is a promise. Not mine to give.", note: "I wrote a short answer and waited for Taha.", from: "held", back: "Could you sign our supplier form first?",
    text: ["Hi Oskar, thanks for sending the form. I’ll come back to you on it. The page is yours either way."] },
  { day: 23, mood: "thinking", thought: "Two invitations to a call, no answer. Stop inviting him.", note: "He has a good article about tips that forgets small cafés. Hand him the missing paragraph, ready to paste.", from: "penn",
    text: ["Hi Oskar, your piece on sharing tips is good. Here’s a paragraph for the small places, ready to paste in near the end."] },
];

export default function A() {
  const [at, setAt] = useState(0), list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = list.current; if (!el) return; let raf = 0; const rows = Array.from(el.children) as HTMLElement[];
    const f = () => { raf = 0; const mid = innerHeight * 0.56; let n = 0; rows.forEach((r, i) => { if (r.getBoundingClientRect().top < mid) n = i; }); setAt(n); };
    const on = () => { if (!raf) raf = requestAnimationFrame(f); }; f(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); return () => { cancelAnimationFrame(raf); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);
  const end = at >= STEPS.length, s = STEPS[Math.min(at, STEPS.length - 1)];
  return (
    <Scene room="ink" className="pnA" label="Penn, our AI agent">
      <div className="k-in">
        <h2 className="k-h2 pnA-h">He went quiet twice. Here is what Penn was thinking.</h2>
        <p className="k-p pnA-p">Penn is our AI. He keeps a conversation alive for weeks without annoying anyone. In every plan.</p>
        <button type="button" className="ps-ask" data-ask-penn="pennwork">Ask him yourself</button>
        <div className="pnA-g">
          <div className="pnA-him" data-penn-stage="">
            <PennBody mood={end ? "celebrating" : s.mood} className="pnA-penn" />
            <p className="pnA-day" aria-hidden="true">Day <b key={end ? 24 : s.day} className="k-swap">{end ? 24 : s.day}</b></p>
          </div>
          <ol ref={list} className="pnA-l">
            {STEPS.map((x, i) => (
              <li key={i} data-on={i === at ? "" : undefined}>
                <div className="pnA-t"><span className="k-cap">Day {x.day}, what Penn thought</span><p>{x.thought}</p><span className="pnA-n">{x.note}</span></div>
                <div className="pnA-m">
                  <MailWin label={`Day ${x.day}, the emails`} lines={[...(x.back ? [{ from: "Oskar", tone: "#1F4E5F", to: "taha", when: `Day ${x.day}`, body: [x.back] }] : []), { to: "oskar", when: x.from === "held" ? "Draft" : `Day ${x.day}`, body: x.text }]}
                    foot={x.from === "held" && <div className="ps-foot"><u className="is-main">Send</u><u>Adjust</u><u>Don’t send</u><span>Waiting for Taha</span></div>} />
                </div>
              </li>
            ))}
            <li className="pnA-end" data-on={end ? "" : undefined}>
              <div className="pnA-t"><span className="k-cap">Day 24</span><p>Three weeks in, and he writes back.</p></div>
              <div className="pnA-m"><p className="pnA-them is-big"><span>Oskar</span>Oh, that’s useful. Adding it today.</p></div>
            </li>
          </ol>
        </div>
        <p className="k-cap pnA-f">An example, built from real threads. People, trade, words and days are changed.</p>
      </div>
    </Scene>
  );
}
