"use client";
import { useEffect, useRef, useState } from "react";
import { Scene, reduced, useSeen } from "../kit/kit";
import { FREE_BUILD } from "@/lib/offer";
import "./C.css";

/** What's still yours. Edge to edge: the four counts side by side, and the real work as one long sentence in which only what stays on the
 *  founder's desk keeps its ink. Our own count, and it says so. Films are not in Launch, they start with Growth (plan-builder/model.json). */
const JOBS = ["Decide what to say", "Find who to write to", "Write it", "Check every fact", "Design it", "Make the film", "Say yes or no", "Publish it on time", "Stay out of spam", "Answer the email replies", "Chase the quiet ones", "Count what worked", "Say what only you know", "Take the call"];
const WAYS: { id: string; name: string; left: number[]; line: string }[] = [
  { id: "chatgpt", name: "ChatGPT", left: [0, 1, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13], line: "It writes, and it draws. You do everything around it." },
  { id: "hire", name: "one hire", left: [4, 5, 6, 8, 9, 10, 12, 13], line: "A good marketer takes a lot off you. It’s still one person." },
  { id: "agency", name: "a normal agency", left: [3, 5, 6, 9, 10, 12, 13], line: "They run their channel. What comes back lands with you." },
  { id: "us", name: "BleedAI", left: [6, 12, 13], line: "You know things nobody else knows, you say yes, you take the call. Films come with Growth." },
];
export default function WhyC() {
  const [at, setAt] = useState(0), w = WAYS[at], [mine, setMine] = useState(false), { ref, seen } = useSeen<HTMLDivElement>("-30% 0px"), ran = useRef(false), run = useRef<number[]>([]);
  // Once, the first time it is well on screen: 12, 8, 7, 3. The first press ends it for good.
  useEffect(() => {
    if (!seen || ran.current) return;
    ran.current = true;
    if (reduced()) return setAt(3);
    run.current = [900, 1600, 2300].map((ms, i) => window.setTimeout(() => setAt(i + 1), ms));
  }, [seen]);
  const stop = () => { ran.current = true; run.current.forEach(clearTimeout); run.current = []; };
  useEffect(() => () => run.current.forEach(clearTimeout), []);
  const press = (i: number) => { stop(); setMine(true); setAt(i); };
  return (
    <Scene room="ink" label="What is still left for you to do" className="whyC">
      <div className="whyC-head"><h2 className="k-h1">What’s still on your desk?</h2><p>Fourteen jobs. How many stay yours?</p></div>
      <div className="whyC-ways" role="group" aria-label="Who does your marketing" ref={ref}>
        {WAYS.map((x, i) => <button key={x.id} type="button" aria-pressed={i === at} onClick={() => press(i)}><b>{x.left.length}</b><span>with {x.name}</span></button>)}
      </div>
      <p className="k-cap whyC-key"><b>White:</b> still yours. Grey: done for you.</p>
      <ul className="whyC-jobs">{JOBS.map((j, i) => <li key={j} data-yours={w.left.includes(i) || undefined}>{j}.<span className="sr-only">{w.left.includes(i) ? " Still yours." : " Done for you."}</span> </li>)}</ul>
      <div className="whyC-foot"><p key={w.id} className="whyC-line k-swap" aria-live={mine ? "polite" : "off"}>{w.line}</p><a className="k-btn" href={FREE_BUILD.href} data-penn-cta="">{FREE_BUILD.label}</a></div>
      <p className="k-cap whyC-src">Our own count. A great hire or a great agency may do better.</p>
    </Scene>
  );
}
