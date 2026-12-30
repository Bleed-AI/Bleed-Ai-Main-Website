"use client";
import { useRef, useState } from "react";
import { css, Scene } from "../kit/kit";
import PennBody, { type PennHandle } from "./PennBody";
import MailWin from "./Mail";
import "./sec.css";
import "./D.css";

/**
 * D. Four words. A tiny reply, and everything Penn opened before he answered it: a colleague's email, her website, a job ad, his own note. Each fact
 * in his answer is a button that lifts the sheet it came from. The person and papers are an example; the four kinds of source are what he really
 * reads (deep-brain/BRAIN.md sections 1 and 2, yes-research.cjs, contact_memory). 234 of 260 = messages he wrote on our own campaigns, 18 Nov to
 * 30 Dec 2026, where he recorded at least one looked-up fact with its source (penn_cases, counted 30 Dec).
 */
type Id = "tom" | "site" | "job" | "note";
const SIDE: Record<Id, number> = { tom: -1, note: -1, site: 1, job: 1 };

export default function D() {
  const [on, setOn] = useState<Id>("tom"), penn = useRef<PennHandle>(null);
  const pick = (id: Id) => { setOn(id); const r = penn.current?.rig(); r?.lookAt({ x: SIDE[id] * 0.95, y: id === "tom" || id === "site" ? -0.35 : -0.8 }); r?.push(-1.6); };
  const F = ({ id, children }: { id: Id; children: string }) => <span role="button" tabIndex={0} className="pnD-f" aria-pressed={on === id} onClick={() => pick(id)} onPointerEnter={(e) => { if (e.pointerType === "mouse") pick(id); }} onFocus={() => pick(id)}>{children}</span>;
  const sheet = (id: Id, i: number) => ({ "data-on": on === id ? "" : undefined, onPointerEnter: (e: React.PointerEvent) => { if (e.pointerType === "mouse") pick(id); }, onClick: () => pick(id), style: css({ "--i": i }) });
  return (
    <Scene className="pnD" label="What Penn reads before he answers">
      <div className="k-in">
        <h2 className="k-h2 pnD-h">She wrote four words. <span className="k-soft">Penn read all of this before he answered.</span></h2>
        <div className="pnD-t">
          <div className="k-red k-slide pnD-red" aria-hidden="true" />
          <article className="k-win k-lay pnD-s is-tom" {...sheet("tom", 0)}><span className="k-cap">Email from Tom, her colleague, 9 December</span><p>Can&apos;t do this month, sorry. We just <mark>won the county schools contract</mark> and it&apos;s all hands here.</p></article>
          <article className="k-sheet is-paper k-lay pnD-s is-note" {...sheet("note", 1)}><span className="k-cap">Penn&apos;s own note, 14 October</span><p>Ruth Adeyemi, runs the company. <mark>Doesn&apos;t do phone calls.</mark> Writes back in the evening.</p></article>
          <article className="k-win k-lay pnD-s is-site" {...sheet("site", 1)}><span className="k-cap">Her website, home page</span><p className="is-big">Cleaning you never have to think about.</p><p><mark>Offices, clinics and warehouses</mark> across four counties since 2009.</p></article>
          <article className="k-win k-lay pnD-s is-job" {...sheet("job", 2)}><span className="k-cap">Job ad, posted 4 days ago</span><p className="is-mid">Night cleaner, <mark>12 positions</mark></p><p>Nine primary schools. Starts in January. Own transport a plus.</p></article>
          <div className="pnD-c">
            <div className="pnD-penn" data-penn-stage=""><PennBody ref={penn} mood="calm" follow={false} /></div>
            <MailWin className="pnD-win" label="Ruth's reply and Penn's answer" lines={[{ from: "Ruth Adeyemi", tone: "#8A4B2A", to: "taha", when: "7:42 PM", body: [<b key="r" className="pnD-her">Sure, what comes first?</b>] }, { to: "ruth", when: "Next morning", body: ["Hi Ruth, I'd start with schools.",
                  <span key="a">Tom told us <F id="tom">you won the county contract.</F> Your site <F id="site">never says the word school,</F> and with <F id="job">twelve new people starting</F> this isn&apos;t a one-off.</span>,
                  <span key="b">So I&apos;m writing the page a head teacher should land on. It&apos;s the next thing you get from me. <F id="note">No call needed.</F></span>] }]} />
          </div>
        </div>
        <div className="pnD-b"><p className="k-h3">In 234 of the 260 messages he wrote for us, he used something he had looked up.</p><p className="k-cap">Our own campaigns, 18 November to 30 December 2026. The emails and papers above are an example. In our campaigns he writes in Taha&apos;s name, in yours he writes in yours.</p></div>
      </div>
    </Scene>
  );
}
