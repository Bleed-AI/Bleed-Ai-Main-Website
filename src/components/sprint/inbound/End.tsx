"use client";

// The ending of this page. The slip from the top comes back filled in with this visit. If the reader typed a name it is
// on the slip. If they did not, the blank is still circled.

import { useEffect, useRef, useState } from "react";
import { Btn, Section } from "@/components/paper";
import { ASK, type Build } from "./words";
import { EXAMPLE, useLead } from "./lead";
import { Loop, Slip, calm, useSeen } from "./ui";
import { Hand, Written, finish, leave, rest, runPen, useLetters, wait } from "./Pen";
import { readWords, timeWords, useSeenSoFar, type Seen } from "./watch";

const PICKS: { b: Build; t: string }[] = [{ b: "landing-page", t: "A landing page" }, { b: "calculator", t: "A calculator or quiz" }, { b: "article", t: "An article" }];

export default function End() {
  const l = useLead();
  const live = useSeenSoFar();
  const ready = !!useLetters();
  const { ref, seen } = useSeen<HTMLDivElement>(0.5);
  const [got, setGot] = useState<Seen | null>(null);
  const hand = useRef<HTMLDivElement>(null);
  const known = l.name && l.name !== EXAMPLE.name ? l.name : "";
  const short = known.length > 24 ? known.split(/\s/)[0].slice(0, 24) : known; // the slip has room for one line
  const s = got ?? live;
  useEffect(() => { if (seen) setGot((g) => g ?? live); }, [seen, live]);

  useEffect(() => {
    const b = ref.current, h = hand.current?.firstElementChild as HTMLElement | null;
    if (!got || !ready || !b) return;
    const steps = [...Array.from(b.querySelectorAll<SVGSVGElement>("[data-ink]")).map((el) => ({ el, ms: 560 })), { el: b.querySelector<SVGPathElement>(".ib-loop path"), ms: 760 }].filter((x) => x.el);
    const last = steps[steps.length - 1]?.el, stop = { off: false };
    const settle = () => rest(h, b, last);
    if (calm()) { finish(steps); settle(); }
    else (async () => {
      await wait(200, stop);
      const r = b.getBoundingClientRect();
      await runPen(b, h, steps, stop, { x: r.right + 220, y: r.bottom + 120 });
      if (!stop.off) { settle(); await wait(700, stop); leave(h); }
    })();
    window.addEventListener("resize", settle);
    return () => { stop.off = true; window.removeEventListener("resize", settle); };
  }, [got, ready, ref, known]);

  return (
    <Section id="first" tone="red" seed={21} className="ib-end">
      <div className="ib-end-g">
        <div>
          <h2 className="pp-h2">{known ? `That was ${known}.` : "You came all this way, and we still don\u2019t know your name."}</h2>
          <p className="pp-sub">{known ? "A normal page would never have found out. Yours can." : "Your visitors do the same to you every day."} We&apos;ll build the first piece for your site free, before you pay us anything.</p>
          <div className="ib-acts"><Btn plain href={ASK.href()} data-press="the free build">{ASK.label}</Btn></div>
          <p className="ib-end-p">Or start with: {PICKS.map((p, i) => <span key={p.b}>{i > 0 && ", "}<a className="pp-link" href={ASK.href(p.b)} data-press="the free build">{p.t.toLowerCase()}</a></span>)}</p>
        </div>
        <div ref={ref} className="ib-pile">
          <Slip
            className="is-you"
            title={known ? <s>Who was that?</s> : "Who was that?"}
            rows={[
              { k: "Stayed", v: <Written hidden={!got} text={timeWords(s.secs)} /> },
              { k: "Read", v: <Written hidden={!got} text={readWords(s.read)} /> },
              { k: "Longest at", v: <Written hidden={!got} text={s.spot || "the top"} /> },
              ...(l.touched ? [{ k: "Paid after", v: <Written hidden={!got} text={`${l.days} days`} /> }] : []),
              { k: "Name", v: known ? <Written key={short} hidden={!got} text={short} /> : <><span className="sr-only">not known</span><Loop /></> },
            ]}
          />
          <div ref={hand} className="ib-hand-w"><Hand /></div>
        </div>
      </div>
      <p className="ib-end-n">This slip is only in your browser. Close the page and it&apos;s gone.</p>
    </Section>
  );
}
