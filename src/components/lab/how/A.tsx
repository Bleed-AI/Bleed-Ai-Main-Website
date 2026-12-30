"use client";
import { useState } from "react";
import { Scene } from "../kit/kit";
import { freeBuildHref } from "@/lib/free-build";
import { PRICING_LINK } from "@/lib/offer";
import { PICKS } from "./samples";
import { PLANS } from "./plans";
import "./A.css";

/** Pick your free one. Five choices, the finished piece beside them at reading size, the price in one row below. */
export default function HowA() {
  const [at, setAt] = useState(0), p = PICKS[at], V = p.View;
  return (
    <Scene label="Your first build is free" className="howA">
      <div className="k-in">
        <div className="howA-top">
          <div className="howA-l">
            <h2 className="k-h2">See our work before you pay for it.</h2>
            <p className="k-p">Pick one. We make it for your company, and it&apos;s yours whatever you decide.</p>
            <ul className="howA-pick">
              {PICKS.map((x, i) => <li key={x.id}><button type="button" aria-pressed={i === at} onClick={(e) => { setAt(i); e.currentTarget.scrollIntoView({ inline: "center", block: "nearest" }); }}><b>{x.name}</b><span className="howA-fold" data-on={i === at || undefined}><span>{x.line}</span></span></button></li>)}
            </ul>
          </div>
          <div className="howA-r">
            <span className="k-red k-slide howA-red" aria-hidden="true" />
            <div className="k-win k-lay howA-win"><div key={p.id} className="k-swap"><V /></div></div>
            <p className="k-cap howA-cap">{p.real} {p.href && <a className="k-link" href={p.href}>{p.open}</a>}</p>
          </div>
          <div className="howA-go">
            <a className="k-btn" href={freeBuildHref(p.build)} data-penn-cta="">Make me one, free</a>
            <p className="k-cap">No card. A person writes back within one working day.</p>
          </div>
        </div>
        <div className="howA-price">
          <p className="k-h3">Liked it? <span className="k-soft">Then pick a month of us. Stop whenever you want.</span></p>
          <ul>{PLANS.map((x, i) => <li key={x.name} className={i ? "" : "is-main"}><p><b>{x.name}</b>{!i && <i>Best place to start</i>}</p><strong>{x.price}<small> a month</small></strong><span>{x.line}</span></li>)}</ul>
          <a className="k-link" href={PRICING_LINK.href}>See what&apos;s in each plan</a>
        </div>
      </div>
    </Scene>
  );
}
