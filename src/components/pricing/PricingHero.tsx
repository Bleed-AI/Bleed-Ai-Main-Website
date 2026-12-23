import { BOOK, FREE_EVERY, MIN_SLOTS, money, priceFor, SLOT_PRICE, TRIAL, unitLabel } from "@/lib/slots";
import { GiftBoxes } from "./PricingCards";

/** Hero: one line, one button. The whole idea sits on a taped card: a plan of 4 services, the 4th free. */
export default function PricingHero() {
  return (
    <section className="sec pr-hero relative">
      <div className="sec-inner relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h1>
            {money(SLOT_PRICE)} a service.
            <br />
            <span className="pr-red">Every {FREE_EVERY}th one free.</span>
          </h1>
          <p className="pr-gift-hero">(That&apos;s our gift to you)</p>
          <p className="pr-hero-sub">
            A service is one piece of marketing we run for you every month, like 8 LinkedIn posts or 2 articles on your site. Pick the ones you want,
            from {unitLabel(MIN_SLOTS)}.
          </p>
          <div className="pr-hero-actions">
            <a href={BOOK.href} className="hl-btn">
              {BOOK.label}
            </a>
            <a href={TRIAL.href} className="pr-link">
              {TRIAL.label}
            </a>
          </div>
        </div>

        <div className="pr-sheet mx-3 sm:mx-4 lg:mx-0">
          <GiftBoxes count={MIN_SLOTS} />
          <p className="pr-price">{money(priceFor(MIN_SLOTS))}</p>
          <p className="pr-note">
            {unitLabel(MIN_SLOTS)}, a month. You pay for {MIN_SLOTS - 1}.
          </p>
        </div>
      </div>
    </section>
  );
}
