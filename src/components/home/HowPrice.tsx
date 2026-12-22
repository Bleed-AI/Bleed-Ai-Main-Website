import { FREE_EVERY, MIN_SLOTS, money, PRICE_LINE, priceFor, SLOT_PRICE } from "@/lib/slots";
import { PenTick, PenUnderline, Sketch } from "./Pen";

const STEPS = [
  { n: "1", title: "Tell us what to build first", body: "An article, a LinkedIn post, an AI search check or a first buyer list." },
  { n: "2", title: "We build it free, you decide", body: "We make it and send it to you. No card. If it is useful, you pick a plan." },
  { n: "3", title: `Pick ${MIN_SLOTS} or more services`, body: "Swap any service, any month. Same team, same price." },
];

export default function HowPrice() {
  return (
    <section id="how-it-works" className="bg-white py-[72px] lg:py-[120px]">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <h2 className="rv text-[30px] font-semibold leading-[36px] tracking-[-0.02em] text-[#0E0E10] lg:text-[40px] lg:leading-[48px]">How it works.</h2>
          <ol className="mt-10 space-y-8">
            {STEPS.map((s, k) => (
              <li key={s.n} className="rv flex gap-5" style={{ "--d": `${k * 90}ms` } as React.CSSProperties}>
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
        <Sketch v={2} className="rv price-card">
          <div className="text-[15px] font-semibold text-[#5B5B66]">One price for every service</div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="relative inline-block text-[56px] font-semibold leading-none tracking-[-0.03em] text-[#0E0E10]">
              {money(SLOT_PRICE)}
              <PenUnderline className="price-line" delay={400} />
            </span>
            <span className="text-[17px] text-[#5B5B66]">a service, a month</span>
          </div>
          <ul className="mt-7 space-y-3 text-[16px] text-[#0E0E10]">
            {[`Every ${FREE_EVERY}th service free`, `From ${money(priceFor(MIN_SLOTS))} a month for ${MIN_SLOTS}`, "Month to month, cancel any time"].map((x) => (
              <li key={x} className="flex items-center gap-3">
                <PenTick />
                {x}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[14px] text-[#5B5B66]">{PRICE_LINE}.</p>
          <a href="/pricing/" className="hl-link mt-5 inline-block font-semibold text-[#0E0E10]">
            See plans and prices
          </a>
        </Sketch>
      </div>
    </section>
  );
}
