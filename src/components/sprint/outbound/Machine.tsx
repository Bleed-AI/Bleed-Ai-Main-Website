"use client";
import { useEffect, useMemo, useState } from "react";
import { INFRA, LENGTH_ARTICLE } from "./data";
import { rng, useSeen } from "./useSeen";

/* Two scenes, one at a time, straight on the black. Each plays once by itself and can be pressed. */

/** The same 60 companies in three people databases, added one after another: 39, 43, 47. Which figure is which is drawn, the counts are real. */
const TOOLS = [{ t: "One tool", n: 39 }, { t: "Two", n: 43 }, { t: "Three", n: 47 }];
function Finder() {
  const { ref, seen, calm } = useSeen<HTMLDivElement>(0.4);
  const [k, setK] = useState(2);
  useEffect(() => { if (!seen || calm) return; setK(0); const a = [setTimeout(() => setK(1), 1300), setTimeout(() => setK(2), 2300)]; return () => a.forEach(clearTimeout); }, [seen, calm]);
  const spots = useMemo(() => { const r = rng(5), a = Array.from({ length: 60 }, (_, i) => i); for (let j = 59; j > 0; j--) { const m = Math.floor(r() * (j + 1)); [a[j], a[m]] = [a[m], a[j]]; } return a; }, []);
  return (
    <div ref={ref} className="ox-scene">
      <div className="ox-scenehead">
        <h3>60 companies. Three tools. 13 with nobody to write to.</h3>
        <p>Those 13 stay on the list, and we look for them by hand.</p>
      </div>
      <div className="ox-crowd" aria-hidden="true">{spots.map((id, i) => <svg key={i} viewBox="0 0 20 24" className={id < TOOLS[k].n ? "in" : ""} style={{ transitionDelay: `${(i % 20) * 18}ms` }}><path d="M10 11.5a4.6 4.6 0 1 0-.1-9.2 4.6 4.6 0 0 0 .1 9.2ZM1.8 22.4c.4-5.6 3.6-8.4 8.2-8.4s7.8 2.8 8.2 8.4Z" /></svg>)}</div>
      <div className="ox-chips" role="group" aria-label="People databases, added one by one">{TOOLS.map((x, i) => <button key={x.t} type="button" aria-pressed={k === i} onClick={() => setK(i)}>{x.t}<b>{x.n}</b></button>)}</div>
    </div>
  );
}

/** Our own inbox test, 1 September 2026: the same pitch at 54 and at 84 words. */
const LEN = [{ w: 54, g: 92.6, m: 85.2 }, { w: 84, g: 81.0, m: 9.5 }];
export function Doors() {
  const { ref, seen, calm } = useSeen<HTMLDivElement>(0.5);
  const [i, setI] = useState(1); const x = LEN[i];
  useEffect(() => { if (!seen || calm) return; setI(0); const t = setTimeout(() => setI(1), 1500); return () => clearTimeout(t); }, [seen, calm]);
  const door = (name: string, src: string, v: number) => (
    <figure className="ox-door">
      <div aria-hidden="true"><i style={{ height: `${100 - v}%` }} /></div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <figcaption><img src={src} width={22} height={22} alt="" loading="lazy" />{name}<b>{v}%</b></figcaption>
    </figure>
  );
  return (
    <div ref={ref} className="ox-scene is-doors">
      <div className="ox-scenehead">
        <h3>30 more words, and Microsoft shuts the door.</h3>
        <p>The same pitch at two lengths, and how much of it reached the inbox in our own test. <a className="pp-link" href={LENGTH_ARTICLE}>Read the test</a></p>
        <div className="ox-chips" role="group" aria-label="Length of the email">{LEN.map((l, k) => <button key={l.w} type="button" aria-pressed={i === k} onClick={() => setI(k)}>{l.w} words</button>)}</div>
      </div>
      <div className={`ox-letter ${i ? "is-long" : ""}`} aria-hidden="true">{Array.from({ length: 11 }, (_, k) => <i key={k} className={k > 6 ? "x" : ""} style={{ width: `${[38, 92, 78, 96, 64, 88, 40, 94, 70, 90, 46][k]}%` }} />)}</div>
      {door("Gmail", "/images/outbound/brand/gmail.png", x.g)}
      {door("Microsoft 365", "/images/outbound/brand/outlook.svg", x.m)}
    </div>
  );
}

export default function Machine() {
  return (
    <div className="ox-machine is-joined">
      <h2 className="ox-mh">Who we find, and what reaches the inbox.</h2>
      <div className="ox-pair">
        <Finder />
        <Doors />
      </div>
      <div className="ox-rest">
        <p>Your own domain never sends a cold email. Each person gets one email, one follow-up and a LinkedIn request. When they answer, everything else stops.</p>
        <a href={INFRA} target="_blank" rel="noopener">See the whole machine<svg className="pp-arrow" viewBox="0 0 24 14" aria-hidden="true"><path d="M1.5 7.4C7 6.6 14 7.3 22 7M16.6 1.6C18.2 3.8 20 5.6 22.3 7 20 8.4 18.4 10.2 16.9 12.4" /></svg></a>
      </div>
    </div>
  );
}
