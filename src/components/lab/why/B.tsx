"use client";
import { useState, type ReactNode } from "react";
import { Scene } from "../kit/kit";
import { FREE_BUILD, PLAN_FROM } from "@/lib/offer";
import "./B.css";

/** Three fair answers. Each opens to one piece of evidence, and each says when the other choice is the right one.
 *  Sources: two cut lines and 4 of 20 = Taha's public post of 30 Nov 2026 (PROOF-COMMENT-FACTS four-of-twenty-sent-back, doubled-was-not-measured).
 *  Hire and poll = our article /blog/sdr-agency-vs-in-house-sdr/ (Bridge Group, RepVue, BLS; SaaStr poll, May 2023, 1,209 votes). */
const NIGHT = "https://www.linkedin.com/posts/taha-outbound_last-weekend-my-team-wrote-20-linkedin-posts-activity-7533175552203976704-9JNO";
const SDR = "/blog/sdr-agency-vs-in-house-sdr/";
const A: { q: string; a: string; show: () => ReactNode; when: string }[] = [
  { q: "Why not just use ChatGPT?", a: "Use it. We do. It will write you 20 posts before lunch. Somebody still has to know which lines to throw out.", when: "If you like doing this work and have the hours, ChatGPT is enough.",
    show: () => (
      <div className="whyB-cut"><p className="whyB-h">AI drafted 20 posts for our founder. These lines never went out.</p>
        <div><q>One free check that doubled our LinkedIn acceptance rate.</q><p>Out. We never measured that.</p></div>
        <div><q>The lists got smaller. The replies didn&apos;t.</q><p>Out. It sounds great. Nobody had counted the replies.</p></div>
        <p className="k-cap">4 of the 20 went back whole, for words he&apos;d never say out loud. <a className="k-link" href={NIGHT}>His post about it</a></p></div>) },
  { q: "Why not hire someone?", a: "Do it once you've sold this by hand and can sit with them every week. Before that, it's a big bet on one person.", when: "If somebody in-house has time to lead them, hire.",
    show: () => (
      <div className="whyB-cost"><p className="whyB-h">What one year costs</p>
        <div><span>One salesperson who finds buyers, in the US</span><b>$125,000 to $142,000</b><i style={{ width: "100%" }} /><p>About four months until they&apos;re up to speed.</p></div>
        <div className="is-us"><span>Launch, all twelve months</span><b>${(PLAN_FROM * 12).toLocaleString("en-US")}</b><i style={{ width: `${(PLAN_FROM * 12) / 1420}%` }} /><p>The first finished piece comes before you pay.</p></div>
        <p className="k-cap">Pay, tax, tools and a share of a manager, from public sources. <a className="k-link" href={SDR}>See the sums</a></p></div>) },
  { q: "Why not a normal agency?", a: "Fair to worry. We're an agency, and we published this poll ourselves. So don't trust us. Look at finished work first.", when: "If an agency already knows your trade and shows you its misses, keep it.",
    show: () => (
      <div className="whyB-poll"><p className="whyB-h">Did outsourced salespeople ever work for you?</p>
        {([["No", 67], ["Sort of", 26], ["Yes, closed a lot", 7]] as const).map(([t, n]) => <div key={t} className={n > 60 ? "is-no" : ""}><b>{n}%</b><i style={{ width: `${n}%` }} /><span>{t}</span></div>)}
        <p className="k-cap">SaaStr, a community of software founders, asked on LinkedIn in May 2023. 1,209 votes. <a className="k-link" href={SDR}>Our article about it</a></p></div>) },
];
export default function WhyB() {
  const [at, setAt] = useState(0), S = A[at].show;
  return (
    <Scene label="Why not ChatGPT, a hire, or an agency" className="whyB">
      <div className="k-in whyB-in">
        <div className="whyB-l">
          <ul>{A.map((x, i) => <li key={x.q}><h2><button type="button" aria-expanded={i === at} aria-controls="whyB-show" onClick={() => setAt(i)}>{x.q}</button></h2>{i === at && <div className="k-swap"><p className="whyB-a">{x.a}</p><p className="k-cap">{x.when}</p><div className="whyB-phone k-win"><S /></div></div>}</li>)}</ul>
          <a className="k-btn" href={FREE_BUILD.href} data-penn-cta="">{FREE_BUILD.label}</a>
        </div>
        <div className="whyB-r" id="whyB-show" aria-live="polite"><span className="k-red k-slide whyB-red" aria-hidden="true" /><div className="k-win k-lay whyB-win"><div key={at} className="k-swap"><S /></div></div></div>
      </div>
    </Scene>
  );
}
