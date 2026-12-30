"use client";
import { useState } from "react";
import { Film, Scene } from "../kit/kit";
import { FREE_BUILD } from "@/lib/offer";
import "./A.css";
/* eslint-disable @next/next/no-img-element */

/** Your part is a yes. A working approval screen: press Approve and the next piece comes; ask for a change and it comes back changed.
 *  Post and article belong to a made-up company (labelled). The film is one of ours. "About 15 minutes a week" is our estimate (judge-truth.md). */
type Id = "post" | "article" | "film";
const ITEMS: { id: Id; kind: string; name: string; ask: string }[] = [
  { id: "post", kind: "LinkedIn post", name: "The rota lives in one person's head", ask: "Too long. And I'd never say \"leverage\"." },
  { id: "article", kind: "Article", name: "How do you plan shifts across two warehouses?", ask: "Can the answer come first?" },
  { id: "film", kind: "Film", name: "Your email has a credit score", ask: "Can we lose the last line?" },
];
export default function MissingA() {
  const [at, setAt] = useState(0), [done, setDone] = useState<Id[]>([]), [changed, setChanged] = useState<Id[]>([]);
  const it = ITEMS[at], all = done.length === ITEMS.length, ch = changed.includes(it.id), ok = done.includes(it.id);
  const approve = () => { const d = [...new Set([...done, it.id])]; setDone(d); const n = ITEMS.findIndex((x) => !d.includes(x.id)); if (n >= 0) setAt(n); };
  return (
    <Scene room="paperroom" label="Your part is a yes" className="misA">
      <div className="k-in">
        <div className="misA-top"><h2 className="k-h2">Your part is a yes.</h2><p className="k-p">No post, film or article goes out without it. Plan on about 15 minutes a week.</p></div>
        <div className="misA-stage">
          <span className="k-red k-slide misA-red" aria-hidden="true" />
          <div className="k-win k-lay misA-win">
            <div className="misA-list">
              <p className="misA-h"><b>{all ? "Nothing waits for you" : `${ITEMS.length - done.length} for your yes`}</b><span>Example. Press the buttons.</span></p>
              <ul>{ITEMS.map((x, i) => <li key={x.id}><button type="button" aria-pressed={i === at && !all} onClick={() => { if (all) setDone([]); setAt(i); }}><small>{x.kind}</small><b>{x.name}</b>{done.includes(x.id) && <em>Approved</em>}</button></li>)}</ul>
              <p className="misA-penn"><b>Email replies don&apos;t wait here.</b> Penn, our AI, answers them, and asks you about the hard ones.</p>
            </div>
            <div className="misA-main" aria-live="polite">
              {all ? (
                <div className="misA-end k-swap"><p className="k-h2">That was your week.</p><p>We publish all three on their day. You go back to work.</p><button type="button" className="k-link" onClick={() => { setDone([]); setChanged([]); setAt(0); }}>Do it again</button></div>
              ) : (
                <>
                  <div key={it.id + ch} className={`misA-piece k-swap is-${it.id}`}>
                    {it.id === "post" && <div className="misA-who"><i aria-hidden="true">M</i><p><b>Megan Cole</b><small>Founder, Rotafield</small></p><img src="/images/brand/linkedin.png" alt="LinkedIn" width={26} height={26} /></div>}
                    {it.id === "post" && (ch
                      ? <><p>Ask who&apos;s on shift Saturday.</p><p>If everyone points at Sam, you don&apos;t have a plan. You have Sam.</p><p>Write it down once, where both sites can see it. Then let Sam go on holiday.</p></>
                      : <><p>Ask who&apos;s on shift Saturday.</p><p>In many warehouses the whole rota lives in one person&apos;s head. When that person is off, nobody can say who&apos;s coming in, and the shift lead finds out at 6am.</p><p>A written plan lets both sites leverage the same information, so the work goes on even when the person who usually runs it doesn&apos;t.</p></>)}
                    {it.id === "article" && <><p className="misA-title">{it.name}</p>{ch
                      ? <><p><b>One plan, one owner per site, one place both can open. That&apos;s the answer.</b></p><p>The rest of this page is how to get there in a week, starting with the shift you argue about most.</p></>
                      : <><p>Opening a second warehouse changes more than the address. People, trucks and habits all double, and the plan that worked for one building starts to creak.</p><p>In this article we look at four ways to plan across two sites, and which one fits a team of 140.</p></>}</>}
                    {it.id === "film" && <><Film src="/images/sprint-home/email-credit-score" label="A paper film of ours: your email has a credit score" className="misA-film" /><p className="misA-ft"><b>One of our own films.</b> {ch ? "Done. The last line is out." : "You read the script before we draw a frame. This is the finished cut."}</p></>}
                  </div>
                  <div className="misA-do">
                    {ch && !ok && <p className="misA-said"><span>You asked:</span> {it.ask}</p>}
                    <button type="button" className="k-btn is-ink" onClick={approve}>Approve</button>
                    {!ch && <button type="button" className="k-btn is-line" onClick={() => setChanged([...changed, it.id])}>Ask for a change</button>}
                    {!ch && <q>{it.ask.replace(/"/g, "\u2019")}</q>}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="misA-foot"><p className="k-h3">You know the business. You say yes. You take the calls. <span className="k-soft">We do the rest.</span></p><a className="k-btn" href={FREE_BUILD.href} data-penn-cta="">{FREE_BUILD.label}</a></div>
      </div>
    </Scene>
  );
}
