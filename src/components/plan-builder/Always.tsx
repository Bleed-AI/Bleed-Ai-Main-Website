"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import PennFace, { type Mood } from "@/components/penn/PennFace";
import "@/components/penn/penn.css";
import { ALWAYS } from "./math";
import Ic from "./icons";

/** What every plan holds, shown at work: the AI search check, Penn on the replies, the monthly report.
 *  Each picture is an example and says so. It plays while it is on screen; with reduced motion it stands finished. */
function useSteps(box: RefObject<HTMLElement | null>, waits: number[]): [number, () => void] {
  const last = waits.length - 1, [step, setStep] = useState(last), [live, setLive] = useState(false), rounds = useRef(0);
  useEffect(() => {
    const el = box.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const o = new IntersectionObserver(([e]) => { setLive(e.isIntersecting); if (e.isIntersecting && rounds.current === 0) { rounds.current = 1; setStep(0); } }, { threshold: 0.45 });
    o.observe(el);
    return () => o.disconnect();
  }, [box]);
  useEffect(() => {
    if (!live || rounds.current === 0 || step === last) return;   // once through, then it rests on the finished picture
    const t = setTimeout(() => setStep(step + 1), waits[step]);
    return () => clearTimeout(t);
  }, [live, step, last, waits]);
  return [step, () => { rounds.current = 1; setLive(true); setStep(step === last ? 0 : last); }];
}
/** Tap a picture to stop it on its last frame, or to see it again. */
const Again = ({ done, go }: { done: boolean; go: () => void }) => <button type="button" className="al-again" onClick={go}>{done ? "Play again" : "Stop"}</button>;

const ASKED = "Which scheduling software should a small clinic use?";
const SAID: [string, string, string[]][] = [["chatgpt", "ChatGPT", ["A rival", "Another rival"]], ["claude", "Claude", ["You", "A rival"]], ["perplexity", "Perplexity", ["A rival", "You"]], ["google", "Google AI", ["Another rival", "A rival"]]];
const CHECK = [900, 900, 900, 900, 900, 5200];
function Check() {
  const box = useRef<HTMLDivElement>(null), [s, go] = useSteps(box, CHECK);
  return (
    <div ref={box} className="al-pic al-check"><Again done={s === CHECK.length - 1} go={go} /><div aria-hidden="true">
      <span className="pp-ex">Example</span>
      <p className="al-q">{ASKED}</p>
      <ul>{SAID.map(([k, name, said], i) => (
        <li key={k} className={s > i ? "is-in" : ""}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/images/brand/${k}.png`} alt="" width={30} height={30} loading="lazy" /><b>{name}</b>
          <span>{said.map((x) => <i key={x} className={x === "You" ? "is-you" : ""}>{x}</i>)}</span>
        </li>
      ))}</ul>
      <p className={`al-sum${s > 4 ? " is-in" : ""}`}><b>2 of 4</b> name you on this one. 19 more to go.</p>
    </div></div>
  );
}

const TALK: { who: "day" | "buyer" | "penn" | "you"; text: string; mood: Mood }[] = [
  { who: "buyer", text: "Useful, but not before March.", mood: "reading" },
  { who: "penn", text: "Sure. I'll write on 2 March.", mood: "happy" },
  { who: "day", text: "2 March", mood: "sleeping" },
  { who: "penn", text: "You said March, so here I am. Still on your list?", mood: "waving" },
  { who: "buyer", text: "It is. Can we talk Thursday?", mood: "reading" },
  { who: "you", text: "Handed to you: wants to talk Thursday", mood: "celebrating" },
];
const PENN = [1900, 1900, 1500, 1900, 1900, 5200];
function PennAtWork() {
  const box = useRef<HTMLDivElement>(null), [s, go] = useSteps(box, PENN);
  return (
    <div ref={box} className="al-pic al-penn"><Again done={s === PENN.length - 1} go={go} /><div aria-hidden="true">
      <span className="pp-ex">Example</span>
      <ol>{TALK.map((t, i) => <li key={t.text} className={`is-${t.who}${s >= i ? " is-in" : ""}`}>{t.text}</li>)}</ol>
      <PennFace mood={TALK[s].mood} alt="" className="al-face" />
    </div></div>
  );
}

const MONTH = [1700, 1500, 5200];
function Report() {
  const box = useRef<HTMLDivElement>(null), [s, go] = useSteps(box, MONTH);
  const rows: [string, number, number, string][] = [["Emails", 0.62, 0.38, "4,100 sent, 31 replies"], ["Articles", 0.3, 0.54, "4 live, 2 quoted by AI"], ["LinkedIn", 0.4, 0.4, "600 invites, 150 accepted"]];
  return (
    <div ref={box} className="al-pic al-rep"><Again done={s === MONTH.length - 1} go={go} /><div aria-hidden="true">
      <span className="pp-ex">Example</span>
      <p className="al-rep-h">Your month, on one page</p><p className="al-rep-k">Share of the work: grey now, red next month</p>
      <dl>{rows.map(([n, a, b, got]) => <div key={n}><dt>{n}</dt><dd><i className="is-was" style={{ width: `${a * 100}%` }} /><i style={{ width: `${(s > 0 ? b : a) * 100}%` }} /></dd><dd>{got}</dd></div>)}</dl>
      <p className={`al-sum${s > 0 ? " is-in" : ""}`}><b>Next month:</b> more into articles, less into email. Same price.</p>
    </div></div>
  );
}

const CARDS = [
  { id: "replies", title: "Every reply answered, by Penn", line: "Our AI agent writes back, remembers what people said and follows up. Approve each answer first, or let it run.", Pic: PennAtWork },
  { id: "check", title: "AI search check: who gets named?", line: "Every month we put 20 of your buyers' questions to four AI tools and show you what they said.", Pic: Check },
  { id: "call", title: "A call and a one page report", line: "What ran, what came back, and where the work goes next month.", Pic: Report },
];
export default function Always() {
  return (
    <section id="in-every-plan" className="al" aria-labelledby="al-h">
      <h2 id="al-h" className="al-h">In every plan.</h2>
      <div className="al-grid">{CARDS.map(({ id, title, line, Pic }) => <article key={id} className={`al-card is-${id}`}><Pic /><h3>{title}</h3><p>{line}</p></article>)}</div>
    </section>
  );
}
/** The same three on the receipt, as pictures. */
export function AlwaysStrip() {
  return (
    <a className="pb-alw" href="#in-every-plan"><span>In every plan</span>
      <ul>{ALWAYS.map((x) => <li key={x.id}><Ic id={x.id} />{x.short}</li>)}</ul>
    </a>
  );
}
