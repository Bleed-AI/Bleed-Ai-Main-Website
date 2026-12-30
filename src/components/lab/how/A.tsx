"use client";
import { useState } from "react";
import { Scene } from "../kit/kit";
import { freeBuildHref } from "@/lib/free-build";
import { PRICING_LINK } from "@/lib/offer";
import { useCompany } from "../kit/company";
import { PICKS } from "./samples";
import { BRINGS, PLANS } from "./plans";
import "./A.css";

/** Pick your free one. Five choices, the finished piece beside them at reading size, the price in one row below. */
export default function HowA() {
  const [at, setAt] = useState(0), p = PICKS[at], V = p.View, name = useCompany();
  return (
    <Scene label="Your first build is free" className="howA">
      <div className="k-in">
        <div className="howA-top">
          <div className="howA-l">
            <h2 className="k-h2">See our work before you pay for it.</h2>
            <p className="k-p">Pick one. We make it for {name || "your company"}, and it&apos;s yours whatever you decide.</p>
            <ul className="howA-pick">
              {PICKS.map((x, i) => <li key={x.id}><button type="button" aria-pressed={i === at} onClick={(e) => { setAt(i); e.currentTarget.scrollIntoView({ inline: "center", block: "nearest" }); }}><b>{x.name}</b><span className="howA-fold" data-on={i === at || undefined}><span>{x.line}</span></span></button></li>)}
            </ul>
          </div>
          <div className="howA-r">
            <span className="k-red k-slide howA-red" aria-hidden="true" />
            <div className="k-win k-lay howA-win"><div key={p.id} className="k-swap"><V /></div></div>
            <p className="k-cap howA-cap">{p.real} {p.href && <a className="k-link" href={p.href}>{p.open}</a>}{name && <b>The next one is made for {name.replace(/\.$/, "")}.</b>}</p>
          </div>
          <div className="howA-go">
            <a className="k-btn" href={freeBuildHref(p.build)} data-penn-cta="">Make me one, free</a>
            <p className="k-cap">No card. A person writes back within one working day.</p>
          </div>
        </div>
        <div className="howA-price">
          <div><h3 className="k-h2">Then it’s {PLANS[0].price} a month. Stop any time.</h3><span className="howA-spot" data-penn-spot="" aria-hidden="true" /></div>
          <div>
            <p className="howA-get">Up to {BRINGS.mails} emails, 600 LinkedIn requests, posts, articles and a landing page.</p>
            <p className="howA-hope">On our average, <b>{BRINGS.hope[0]} to {BRINGS.hope[1]} people a month</b> write back interested. Not a promise.</p>
            <p className="howA-more"><span><b>{PLANS[0].name}</b> is the {PLANS[0].badge?.toLowerCase()}. {PLANS[1].name} is {PLANS[1].price}, {PLANS[2].name} {PLANS[2].price}. New sending domains cost {BRINGS.once}, once.</span> <a className="k-link" href={PRICING_LINK.href}>See all three</a></p>
          </div>
        </div>
      </div>
    </Scene>
  );
}
