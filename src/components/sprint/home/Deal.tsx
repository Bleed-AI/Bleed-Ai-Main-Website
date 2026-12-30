"use client";

import { useRef } from "react";
import { FREE_BUILD } from "@/lib/offer";
import { Arrow } from "@/components/paper/Pieces";
import { useScene } from "./kit";

/** The burned buyer, answered in the open, with the free build as the answer. The red hand ticks the four promises. */
const KEEP = ["You see our work before you pay", "No contract, stop any month", "You keep the list, the emails, the replies and the domains", "One page a month: what ran and what came back, good or bad"];
export default function Deal() {
  const ref = useRef<HTMLDivElement>(null);
  const { step } = useScene(ref, [400, 480, 480, 480, 500], { threshold: 0.45 });
  return (
    <section id="how-it-works" className="pp-sec sh-deal">
      <div className="pp-in" ref={ref}>
        <div>
          <h2 className="pp-h2 sh-big2">Burned by an agency before?</h2>
          <p className="pp-sub">Then start with the free one. Pick a thing, and a person writes back within one working day with the day you&apos;ll have it. It&apos;s yours either way.</p>
          <a href={FREE_BUILD.href} data-penn-cta="" className="pp-btn">{FREE_BUILD.label}<Arrow /></a>
        </div>
        <div className="sh-pad">
          <span className="pp-tape" aria-hidden="true" />
          <ul>{KEEP.map((k, i) => <li key={k} className={step > i ? "is-on" : ""}><svg viewBox="0 0 34 30" aria-hidden="true"><path d="M4 16C8 19 11 23 13 27C17 16 23 8 31 3" /></svg>{k}</li>)}</ul>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={`sh-hand2 h${Math.min(step, 4)}`} src="/images/paper/hand.webp" alt="" width={560} height={578} loading="lazy" />
        </div>
      </div>
    </section>
  );
}
