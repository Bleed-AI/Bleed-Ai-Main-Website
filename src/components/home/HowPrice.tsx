import { FREE_EVERY, MIN_SLOTS, money, priceFor, SLOT_PRICE } from "@/lib/slots";
import { PenTick, Sketch } from "./Pen";
import PhoneJourney from "./PhoneJourney";

const STEPS = [
  { n: "1", title: "Tell us what to build first", body: "An article, a LinkedIn post, an AI search check or a first buyer list." },
  { n: "2", title: "We build it free, you decide", body: "We make it and send it to you. No card. If it is useful, you pick a plan." },
  { n: "3", title: `Pick ${MIN_SLOTS} or more services. Every ${FREE_EVERY}th one is free.`, body: "Swap any service, any month. Same team, same price." },
];

export default function HowPrice() {
  return (
    <section id="how-it-works" className="bg-[var(--p-table)] py-[72px] lg:py-[120px]">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.25fr_240px_1fr] lg:gap-10">
        <div className="order-1 lg:order-none">
          <h2 className="rv text-[30px] font-semibold leading-[36px] tracking-[-0.02em] text-[color:var(--p-ink)] lg:text-[40px] lg:leading-[48px]">How it works.</h2>
          <ol className="mt-10 space-y-8">
            {STEPS.map((s, k) => (
              <li key={s.n} data-i={k} className="how-step rv flex gap-5" style={{ "--d": `${k * 90}ms` } as React.CSSProperties}>
                <Sketch as="span" v={k} className="step-n">
                  {s.n}
                </Sketch>
                <div>
                  <h3 className="text-[19px] font-semibold text-[color:var(--p-ink)]">{s.title}</h3>
                  <p className="mt-1 text-[16px] text-[color:var(--p-sub)]">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="order-2 flex justify-center lg:order-none"><PhoneJourney /></div>
        <Sketch v={2} className="rv price-card order-3 lg:order-none">
          <div className="usp-big">Every {FREE_EVERY}th service free.</div>
          <p className="gift-line mt-2 flex items-center gap-2 text-[18px] font-semibold text-[color:var(--p-ink)]">
            (That&apos;s our gift to you)
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" style={{ stroke: "var(--p-red-text)" }} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4.2 11.3 C 4.1 14.5, 4.4 17.6, 4.3 20.2 C 8.6 20.5, 15.4 20.4, 19.7 20.1 C 19.6 17.5, 19.8 14.4, 19.7 11.2" />
              <g className="gift-lid">
                <path d="M2.8 7.9 C 8 7.6, 16 7.7, 21.3 8 C 21.4 9.2, 21.3 10.3, 21.2 11.4 C 16 11.7, 8 11.6, 2.9 11.3 C 2.7 10.2, 2.7 9, 2.8 7.9 Z" />
                <path d="M12 7.8 C 11.9 5.5, 12.1 3.5, 12 2.8" />
                <path d="M12 7.8 C 10 7.6, 7.6 7.2, 7.5 5.4 C 7.5 3.7, 9.9 3.9, 12 7.8 C 14.1 3.9, 16.5 3.7, 16.5 5.4 C 16.4 7.2, 14 7.6, 12 7.8" />
              </g>
              <path d="M12 11.4 C 12.1 14.5, 11.9 17.6, 12 20.3" />
            </svg>
          </p>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-[32px] font-semibold leading-none tracking-[-0.03em] text-[color:var(--p-ink)]">{money(SLOT_PRICE)}</span>
            <span className="text-[16px] text-[color:var(--p-sub)]">a service, a month</span>
          </div>
          <ul className="mt-7 space-y-3 text-[16px] text-[color:var(--p-ink)]">
            {[`From ${money(priceFor(MIN_SLOTS))} a month for ${MIN_SLOTS}`, "Month to month, cancel any time"].map((x) => (
              <li key={x} className="flex items-center gap-3">
                <PenTick />
                {x}
              </li>
            ))}
          </ul>
          <a href="/pricing/" className="hl-link mt-6 inline-block font-semibold text-[color:var(--p-ink)]">
            See plans and prices
          </a>
        </Sketch>
      </div>
    </section>
  );
}
