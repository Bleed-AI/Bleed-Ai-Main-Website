"use client";
import { useEffect, useState, type TouchEvent } from "react";
import { css, Film, FreeButton, reduced, Scene, useSeen } from "../kit/kit";
import { ArticlePage, EmailThread, Icon, LinkedInPost } from "../exhibits";
import { BOX_SUBJECT, BOX_THREAD } from "./thread";
import Rate from "./Rate";
import "./hero.css";
import "./A.css";

/** A. The stack: four finished pieces of our work at nearly real size on one red sheet. The front one changes every 5 seconds; hover, focus, a press or the pause button stop it. */
const WORK = [
  { id: "article", name: "Article", w: 860 },
  { id: "mail", name: "Email", w: 760 },
  { id: "film", name: "Film", w: 540 },
  { id: "post", name: "Post", w: 560 },
] as const;

export default function HeroA() {
  const { ref, seen } = useSeen<HTMLDivElement>();
  const [at, setAt] = useState(0), [run, setRun] = useState(true), [held, setHeld] = useState(false), [x0, setX0] = useState<number | null>(null);
  useEffect(() => { if (reduced()) setRun(false); }, []);
  useEffect(() => {
    if (!run || held || !seen) return;
    const t = setTimeout(() => setAt((n) => (n + 1) % 4), 5000);
    return () => clearTimeout(t);
  }, [at, run, held, seen]);
  const pick = (i: number) => { setAt((i + 4) % 4); setRun(false); };
  const swipe = (e: TouchEvent) => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; setX0(null); if (Math.abs(d) > 44) pick(at + (d < 0 ? 1 : -1)); };
  const piece = (i: number) => {
    const front = i === at;
    if (i === 1) return <EmailThread subject={BOX_SUBJECT} messages={BOX_THREAD} fold={1} play={front} tools={false} end={false} />;
    if (i === 3) return <LinkedInPost />;
    if (i === 0) return <ArticlePage />;
    return <div className="heroA-film k-win"><Film src="/images/lab-hero/ovens-tall" label="A frame of our film Just say ovens: he needs an oven fixed, she fixes ovens, and neither knows it" play={front} /></div>;
  };
  return (
    <Scene className="hx heroA" label="First screen" at={0}>
      <div className="k-in heroA-top">
        <h1 className="k-h1 hx-h1">The last marketing <br />team you&rsquo;ll ever hire.</h1>
        <p className="hx-lead">For founder-led companies of 10 to 50 people. We write, post, film and answer the email replies.</p>
        <div className="heroA-do"><FreeButton /><Rate /></div>
      </div>
      <div ref={ref} className="heroA-table" onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)} onPointerLeave={() => setHeld(false)} onTouchStart={(e) => setX0(e.touches[0].clientX)} onTouchEnd={swipe}>
        <i className="k-red k-slide" style={css({ "--from": "-160px" })} />
        {WORK.map((w, i) => {
          const pos = (i - at + 4) % 4;
          return <div key={w.id} className={`heroA-piece p${pos}`} style={css({ "--w": `${w.w}px` })} inert={pos !== 0} aria-hidden={pos !== 0} onClick={pos ? () => pick(i) : undefined}><div className="k-lay" style={css({ "--i": pos === 0 ? 2 : 0 })}>{piece(i)}</div></div>;
        })}
        {WORK.map((w, i) => { const pos = (i - at + 4) % 4; return pos === 1 || pos === 3 ? <button key={w.id} type="button" className={`heroA-side s${pos}`} aria-label={`Show the ${w.name.toLowerCase()}`} tabIndex={-1} onClick={() => pick(i)} /> : null; })}
        <div className="heroA-pick" role="group" aria-label="Pick a piece of work">
          {WORK.map((w, i) => <button key={w.id} type="button" aria-pressed={i === at} onClick={() => pick(i)}>{w.name}</button>)}
          <button type="button" className="heroA-stop" aria-label={run ? "Stop changing" : "Keep changing"} onClick={() => setRun(!run)}><Icon n={run ? "pause" : "play"} s={16} fill /></button>
        </div>
      </div>
    </Scene>
  );
}
