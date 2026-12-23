"use client";

import { useEffect, useState } from "react";
import {
  FREE_EVERY,
  freeSlots,
  MIN_SLOTS,
  money,
  PRICE_LINE,
  priceFor,
  SLOT_PRICE,
  BOOK,
  TRIAL,
  unitLabel,
} from "@/lib/slots";
import BoardBoxes from "./BoardBoxes";
import { prefersReducedMotion, useCountUp } from "./useCountUp";

const DEMO_TO = FREE_EVERY * 2;

/** Hero: the whole pricing idea in one look. A plan fills to 8 services on load and settles.
 *  2026-11-12: print proof (slug line, crop marks around the plan sheet, no glow), and the sub says what a service IS. */
export default function PricingHero() {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setN(DEMO_TO);
      return;
    }
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setN(i);
      if (i >= DEMO_TO) window.clearInterval(id);
    }, 330);
    return () => window.clearInterval(id);
  }, []);

  const price = useCountUp(priceFor(n), 300);
  const free = freeSlots(n);

  return (
    <section className="sec pr-hero relative">
      <div className="sec-inner relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="pr-slug mb-5">{["02", "Pricing", `${money(SLOT_PRICE)} a service`].join(" \u00b7 ")}</div>
          <h1>
            {money(SLOT_PRICE)} a service.
            <br />
            <span className="pr-red">Every 4th one free.</span>
          </h1>
          <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-[var(--sub,#5B5B66)]">
            A service is one piece of marketing we do for you every month, like 8 LinkedIn posts, 2 articles on your site or 1,500 outreach emails
            with every reply handled. Pick the ones you want, from {unitLabel(MIN_SLOTS)}. Buy 3 and the 4th is on us.
          </p>
          <ul className="pr-points">
            {[PRICE_LINE, "Month to month", `Minimum ${unitLabel(MIN_SLOTS)}`, "Swap any service, any month"].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <a href={BOOK.href} className="hl-btn">
              {BOOK.label}
            </a>
            <a href="#builder" className="pr-link text-center sm:text-left">
              Build your own plan
            </a>
          </div>
          <p className="pr-fine mt-5 max-w-[540px]">
            Not ready to commit?{" "}
            <a href={TRIAL.href}>{TRIAL.label}</a>. {TRIAL.sub}
          </p>
        </div>

        <div className="pr-sheet mx-3 sm:mx-4 lg:mx-0">
          <div className="pr-sheet-head">
            <span>A plan of {unitLabel(n)}</span>
            <span className={free ? "pr-free" : ""}>{free} free</span>
          </div>
          <div className="mt-5">
            <BoardBoxes count={n} size="lg" minCells={DEMO_TO} />
          </div>
          <div className="mt-7 flex items-baseline gap-2">
            <span key={free} className="pr-price">
              {money(price)}
            </span>
            <span className="pr-per">a month</span>
          </div>
          <p className="pr-note mt-2">
            {unitLabel(n)}, you pay for {n - free}. {PRICE_LINE}.
          </p>
          <div className="pr-sheet-foot">
            <div>
              <div className="pr-k">{unitLabel(3)}</div>
              <div className="pr-v">{money(priceFor(3))}</div>
            </div>
            <div>
              <div className="pr-k">{unitLabel(4)}, 1 free</div>
              <div className="pr-v">{money(priceFor(4))}, same price</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
