import { FREE_BUILD } from "@/lib/offer";
import { Btn, Steps, TextLink, Ticks } from "@/components/paper/Pieces";
import PhoneJourney from "./PhoneJourney";

const STEPS = [
  { title: "Tell us what to build first", body: "An article, a LinkedIn post, an AI search check or a first buyer list." },
  { title: "We build it free, you decide", body: "We make it and send it to you. No card. If it is useful, we talk about a plan." },
  { title: "Then one team runs it every month", body: "One plan, one report. Each month the work moves to whatever is bringing you buyers." },
];

/** How it works: three steps, a phone that plays them, and the free first build as the gift. */
export default function HowItWorks() {
  return (
    <section id="how-it-works" className="pp-sec">
      <div className="pp-in hm-how">
        <div className="hm-how-l">
          <h2 className="pp-h2 rv">How it works.</h2>
          <div className="mt-10"><Steps items={STEPS} /></div>
        </div>
        <div className="flex justify-center"><PhoneJourney /></div>
        <div className="pp-sheet hm-gift rv">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/paper/gift.webp" alt="" width={420} height={448} loading="lazy" />
          <p className="hm-gift-t">Your first build is free.</p>
          <p className="hm-gift-s">(That&apos;s our gift to you)</p>
          <div className="mt-6"><Ticks items={["One finished piece, made for your company", "Yours to use, whatever you decide", "No card"]} /></div>
          <div className="mt-7"><Btn href={FREE_BUILD.href}>{FREE_BUILD.label}</Btn></div>
          <p className="mt-5 text-[15px]"><TextLink href="/pricing/">What a plan looks like after that</TextLink></p>
        </div>
      </div>
    </section>
  );
}
