import { Scene } from "../kit/kit";
import { FREE_BUILD, PLAN_FROM } from "@/lib/offer";
import "./C.css";
/* eslint-disable @next/next/no-img-element */

/** Four reasons not to hire us. The no comes from us first, so the yes is believed. Reasons: our article /blog/sdr-agency-vs-in-house-sdr/
 *  ("Do neither yet if you haven't sold it yourself", "if they won't bring in more than that, don't hire anyone"), S19 (who we are for), the time lines of judge-truth.md. */
const NOT: [string, string][] = [
  ["You haven't sold it yet.", "Write to fifty buyers by hand first. Nobody can do that part for you, and that includes us."],
  ["You need customers this month.", "New inboxes warm up for about two weeks before the first email goes. Articles take longer."],
  ["A new customer is worth less than a month of us.", `At $${PLAN_FROM.toLocaleString("en-US")} a month the sums don't work for you. We'd rather say so now.`],
  ["You want a promised number of meetings.", "We don't promise one. We show you finished work first, then we count in front of you."],
];
export default function MissingC() {
  return (
    <Scene label="When you should not hire us" className="misC">
      <div className="k-in misC-in">
        <figure className="misC-pic"><span className="k-red k-slide" aria-hidden="true" /><img className="k-lay" src="/images/taha-anwar.png" alt="Taha Anwar, founder of BleedAI, at the desk" width={896} height={1195} /><figcaption className="k-cap"><b>Taha Anwar</b>, founder. If it&apos;s a no, you hear it on the first call.</figcaption></figure>
        <div className="misC-r">
          <h2 className="k-h2">Four reasons not to hire us.</h2>
          <ol>{NOT.map(([a, b]) => <li key={a}><b>{a}</b><span>{b}</span></li>)}</ol>
          <div className="misC-yes"><p className="k-h3">None of them is you? <span className="k-soft">You already sell, you&apos;re about 10 to 50 people, and nobody owns marketing. That&apos;s who we&apos;re for.</span></p><a className="k-btn" href={FREE_BUILD.href} data-penn-cta="">{FREE_BUILD.label}</a></div>
        </div>
      </div>
    </Scene>
  );
}
