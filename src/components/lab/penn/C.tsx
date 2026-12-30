"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { reduced, Scene } from "../kit/kit";
import PennBody from "./PennBody";
import type { Mood } from "./rig";
import "./sec.css";
import "./C.css";

/**
 * C. Write back. The visitor is the buyer: press a reply or type one, and watch him read it and decide. No server: typed words are sorted by simple
 * rules, and what they do not catch goes where Penn sends it in real life, to a person. Each outcome is what he really does (PENN-FACTS.md rows 3, 6,
 * 7, 10; DESIGN.md "The gate"; SALES-SKILL 2a and 12b). The price is the real one.
 */
type Out = { mood: Mood; saw: string; does: string; kind: "sent" | "wait" | "held" | "none"; head: string; mail?: string };
const OUT: Record<string, Out> = {
  price: { mood: "happy", saw: "A straight question. Give the number first.", does: "Answer now.", kind: "sent", head: "Sent", mail: "Hi, plans start at $2,500 a month, month to month. If you tell me what you're trying to get more of, I'll say what I'd put in yours." },
  later: { mood: "calm", saw: "They named a time. Believe them.", does: "Write nothing until then.", kind: "wait", head: "Monday 1 March 2027", mail: "Write again, with something new to show them. \"Just checking in\" doesn't count." },
  bot: { mood: "waving", saw: "They asked. Don't dodge it.", does: "Tell the truth.", kind: "sent", head: "Sent", mail: "Hi, largely, yes. Our own AI does a lot of the reading and the writing here. Taha decides what we build, and if you'd like a call, it's with him." },
  other: { mood: "curious", saw: "Not the right person. They told me who is.", does: "Write to Priya. Leave this one alone.", kind: "sent", head: "Sent to Priya", mail: "Hi Priya, your colleague said you're the one to ask. The short version: we'd like to make you one finished piece of marketing, free. Want to see it?" },
  sign: { mood: "concerned", saw: "A signature is a promise. That's not mine to give.", does: "Ask a person.", kind: "held", head: "Draft, waiting for a person", mail: "Hi, thanks for sending the form. I've passed it to the person who can sign it." },
  away: { mood: "sleepy", saw: "That's the inbox talking, not a person.", does: "Wait until they're back.", kind: "wait", head: "The first morning they're back", mail: "One short email. Never two." },
  stop: { mood: "concerned", saw: "That's a no. No clever last line.", does: "Stop.", kind: "none", head: "Nothing sent", mail: "Off every list, the same day." },
  no: { mood: "calm", saw: "A polite no is still a no.", does: "Leave them in peace.", kind: "none", head: "Nothing sent", mail: "Every follow-up to them is cancelled." },
  thanks: { mood: "proud", saw: "Nothing to answer here.", does: "Stay quiet.", kind: "none", head: "Nothing sent", mail: "Replying to a thank you a minute later is what a machine does." },
  yes: { mood: "celebrating", saw: "A yes. Now it has to exist.", does: "Start the work, not a sales pitch.", kind: "sent", head: "Sent", mail: "Great, I'm on it. The next email from me is the finished piece, not a question." },
  odd: { mood: "thinking", saw: "I'm not sure what they mean.", does: "Ask a person instead of guessing.", kind: "held", head: "Waiting for a person", mail: "\"I can't tell what they want here. My draft is ready, have a look before it goes.\"" },
};
const PICKS: [string, string][] = [["price", "What does it cost?"], ["later", "Not now. Try me in March."], ["bot", "Is this a bot?"], ["other", "Ask Priya, she runs marketing."], ["sign", "Can you sign our security form?"]];
const RULES: [RegExp, string][] = [
  [/\b(stop|unsubscribe|unsub\w*|remove me|take me off|spam|leave me alone|f+u+c+k)\b/i, "stop"], [/out of (the )?office|on (annual |maternity |parental )?leave|on holiday|on vacation|back on/i, "away"],
  [/\b(sign|contract|nda|security (form|review)|soc ?2|gdpr|legal|terms|invoice|refund|lawyer)\b/i, "sign"], [/\b(bot|robot|ai|chatgpt|automated|real person|human)\b/i, "bot"],
  [/\b(price|pricing|cost|how much|expensive|budget|rates?|fees?)\b/i, "price"], [/\b(not now|later|next (week|month|quarter|year)|in (january|february|march|april|may|june|july|august|september|october|november|december|spring|summer|autumn)|q[1-4]|try (me|us)|check back|busy)\b/i, "later"],
  [/\b(ask|talk to|speak to|contact|email|colleague|wrong person|not me|she runs|he runs|they run|in charge)\b/i, "other"], [/\b(not interested|no thanks|no thank you|we're (good|fine|all set)|pass|nope|^no)\b/i, "no"], [/^\s*(thanks?|thank you|cheers|noted|ok|okay|👍)[\s.!]*$/i, "thanks"],
  [/\b(yes|sure|go ahead|sounds good|interested|show me|send it|let's|tell me more|why not)\b/i, "yes"],
];
const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
/** "try me in June" -> the first weekday of the next June, so the date he promises is the one they asked for. */
function whenFor(t: string) { const m = MONTHS.findIndex((x) => new RegExp(`\\b${x}\\b`, "i").test(t)); if (m < 0) return null; const n = new Date(), d = new Date(n.getFullYear() + (m <= n.getMonth() ? 1 : 0), m, 1); while ([0, 6].includes(d.getDay())) d.setDate(d.getDate() + 1); return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).replace(",", ""); }

export default function C() {
  const [said, setSaid] = useState(PICKS[1][1]), [k, setK] = useState("later"), [step, setStep] = useState(3), [text, setText] = useState(""), [when, setWhen] = useState<string | null>(null), t = useRef<number[]>([]), him = useRef<HTMLDivElement>(null);
  useEffect(() => () => t.current.forEach(clearTimeout), []);
  const go = useCallback((id: string, words: string) => { t.current.forEach(clearTimeout); setSaid(words); setK(id); setWhen(id === "later" ? whenFor(words) : null); if (innerWidth < 1100) him.current?.scrollIntoView({ block: "start", behavior: reduced() ? "auto" : "smooth" }); if (reduced()) { setStep(3); return; } setStep(0); t.current = [[1, 650], [2, 1500], [3, 2200]].map(([n, ms]) => window.setTimeout(() => setStep(n), ms)); }, []);
  const o = OUT[k], mood: Mood = step === 0 ? "reading" : step === 1 || step === 2 ? "thinking" : o.mood;
  return (
    <Scene room="paperroom" className="pnC" label="Write back to Penn">
      <div className="k-in">
        <div className="pnC-top"><h2 className="k-h2">Go on, write back. <span className="k-soft">Penn reads it and decides.</span></h2><p className="k-p">He&apos;s the AI that answers the emails you get back. Be vague, be rude, be on holiday.</p></div>
        <div className="pnC-g">
          <div className="pnC-you">
            <form onSubmit={(e) => { e.preventDefault(); const v = text.trim(); if (v.length > 1) { go(RULES.find(([r]) => r.test(v))?.[1] ?? "odd", v.slice(0, 160)); setText(""); } }}>
              <label className="k-cap" htmlFor="pnC-f">Your reply to our email</label>
              <div className="pnC-f"><input id="pnC-f" value={text} maxLength={160} autoComplete="off" placeholder="Type anything" onChange={(e) => setText(e.target.value)} /><button type="submit" disabled={text.trim().length < 2}>Send</button></div>
            </form>
            <div className="pnC-p" role="group" aria-label="Or press one of these">{PICKS.map(([id, w]) => <button key={id} type="button" aria-pressed={said === w} onClick={() => go(id, w)}>{w}</button>)}</div>
          </div>
          <div className="pnC-him" ref={him}>
            <div className="k-red k-slide pnC-red" aria-hidden="true" />
            <div className="pnC-penn" data-penn-stage=""><PennBody mood={mood} /></div>
            <div className="k-win pnC-win" aria-live="polite">
              <p className="pnC-said"><span>You wrote</span>{said}</p>
              <div className="pnC-s" key={said + step}>
                <div data-on={step >= 1 ? "" : undefined} className={step === 1 ? "k-swap" : ""}><span className="k-cap">He noticed</span><p>{step >= 1 ? o.saw : "\u00a0"}</p></div>
                <div data-on={step >= 2 ? "" : undefined} className={step === 2 ? "k-swap" : ""}><span className="k-cap">He decided</span><p>{step >= 2 ? o.does : "\u00a0"}</p></div>
              </div>
              <div className={`pnC-o is-${o.kind} ${step >= 3 ? "k-swap" : "is-off"}`} key={`o${said}${step >= 3}`} aria-hidden={step < 3}>
                <b>{(k === "later" && when) || o.head}</b><p>{o.mail}</p>
                {o.kind === "held" && <div className="ps-foot" aria-hidden="true"><u className="is-main">Send</u><u>Adjust</u><u>Don&apos;t send</u></div>}
              </div>
            </div>
          </div>
        </div>
        <p className="k-cap pnC-ex">Example. Nothing you type here is sent or saved.</p>
      </div>
    </Scene>
  );
}
