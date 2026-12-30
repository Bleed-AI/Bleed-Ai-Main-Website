"use client";

import { useEffect, useState } from "react";
import { Btn, Strip } from "@/components/paper";
import { ASK } from "./words";
import { Slip } from "./ui";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const BLANK = <span className="sr-only">left blank</span>;

export default function Hero() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => { if (!document.hidden) setT((x) => x + 1); }, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <header className="pp-in ib-hero">
      <div className="ib-hero-l">
        <h1 className="pp-h1">Turn your website into <Strip>a lead source.</Strip></h1>
        <p className="pp-sub">People read your page and leave without a word. We build the page that answers them, a tool worth using, and a reason to tell you who they are.</p>
        <div className="ib-acts">
          <Btn href={ASK.href()}>{ASK.label}</Btn>
          <a className="pp-link" href="#try">Try the calculator</a>
        </div>
      </div>
      <div className="ib-pile" role="img" aria-label="A pile of blank visitor slips. Each one says how long somebody stayed, and nothing else.">
        <Slip aria-hidden className="is-b3" title="Who was that?" rows={[{ k: "Name", v: BLANK, blank: true }]} foot={<span className="ib-gone">Gone after 0:41</span>} />
        <Slip className="is-b2" title="Who was that?" rows={[{ k: "Name", v: BLANK, blank: true }]} foot={<span className="ib-gone">Gone after 0:09</span>} />
        <Slip
          className="is-you"
          title="Who was that?"
          rows={[
            { k: "Name", v: BLANK, blank: true },
            { k: "Company", v: BLANK, blank: true },
            { k: "What they wanted", v: BLANK, blank: true },
            { k: "Time on the page", v: <b className="ib-clock">{clock(t)}</b> },
          ]}
        />
        <p className="ib-pile-cap">Your own visit, the way most websites see it.</p>
      </div>
    </header>
  );
}
