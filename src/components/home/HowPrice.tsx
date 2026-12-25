import { FREE_EVERY, MIN_SLOTS } from "@/lib/slots";
import { Sketch } from "./Pen";
import PhoneJourney from "./PhoneJourney";
import Ph from "./Ph";

const STEPS = [
  { n: "1", title: "Tell us what to build first", body: "An article, a LinkedIn post, an AI search check or a first buyer list.", short: "An article, a LinkedIn post, an AI search check or a first buyer list." },
  { n: "2", title: "We build it free, you decide", body: "We make it and send it to you. No card. If it is useful, you pick a plan.", short: "We make it and send it to you. No card." },
  { n: "3", title: `Pick ${MIN_SLOTS} or more services. Every ${FREE_EVERY}th one is free.`, body: "Swap any service, any month. Same team, same price.", short: "Swap any service, any month. Same team, same price." },
];

export default function HowPrice() {
  return (
    <section id="how-it-works" className="bg-white py-[72px] lg:py-[120px]">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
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
                  <p className="mt-1 text-[16px] text-[#5B5B66]"><Ph full={s.body} short={s.short} /></p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="order-2 flex justify-center lg:order-none"><PhoneJourney /></div>
      </div>
    </section>
  );
}
