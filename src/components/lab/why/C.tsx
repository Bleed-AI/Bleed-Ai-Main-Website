"use client";
import { useEffect, useRef, useState } from "react";
import { Scene, reduced, useSeen } from "../kit/kit";
import { FREE_BUILD } from "@/lib/offer";
import "./C.css";

/** What's still yours. One list of the real work; press a choice and only what stays on the founder's desk keeps its ink. Our view, and it says so. */
const JOBS = ["Decide what to say", "Find who to write to", "Write it", "Check every fact", "Design it", "Make the film", "Say yes or no", "Publish it on time", "Stay out of spam", "Answer the email replies", "Chase the quiet ones", "Count what worked", "Say what only you know", "Take the call"];
const WAYS: { id: string; name: string; left: number[]; line: string }[] = [
  { id: "chatgpt", name: "ChatGPT", left: [0, 1, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13], line: "It writes, and it draws. You do everything around it." },
  { id: "hire", name: "one hire", left: [4, 5, 6, 8, 9, 10, 12, 13], line: "A good marketer takes a lot off you. It's still one person." },
  { id: "agency", name: "a normal agency", left: [3, 5, 6, 9, 10, 12, 13], line: "They run their channel. What comes back lands with you." },
  { id: "us", name: "BleedAI", left: [6, 12, 13], line: "You know things nobody else knows. You say yes. You take the call." },
];
export default function WhyC() {
  const [at, setAt] = useState(0), w = WAYS[at], [mine, setMine] = useState(false), { ref, seen } = useSeen<HTMLDivElement>("-30% 0px"), ran = useRef(false);
  // Once, the first time it is well on screen: 12, 8, 7, 3. A press takes over at any moment.
  useEffect(() => {
    if (!seen || mine || ran.current) return;
    if (reduced()) { ran.current = true; return setAt(3); }
    const t = [900, 1600, 2300].map((ms, i) => setTimeout(() => { setAt(i + 1); if (i === 2) ran.current = true; }, ms));
    return () => t.forEach(clearTimeout);
  }, [seen, mine]);
  return (
    <Scene room="ink" label="What is still left for you to do" className="whyC">
      <div className="k-in">
        <h2 className="k-h1">What’s still on your desk?</h2>
        <div className="whyC-ways" role="group" aria-label="Who does your marketing">{WAYS.map((x, i) => <button key={x.id} type="button" aria-pressed={i === at} onClick={() => { setMine(true); setAt(i); }}><span>With</span> {x.name}</button>)}</div>
        <div className="whyC-in" ref={ref}>
          <div className="whyC-n" aria-live={mine ? "polite" : "off"}><p key={w.id} className="k-num k-swap">{w.left.length}</p><p className="whyC-of">of {JOBS.length} jobs are still yours</p><p key={w.id + "l"} className="whyC-line k-swap">{w.line}</p></div>
          <ul>{JOBS.map((j, i) => <li key={j} data-yours={w.left.includes(i) || undefined}>{j}<span className="sr-only">{w.left.includes(i) ? ", still yours" : ", done for you"}</span></li>)}</ul>
        </div>
        <div className="whyC-foot"><a className="k-btn" href={FREE_BUILD.href} data-penn-cta="">{FREE_BUILD.label}</a><p className="k-cap">Our own count. A great hire or a great agency may do better.</p></div>
      </div>
    </Scene>
  );
}
