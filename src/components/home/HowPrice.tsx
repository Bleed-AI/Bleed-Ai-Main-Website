import { FREE_BUILD } from "@/lib/offer";
import { Btn, Steps, TextLink, Ticks } from "@/components/paper/Pieces";
import PhoneJourney from "./PhoneJourney";

const STEPS = [
  { title: "Tell us what to build first", body: "An article, a LinkedIn post, an AI search check or a first buyer list." },
  { title: "We build it, free", body: "One finished piece. We aim to have it with you the next working day. Then 15 minutes with Taha, and a second build shaped by that call." },
  { title: "Then you decide", body: <>If it helped, one plan every month, with a report you can read in two minutes. The work moves to whatever is bringing you buyers. <TextLink href="/pricing/">See what a plan costs</TextLink></> },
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
          <img src="/images/paper/gift-flat.webp" alt="" width={420} height={508} loading="lazy" />
          <p className="hm-gift-t">Your first build is free.</p>
          <p className="hm-gift-s">(That&apos;s our gift to you)</p>
          <div className="mt-6"><Ticks items={["One finished piece, made for your company", "Yours to use, whatever you decide", "No card"]} /></div>
          <div className="mt-7"><Btn href={FREE_BUILD.href}>{FREE_BUILD.label}</Btn></div>
          <p className="pp-small mt-4">Takes you two minutes: your website and what you want built.</p>
          <p className="mt-3 text-[15px]"><TextLink href="/blog/ai-search-citation-study-2026/">See a finished article of ours</TextLink></p>
        </div>
      </div>
    </section>
  );
}
