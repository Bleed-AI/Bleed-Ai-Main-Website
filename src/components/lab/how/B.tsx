import { Scene } from "../kit/kit";
import { freeBuildHref } from "@/lib/free-build";
import { PRICING_LINK } from "@/lib/offer";
import { Article } from "./samples";
import { FINE, LAUNCH } from "./plans";
import "./B.css";

/** Half free: the page splits. Red and $0 on one side with a finished piece on it, white and everything in Launch on the other. */
export default function HowB() {
  return (
    <Scene label="First build free, then from $2,500 a month" className="howB" at={0.3}>
      <div className="howB-free">
        <span className="howB-field k-slide" aria-hidden="true" />
        <div className="howB-in">
          <h2 className="k-h3">Your first build</h2>
          <p className="howB-num">$0</p>
          <p className="howB-say">An article, a page, a post, 25 buyers, or who AI names. One finished piece, made for your company. Yours either way.</p>
          <a className="k-btn is-white" href={freeBuildHref()} data-penn-cta="">Get your first build free</a>
        </div>
        <div className="howB-piece k-lay" aria-hidden="true"><div className="k-sheet"><Article bar={false} /></div></div>
      </div>
      <div className="howB-paid">
        <div className="howB-in">
          <h3 className="k-h3">Then Launch, <span className="k-soft">if you want more</span></h3>
          <p className="howB-num">$2,500<small>a month</small></p>
          <ul className="howB-list is-goal">{LAUNCH.goal.map(([a, b]) => <li key={a}><b>{a}</b><span>{b}</span></li>)}</ul>
          <p className="howB-and">And in every plan</p>
          <ul className="howB-list">{LAUNCH.every.map(([a, b]) => <li key={a}><b>{a}</b><span>{b}</span></li>)}</ul>
          <p className="k-cap">The top three are for a company that wants meetings. Want something else first? Swap them. {FINE} <a className="k-link" href={PRICING_LINK.href}>Build your own</a></p>
        </div>
      </div>
    </Scene>
  );
}
