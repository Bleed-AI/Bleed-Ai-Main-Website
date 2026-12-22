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
    <section id="how-it-works" className="bg-white py-[72px] lg:py-[120px]">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.25fr_240px_1fr] lg:gap-10">
        <div className="order-1 lg:order-none">
          <h2 className="rv text-[30px] font-semibold leading-[36px] tracking-[-0.02em] text-[#0E0E10] lg:text-[40px] lg:leading-[48px]">How it works.</h2>
          <ol className="mt-10 space-y-8">
            {STEPS.map((s, k) => (
              <li key={s.n} data-i={k} className="how-step rv flex gap-5" style={{ "--d": `${k * 90}ms` } as React.CSSProperties}>
                <Sketch as="span" v={k} className="step-n">
                  {s.n}
                </Sketch>
                <div>
                  <h3 className="text-[19px] font-semibold text-[#0E0E10]">{s.title}</h3>
                  <p className="mt-1 text-[16px] text-[#5B5B66]">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="order-2 flex justify-center lg:order-none"><PhoneJourney /></div>
        <Sketch v={2} className="rv price-card order-3 lg:order-none">
          <div className="usp-big">Every {FREE_EVERY}th service free.</div>
          <p className="mt-2 text-[18px] font-semibold text-[#0E0E10]">{FREE_EVERY} services for the price of {FREE_EVERY - 1}</p>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-[32px] font-semibold leading-none tracking-[-0.03em] text-[#0E0E10]">{money(SLOT_PRICE)}</span>
            <span className="text-[16px] text-[#5B5B66]">a service, a month</span>
          </div>
          <ul className="mt-7 space-y-3 text-[16px] text-[#0E0E10]">
            {[`From ${money(priceFor(MIN_SLOTS))} a month for ${MIN_SLOTS}`, "Month to month, cancel any time"].map((x) => (
              <li key={x} className="flex items-center gap-3">
                <PenTick />
                {x}
              </li>
            ))}
          </ul>
          <a href="/pricing/" className="hl-link mt-6 inline-block font-semibold text-[#0E0E10]">
            See plans and prices
          </a>
        </Sketch>
      </div>
    </section>
  );
}
