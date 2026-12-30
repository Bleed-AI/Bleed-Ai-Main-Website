"use client";

// The ending of this page. The card from the top comes back filled in with this visit. If the reader typed a name it stands
// in the red field. If they did not, the field is still empty.

import { useEffect, useState } from "react";
import { Btn, Section } from "@/components/paper";
import { ASK, type Build } from "./words";
import { EXAMPLE, useLead } from "./lead";
import { Blank, Slip, useSeen } from "./ui";
import { Value } from "./Value";
import { readWords, timeWords, useSeenSoFar, type Seen } from "./watch";

const PICKS: { b: Build; t: string }[] = [{ b: "landing-page", t: "A landing page" }, { b: "calculator", t: "A calculator or quiz" }, { b: "article", t: "An article" }];

export default function End() {
  const l = useLead();
  const live = useSeenSoFar();
  const { ref, seen } = useSeen<HTMLDivElement>(0.5);
  const [got, setGot] = useState<Seen | null>(null);
  const known = l.name && l.name !== EXAMPLE.name ? l.name : "";
  const short = known.length > 24 ? known.split(/\s/)[0].slice(0, 24) : known; // the card has room for one line
  const s = got ?? live;
  useEffect(() => { if (seen) setGot((g) => g ?? live); }, [seen, live]);

  return (
    <Section id="first" tone="red" seed={21} className="ib-end">
      <div className="ib-end-g">
        <div>
          <h2 className="pp-h2">{known ? `That was ${known}.` : "You came all this way, and we still don\u2019t know your name."}</h2>
          <p className="pp-sub">{known ? "A normal page would never have found out. Yours can." : "Your visitors do the same to you every day."} We&apos;ll build the first piece for your site free, before you pay us anything.</p>
          <div className="ib-acts"><Btn plain href={ASK.href()} data-press="the free build">{ASK.label}</Btn></div>
          <p className="ib-end-p">Or start with: {PICKS.map((p, i) => <span key={p.b}>{i > 0 && ", "}<a className="pp-link" href={ASK.href(p.b)} data-press="the free build">{p.t.toLowerCase()}</a></span>)}</p>
        </div>
        <div ref={ref} className={`ib-pile ${seen ? "on" : ""}`}>
          <div className="mv-lay">
            <Slip
              title="Who was that?"
              rows={[
                { k: "Stayed", v: <Value text={timeWords(s.secs)} /> },
                { k: "Read", v: <Value text={readWords(s.read)} /> },
                { k: "Longest at", v: <Value text={s.spot || "the top"} /> },
                ...(l.touched ? [{ k: "Paid after", v: <Value text={`${l.days} days`} /> }] : []),
                { k: "Name", v: <Blank name={short} /> },
              ]}
            />
          </div>
        </div>
      </div>
      <p className="ib-end-n">This card is only in your browser. Close the page and it&apos;s gone.</p>
    </Section>
  );
}
