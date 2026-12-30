"use client";

// The first screen. A card with everything this page knows about the reader, which is almost nothing: how long, how far, what
// they pressed. It keeps counting. Where the name should be there is one empty red field.

import { Btn } from "@/components/paper";
import { ASK } from "./words";
import { Blank, Slip } from "./ui";
import { Value } from "./Value";
import { readWords, timeWords, useSeenSoFar, useWatch } from "./watch";

export default function Hero() {
  useWatch();
  const s = useSeenSoFar();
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
      <div className="ib-pile on">
        <div className="mv-lay">
          <Slip
            live
            title="Who was that?"
            rows={[
              { k: "Stayed", v: <Value text={timeWords(s.secs)} /> },
              { k: "Read", v: <Value text={readWords(s.read)} /> },
              { k: "Pressed", v: <Value text={s.pressed || "nothing"} /> },
              { k: "Name", v: <Blank /> },
            ]}
          />
        </div>
      </div>
      <p className="ib-pile-cap">That card is you, right now. It is all a normal page finds out.</p>
    </header>
  );
}
