"use client";

// The second moment. The red pen strikes a line of an old page, a piece of paper is slapped over it, four times.
// The new page carries the reader's own numbers, and the old one ends up beside it. Plays once; ends finished.

import { useCallback, useEffect, useRef, useState } from "react";
import { Section, SectionHead } from "@/components/paper";
import { money, useLead, TARGET } from "./lead";
import { calm, useSeen } from "./ui";
import { Hand, blank, runPen, wait } from "./Pen";

const EDITS = [
  { t: "Say their problem back", why: "Nobody came to be welcomed." },
  { t: "Ask for one thing", why: "\u201cLearn more\u201d leads nowhere. This one says what happens next." },
  { t: "Give them something to use", why: "Every competitor has quality, integrity and service." },
  { t: "Answer the awkward question", why: "They\u2019d ask it on the phone. Put the price on the page." },
];
const Strike = ({ d = "M2 6C28 2 62 9 98 4" }: { d?: string }) => (
  <svg className="ib-strike" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path data-strike="" d={d} /></svg>
);

function Mock({ n, days, held }: { n: number; days: number; held: number }) {
  const on = (k: number) => (n >= k ? "is-on" : "");
  const slow = days > TARGET;
  return (
    <div className="ib-pg">
      <div className="ib-pg-nav"><b>NORTHLINE FINANCIAL</b><span>Home</span><span>About</span><span>Services</span><span>News</span><span>Contact</span></div>
      <div className="ib-pg-hero">
        <div className={`ib-spot ${on(1)}`}>
          <div className="ib-old"><strong>Welcome to Northline Financial<Strike /></strong><span>Innovative, client-focused solutions for businesses of every size.</span></div>
          <div className="ib-new is-a"><strong>{slow ? `Your customers owe you money. Get it in ${TARGET} days, not ${days}.` : `You\u2019re paid in ${days} days. Let\u2019s keep it that way.`}</strong><span>{slow ? "For wholesalers who are tired of chasing invoices." : "For wholesalers whose customers pay on time, so far."}</span></div>
        </div>
        <div className={`ib-spot is-btn ${on(2)}`}>
          <div className="ib-old"><span className="ib-oldbtn">Learn more<Strike d="M4 7C30 1 60 10 97 3" /></span></div>
          <div className="ib-new is-b"><span className="ib-newbtn">{slow ? "Book a 15 minute call" : "Warn me when it slips"}</span></div>
        </div>
      </div>
      <div className={`ib-spot is-three ${on(3)}`}>
        <div className="ib-old">{["Quality", "Integrity", "Service"].map((x) => <span key={x}><i />{x}<em /><em /></span>)}<Strike d="M3 5C30 8 66 2 97 6" /></div>
        <div className="ib-new is-c"><span>How much of your money is sitting with your customers?</span>{held ? <b>{money(held)}</b> : <b className="is-q">Find out</b>}</div>
      </div>
      <div className={`ib-spot is-foot ${on(4)}`}>
        <div className="ib-old"><strong>Get in touch</strong><span>Contact us for pricing and more information.<Strike /></span></div>
        <div className="ib-new is-d"><strong>What does it cost?</strong><span>From $900 a month. No fee on money we don&apos;t bring in.</span></div>
      </div>
    </div>
  );
}

export default function PageEdits() {
  const { ref, seen } = useSeen<HTMLDivElement>(0.4);
  const { held, days, name } = useLead();
  const [n, setN] = useState(4); // pieces laid down. 4 is the finished page, also without JavaScript
  const [auto, setAuto] = useState(false);
  const [gone, setGone] = useState(false);
  const stage = useRef<HTMLDivElement>(null), hand = useRef<HTMLDivElement>(null);
  const run = useRef({ off: true });
  const slow = days > TARGET;

  const stop = useCallback(() => { run.current.off = true; setAuto(false); if (hand.current) hand.current.style.opacity = "0"; }, []);
  const play = useCallback(async () => {
    stop();
    if (calm() || !stage.current) { setN(4); return; }
    const me = { off: false }, box = stage.current, h = hand.current?.firstElementChild as HTMLElement | null;
    run.current = me;
    const lines = Array.from(box.querySelectorAll<SVGPathElement>(".ib-page [data-strike]"));
    const steps = [lines[0], lines[1], lines[2], lines[3]].map((el) => ({ el, ms: 380 }));
    blank(steps);
    setAuto(true); setN(0); setGone(false);
    await wait(500, me); setGone(true);
    await wait(1900, me);
    if (hand.current) hand.current.style.opacity = "1";
    let r = box.getBoundingClientRect(), from = { x: r.right + 40, y: r.top + r.height * 0.5 };
    for (let i = 0; i < 4; i++) {
      await runPen(box, h, [steps[i]], me, from);
      r = box.getBoundingClientRect(); from = { x: r.right - 50, y: r.top + r.height * (0.32 + i * 0.16) };
      if (h) { h.style.transition = "transform .26s cubic-bezier(.3,0,.3,1)"; const b = box.getBoundingClientRect(); h.style.transform = `translate(${from.x - b.left}px, ${from.y - b.top}px) rotate(5deg)`; }
      await wait(150, me); setN(i + 1);
      await wait(620, me);
      if (h) h.style.transition = "";
    }
    if (hand.current) hand.current.style.opacity = "0";
    await wait(500, me); setAuto(false);
  }, [stop]);

  useEffect(() => { if (seen) play(); }, [seen, play]);
  useEffect(() => () => { run.current.off = true; }, []);
  // the slip in the margin steps aside while the hand is out
  useEffect(() => { document.documentElement.toggleAttribute("data-ib-pen", auto); return () => document.documentElement.removeAttribute("data-ib-pen"); }, [auto]);
  const pick = (k: number) => { stop(); setGone(k === 0); setN(k); };
  const asks = n === 4 && !auto;

  return (
    <Section id="page">
      <div ref={ref} className="ib-edits">
        <div className="ib-edits-l">
          <SectionHead title="The page people read and leave, four changes later." />
          <ol>
            {EDITS.map((e, i) => (
              <li key={e.t} className={`${n > i ? "is-on" : ""} ${n === i + 1 ? "is-now" : ""}`}>
                <button type="button" onClick={() => pick(i + 1)} aria-pressed={n > i} data-press="the new page"><b>{e.t}</b><span>{e.why}</span></button>
              </li>
            ))}
          </ol>
          <button type="button" className={`ib-mini ${asks ? "is-in" : ""}`} onClick={play} data-press="play it again">
            <span className="ib-mini-w" aria-hidden="true"><span className="ib-mini-s"><Mock n={0} days={days} held={held} /></span></span>
            <span className="pp-link">Play it again</span>
          </button>
        </div>
        <p className="ib-cap" aria-hidden="true">{n > 0 && <b key={n}>{EDITS[n - 1].t}</b>}</p>
        <div ref={stage} className="ib-page-w">
          <div className={`pp-win ib-page ${auto && n ? `hit${n % 2}` : ""}`}>
            <div className="pp-win-bar"><i /><i /><i /><b>northline.example</b><span className="pp-ex">Example, made-up firm</span></div>
            <Mock n={n} days={days} held={held} />
            <div className={`ib-visitor ${asks ? (slow ? "is-asks" : "is-uses") : n === 4 ? "is-asks is-wait" : gone ? "is-gone" : ""}`} aria-hidden="true">
              <svg viewBox="0 0 24 28"><path d="M3 2l17 12.5-7.6 1.2 4.3 8.2-3.6 1.9-4.2-8.4L3 22.8z" /></svg>
              <span>{n < 4 ? "Gone after 0:14" : <><em>{name || "Somebody"}</em>{slow ? ", Thursday 10:00?" : ", no call needed"}</>}</span>
            </div>
          </div>
          <div ref={hand} className="ib-hand-w is-small" style={{ opacity: 0 }}><Hand /></div>
        </div>
      </div>
    </Section>
  );
}
