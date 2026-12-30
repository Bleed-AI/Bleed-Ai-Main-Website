"use client";
import { useEffect, useRef, useState } from "react";
import { Scene } from "../kit/kit";
import PennBody from "./PennBody";
import MailWin from "./Mail";
import type { Mood } from "./rig";
import "./sec.css";
import "./A.css";

/**
 * A. Twenty-seven days. One real thread of ours (3 to 29 December 2026, cases 08e7c753 to 50596e52 in Penn's records), retold with the person, the
 * trade and the details changed. Left: what Penn thought. Right: what went into the thread. His notes follow the ones he really wrote. The page's own
 * scroll carries the weeks. Nothing here says it ended in a sale: it did not, he got an answer. Taha's yes needed before it goes live (PENN-FACTS.md).
 */
type Step = { day: number; mood: Mood; thought: string; note: string; from: "penn" | "held"; text: string[]; back?: string };
const STEPS: Step[] = [
  { day: 1, mood: "reading", thought: "He's confused. That isn't a no.", note: "So: plain words, no price, one idea.", from: "penn", back: "Not sure I understand. Can you explain?",
    text: ["Hi Oskar, in plain words. A café owner asks ChatGPT what to plan shifts with. It named two others and left you out.", "So I wrote a page for your site that answers that exact question. It's yours to publish."] },
  { day: 6, mood: "concerned", thought: "He's offering Taha money on the side. Not mine to answer.", note: "I wrote a polite no and waited for Taha.", from: "held", back: "Would you sell for us on commission? You personally, I mean.",
    text: ["Hi Oskar, thanks for asking. It's a no from me, even as a side project. The page is still yours whenever you like."] },
  { day: 19, mood: "thinking", thought: "He let three invitations to a call go by. Stop inviting him.", note: "Ask something he'd enjoy answering.", from: "penn",
    text: ["Hi Oskar, one thing I couldn't tell from your site. Are most of your new customers cafés, or bigger restaurants?"], back: "" },
  { day: 19, mood: "curious", thought: "That's an answer, not a sign he wants to buy.", note: "No booking link. Use what he just told me.", from: "penn", back: "Small cafés, mostly. We don't really know yet.",
    text: ["That helps. You have no page for a café owner who does the rota herself on a Sunday night. Would it help if I wrote that one next?"] },
  { day: 26, mood: "reading", thought: "He has a good article about tips. It never mentions small cafés.", note: "Don't tell him. Hand him the missing paragraph.", from: "penn",
    text: ["Hi Oskar, your piece on sharing tips is good. Here's a paragraph for the small places, ready to paste in near the end."] },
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
        <h2 className="k-h2 pnA-h">He went quiet twice. <span className="k-soft">Read what Penn was thinking.</span></h2>
        <p className="k-p pnA-p">Penn is our AI. When somebody writes back to your emails, he answers, remembers and follows up. In every plan.</p>
        <button type="button" className="ps-ask" data-ask-penn="pennwork">Ask him yourself</button>
        <div className="pnA-g">
          <div className="pnA-him" data-penn-stage="">
            <PennBody mood={end ? "celebrating" : s.mood} className="pnA-penn" />
            <p className="pnA-day" aria-hidden="true">Day <b key={end ? 27 : s.day} className="k-swap">{end ? 27 : s.day}</b></p>
          </div>
          <ol ref={list} className="pnA-l">
            {STEPS.map((x, i) => (
              <li key={i} data-on={i === at ? "" : undefined}>
                <div className="pnA-t"><span className="k-cap">Day {x.day}, what Penn thought</span><p>{x.thought}</p><span className="pnA-n">{x.note}</span></div>
                <div className="pnA-m">
                  <MailWin label={`Day ${x.day}, the emails`} lines={[...(x.back ? [{ from: "Oskar", tone: "#1F4E5F", to: "taha", when: `Day ${x.day}`, body: [x.back] }] : []), { to: "oskar", when: x.from === "held" ? "Draft" : `Day ${x.day}`, body: x.text }]}
                    foot={x.from === "held" && <div className="ps-foot"><u className="is-main">Send</u><u>Adjust</u><u>Don&apos;t send</u><span>Waiting for Taha</span></div>} />
                </div>
              </li>
            ))}
            <li className="pnA-end" data-on={end ? "" : undefined}>
              <div className="pnA-t"><span className="k-cap">Day 27</span><p>Four weeks in, and he laughs.</p></div>
              <div className="pnA-m"><p className="pnA-them is-big"><span>Oskar</span>Ha, good idea!</p></div>
            </li>
          </ol>
        </div>
        <p className="k-cap pnA-f">Penn writes in the name of the person whose campaign it is: Taha&apos;s in ours, yours in yours. A real thread from December 2026, shortened, with names, trade and details changed.</p>
      </div>
    </Scene>
  );
}
