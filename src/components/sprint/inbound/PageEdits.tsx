"use client";

// The second moment: an old page, and four pieces of paper laid over it. Plays once, ends on the new page.
// Every step is a button, so the reader can put the old page back.

import { useCallback, useEffect, useRef, useState } from "react";
import { Section, SectionHead } from "@/components/paper";
import { money, useLead } from "./lead";
import { calm, useSeen } from "./ui";

const EDITS = [
  { cut: "“Welcome to Northline Financial”", why: "Nobody came to be welcomed. They came with a problem, so the first line says it back to them." },
  { cut: "“Learn more”", why: "It leads nowhere. Ask for one thing, and say how long it takes." },
  { cut: "“Quality. Integrity. Service.”", why: "Every competitor says the same three words. Give people something to use." },
  { cut: "“Contact us for pricing”", why: "Answer what they would ask on the phone, price included." },
];
const NEW = ["Say their problem back", "Ask for one thing", "Give them something to use", "Answer the awkward question"];

export default function PageEdits() {
  const { ref, seen } = useSeen<HTMLDivElement>(0.4);
  const { held, sales } = useLead();
  const [n, setN] = useState(4); // pieces laid down. 4 is the finished page, also without JavaScript
  const [auto, setAuto] = useState(false);
  const [gone, setGone] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const stop = useCallback(() => { timers.current.forEach(clearTimeout); timers.current = []; setAuto(false); }, []);

  const play = useCallback(() => {
    stop();
    if (calm()) { setN(4); return; }
    setAuto(true); setN(0); setGone(false);
    const at = (ms: number, f: () => void) => timers.current.push(setTimeout(f, ms));
    at(900, () => setGone(true));
    [2900, 4200, 5500, 6800].forEach((ms, i) => at(ms, () => setN(i + 1)));
    at(7600, () => setAuto(false));
  }, [stop]);

  useEffect(() => { if (seen) play(); }, [seen, play]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const pick = (k: number) => { stop(); setGone(k === 0); setN(k); };
  const on = (k: number) => (n >= k ? "is-on" : "");

  return (
    <Section id="page">
      <div ref={ref} className="ib-edits">
        <div className="ib-edits-l">
          <SectionHead title="The page people read and leave, four changes later." />
          <ol>
            {EDITS.map((e, i) => (
              <li key={e.cut} className={`${on(i + 1)} ${n === i + 1 ? "is-now" : ""}`}>
                <button type="button" onClick={() => pick(i + 1)} aria-pressed={n >= i + 1}>
                  <s>{e.cut}</s>
                  <b>{NEW[i]}</b>
                </button>
                <p>{e.why}</p>
              </li>
            ))}
          </ol>
          <div className="ib-edits-b">
            <button type="button" className="pp-link" onClick={() => pick(n === 0 ? 4 : 0)}>{n === 0 ? "Lay the new page back" : "Show me the old page"}</button>
            <button type="button" className="pp-link" onClick={play}>Play it again</button>
          </div>
        </div>

        <div className="ib-page-w">
          <div className={`pp-win ib-page n${n} ${auto ? "is-auto" : ""}`}>
            <div className="pp-win-bar"><i /><i /><i /><b>northline.example</b><span className="pp-ex">Example, made-up firm</span></div>
            <div className="ib-pg">
              <div className="ib-pg-nav"><b>NORTHLINE FINANCIAL</b><span>Home</span><span>About</span><span>Services</span><span>News</span><span>Contact</span></div>
              <div className="ib-pg-hero">
                <div className={`ib-spot ${on(1)}`}>
                  <div className="ib-old"><strong>Welcome to Northline Financial</strong><span>Innovative, client-focused solutions for businesses of every size.</span></div>
                  <div className="ib-new is-a"><strong>Your customers owe you money. Get it in 30 days, not 52.</strong><span>For wholesalers who are tired of chasing invoices.</span></div>
                </div>
                <div className={`ib-spot is-btn ${on(2)}`}>
                  <div className="ib-old"><span className="ib-oldbtn">Learn more</span></div>
                  <div className="ib-new is-b"><span className="ib-newbtn">Book a 15 minute call</span></div>
                </div>
              </div>
              <div className={`ib-spot is-three ${on(3)}`}>
                <div className="ib-old">{["Quality", "Integrity", "Service"].map((x) => <span key={x}><i />{x}<em /><em /></span>)}</div>
                <div className="ib-new is-c"><span>How much of your money is sitting with your customers?</span><b>{sales ? money(held) : "$342,000"}</b><small>Put your numbers in</small></div>
              </div>
              <div className={`ib-spot is-foot ${on(4)}`}>
                <div className="ib-old"><strong>Get in touch</strong><span>Contact us for pricing and more information.</span></div>
                <div className="ib-new is-d"><strong>What does it cost?</strong><span>From $900 a month. No fee on money we don&apos;t bring in.</span></div>
              </div>
            </div>
            <div className={`ib-visitor ${n === 4 ? "is-asks" : gone ? "is-gone" : ""}`} aria-hidden="true">
              <svg viewBox="0 0 24 28"><path d="M3 2l17 12.5-7.6 1.2 4.3 8.2-3.6 1.9-4.2-8.4L3 22.8z" /></svg>
              <span>{n === 4 ? "Thursday, 10:00?" : "Gone after 0:14"}</span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
