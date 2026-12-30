"use client";

import { useEffect, useRef, useState } from "react";
import { TornEdge } from "@/components/paper/Pieces";
import Glyph from "./Glyph";
import { JOBS } from "./jobs";
import { css, wide, NameField, Person, Say, useName, useScene } from "./kit";

/**
 * The showpiece. A company of three at night. The other thirty windows light up one by one, each with an empty chair
 * and the piece of work that got done. The chairs stay empty: nobody was hired. Then the name on the roof comes on.
 * Press a window to read what that job does and, where we have it, something that really happened.
 */
// the order the windows light in: scattered, the way a real building does it
const ORDER = [14, 3, 21, 8, 27, 0, 17, 11, 24, 5, 19, 29, 2, 13, 26, 7, 22, 10, 16, 1, 28, 12, 6, 23, 18, 4, 25, 9, 20, 15];
const WAITS = [500, 340, 300, 260, 220, ...Array(25).fill(125), 400];
const REAL = JOBS.map((j, i) => (j.real ? i : -1)).filter((i) => i >= 0);

export default function Building() {
  const box = useRef<HTMLDivElement>(null);
  const roof = useName("YOUR COMPANY");
  const { step, still, on } = useScene(box, WAITS, { threshold: 0.3 });
  const lit = Math.min(30, step);
  const done = step > 30;
  const [pick, setPick] = useState<number | null>(null);
  const [turn, setTurn] = useState(0);
  // after the last light: the card walks through the things that really happened, until somebody presses a window
  useEffect(() => {
    if (!done || still || !on || pick !== null) return;
    const t = setTimeout(() => setTurn((n) => (n + 1) % REAL.length), 4200);
    return () => clearTimeout(t);
  }, [done, still, on, pick, turn]);
  const newest = lit ? ORDER[Math.min(lit, 5) - 1] : null;
  const show = pick ?? (done ? REAL[turn] : newest);
  const job = show === null ? null : JOBS[show];

  return (
    <section id="thirty" className="pp-sec is-band pp-tone-ink sh-night">
      <TornEdge tone="ink" seed={31} />
      <div className="pp-in sh-night-in" ref={box}>
        <div className="sh-night-words">
          <h2 className="pp-h2 sh-big2">Three people work here.<span className={done ? "is-on" : ""}> From the street, nobody can tell.</span></h2>
          <p className="pp-sub">Yours may be forty. Either way we do these thirty jobs, the chairs stay empty, and you hire nobody.</p>
          <div className="sh-count" aria-hidden="true"><b>3</b><span>people</span><b className="is-red">{lit}</b><span>{lit === 1 ? "job" : "jobs"} done</span></div>
          <div className="sh-card" aria-live="off">
            {job ? (
              <div key={job.id}>
                <Glyph id={job.id} />
                <div><b>{job.name}</b><p>{job.does}</p>{job.real && <p className="sh-real"><em>This happened:</em> {job.real}</p>}</div>
              </div>
            ) : <div className="is-empty"><p>Five past six. Everybody&apos;s job is done except the marketing.</p></div>}
          </div>
        </div>
        <NameField id="sh-name-roof" label="Put your name on the roof" dark after="That's you. Keep scrolling, you're everywhere." />
        <div className="sh-town">
          <i className="sh-back a" aria-hidden="true" /><i className="sh-back b" aria-hidden="true" />
          <div className="sh-tower-w">
          {/* every job that gets done pulls the name a little higher */}
          <div className="sh-gantry" aria-hidden="true" style={css({ "--up": (done ? 30 : lit) / 30, "--n": wide(roof) })}><u /><u /><s /><div className={`sh-roof ${done ? "is-on" : ""}`}><i /><i /><span>{roof}</span></div></div>
          <div className="sh-tower">
            <ul className="sh-wins" aria-label="The thirty jobs">
              {JOBS.map((j, i) => {
                const isLit = ORDER.indexOf(i) < lit;
                return (
                  <li key={j.id}>
                    <button type="button" className={`sh-win ${isLit ? "is-lit" : ""} ${show === i && isLit ? "is-now" : ""}`} aria-label={`${j.name}: ${j.does}`} aria-pressed={pick === i} onClick={() => setPick(pick === i ? null : i)} onPointerEnter={(e) => e.pointerType === "mouse" && isLit && setPick(i)} onPointerLeave={(e) => e.pointerType === "mouse" && setPick(null)}>
                      <i className="sh-chair" /><Glyph id={j.id} />
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="sh-ground" aria-hidden="true">
              <div className="sh-win3"><Person legs={false} arms="desk" hair="short" top="#C4161C" face="smile" /><i /></div>
              <div className="sh-win3"><Person legs={false} arms="desk" hair="bun" hairTone="#5A3423" tone="#C99F78" top="#17171A" /><i /></div>
              <div className="sh-win3"><Person legs={false} arms="desk" hair="curl" tone="#8E6245" top="#6A6558" face="smile" /><i /></div>
              <div className="sh-door" />
            </div>
          </div>
          </div>
          <div className="sh-street" aria-hidden="true">
            <div className="sh-pass">
              <Say key={done ? "b" : "a"} tail="right" red={done}>{done ? "Oh, them. They're everywhere lately." : "Who's that?"}</Say>
              <Person hair="cap" hairTone="#C4161C" top="#55555F" arms={done ? "point" : "down"} face={done ? "wow" : "flat"} />
              <Person hair="bob" hairTone="#3A2A22" tone="#C99F78" top="#F4F1EA" face={done ? "smile" : "flat"} />
            </div>
          </div>
        </div>
      </div>
      <p className="sh-we pp-in">Bleed AI is three people too. AI does the drafting and the counting. You approve every piece of content.</p>
    </section>
  );
}
