"use client";

import { useEffect, useState } from "react";
import InkName from "@/components/ink/InkName";
import type { Ink } from "@/components/ink/ink";
import { Arrow } from "@/components/paper/Pieces";
import { ENDING, FREE_BUILD } from "@/lib/offer";

/** The last words of the homepage, beside the answer the page opened with. If the visitor wrote a name in, it is that name. */
export default function Ending({ first }: { first: Ink }) {
  const [ink, setInk] = useState(first);
  useEffect(() => { const f = (e: Event) => setInk((e as CustomEvent<Ink>).detail); window.addEventListener("wi-name", f); return () => window.removeEventListener("wi-name", f); }, []);
  const own = ink !== first;
  return (
    <section id="final-cta" className="pp-sec" data-penn="close">
      <div className="pp-in wi-end">
        <div className="rv">
          <h2 className="pp-h2">{ENDING.title}</h2>
          <p className="pp-sub mt-3">{ENDING.sub}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={own ? `${FREE_BUILD.href}?for=${encodeURIComponent(ink.text)}` : FREE_BUILD.href} data-penn-cta="" className="pp-btn">{FREE_BUILD.label}<Arrow /></a>
            <a className="pp-link" href="/book-call/">or book a call</a>
          </div>
          <p className="wi-what">One finished piece of work for your company. Two minutes to ask, no card.</p>
        </div>
        <div className="pp-sheet wi-endcard rv" style={{ "--rot": "0.8deg", "--d": "100ms" } as React.CSSProperties} aria-hidden="true">
          <span className="pp-ex wi-endex">Example</span>
          <div className="pp-ask">We need help. Who should we call?</div>
          <p className="wi-call">I&apos;d call</p>
          <InkName ink={ink} id="wi-ink-end" />
          <svg className="wi-endline" viewBox="0 0 300 10" preserveAspectRatio="none"><path d="M3 6.5C60 3.6 130 4.2 180 5.2 226 6 262 5 297 3.4" /></svg>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <span className="wi-endhand"><svg viewBox="0 0 560 578"><path d="M334 572L556 494L1500 1590L1130 1590Z" /></svg><img src="/images/paper/hand.webp" alt="" width={560} height={578} loading="lazy" /></span>
        </div>
      </div>
    </section>
  );
}
