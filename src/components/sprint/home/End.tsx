"use client";

import { useRef } from "react";
import { ENDING, FREE_BUILD } from "@/lib/offer";
import { Arrow } from "@/components/paper/Pieces";
import { Person, Say, useName, useScene } from "./kit";

/** The locked last words, drawn: two people on a street, one asks, the other says your name. */
export default function End() {
  const ref = useRef<HTMLDivElement>(null);
  const you = useName("Your company");
  const { step } = useScene(ref, [700, 1500, 900], { threshold: 0.4 });
  return (
    <section id="final-cta" className="pp-sec sh-end">
      <div className="pp-in" ref={ref}>
        <div className="sh-street2" aria-hidden="true">
          <div><Say tail="left" className={step >= 1 ? "" : "is-off"}>Know anyone good?</Say><Person hair="bob" hairTone="#3A2A22" top="#6A6558" face={step >= 2 ? "smile" : "calm"} /></div>
          <div><Say tail="right" red className={step >= 2 ? "" : "is-off"}>{you}.</Say><Person hair="cap" hairTone="#C4161C" tone="#C99F78" top="#17171A" arms={step >= 2 ? "point" : "down"} face="smile" flip /></div>
        </div>
        <h2 className="pp-h2 sh-big2">{ENDING.title}</h2>
        <p className="pp-sub">{ENDING.sub}</p>
        <a href={FREE_BUILD.href} data-penn-cta="" className="pp-btn">{FREE_BUILD.label}<Arrow /></a>
        <a href="/book-call/" className="pp-link">or talk to Taha for 15 minutes</a>
      </div>
    </section>
  );
}
