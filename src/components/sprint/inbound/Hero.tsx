"use client";

// The first screen. The red pen writes down everything this page knows about the reader, which is almost nothing,
// and circles the blank where the name should be. The top of the slip keeps counting.

import { useEffect, useRef, useState } from "react";
import { Btn } from "@/components/paper";
import { ASK } from "./words";
import { Loop, Slip, calm } from "./ui";
import { Hand, Written, finish, leave, rest, runPen, useLetters, wait } from "./Pen";
import { readWords, timeWords, useSeenSoFar, useWatch } from "./watch";

export default function Hero() {
  useWatch();
  const s = useSeenSoFar();
  const ready = !!useLetters();
  const box = useRef<HTMLDivElement>(null), hand = useRef<HTMLDivElement>(null);
  const [wrote, setWrote] = useState(false);

  useEffect(() => {
    const b = box.current, h = hand.current?.firstElementChild as HTMLElement | null;
    if (!ready || !b) return;
    const inks = Array.from(b.querySelectorAll<SVGSVGElement>("[data-ink]")), loop = b.querySelector<SVGPathElement>(".ib-loop path");
    const steps = [...inks.map((el) => ({ el, ms: 620 })), { el: loop, ms: 760 }];
    const stop = { off: false };
    const settle = () => rest(h, b, loop);
    if (calm()) { finish(steps); settle(); setWrote(true); }
    else (async () => {
      await wait(250, stop);
      const r = b.getBoundingClientRect();
      await runPen(b, h, steps, stop, { x: r.right + 260, y: r.bottom + 160 });
      if (!stop.off) { setWrote(true); settle(); await wait(500, stop); leave(h); }
    })();
    window.addEventListener("resize", settle);
    return () => { stop.off = true; window.removeEventListener("resize", settle); };
  }, [ready]);

  // the first three values hold still while the pen writes them
  const v = wrote ? s : { secs: 3, read: 0, pressed: "" };
  return (
    <header className="pp-in ib-hero">
      <div className="ib-hero-l">
        <h1 className="pp-h1">Turn your website into a lead source.</h1>
        <p className="pp-sub">People read your page and leave without a word. We build one that gives them a reason to say who they are.</p>
        <div className="ib-acts">
          <Btn href={ASK.href()} data-press="the free build">{ASK.label}</Btn>
          <a className="pp-link" href="#try" data-press="a link">Or try one first</a>
        </div>
      </div>
      <div ref={box} className="ib-pile">
        <div className="ib-slip is-b3" aria-hidden="true" />
        <div className="ib-slip is-b2" aria-hidden="true" />
        <Slip
          className="is-you"
          title="Who was that?"
          rows={[
            { k: "Stayed", v: <Written key={`a${wrote}`} hidden={!wrote} text={timeWords(v.secs)} /> },
            { k: "Read", v: <Written key={`b${wrote}`} hidden={!wrote} text={readWords(v.read)} /> },
            { k: "Pressed", v: <Written key={`c${wrote}`} hidden={!wrote} text={v.pressed || "nothing"} /> },
            { k: "Name", v: <><span className="sr-only">not known</span><Loop /></> },
          ]}
        />
        <div ref={hand} className="ib-hand-w"><Hand /></div>
      </div>
      <p className="ib-pile-cap">That slip is you, right now. It is all a normal page finds out.</p>
    </header>
  );
}
