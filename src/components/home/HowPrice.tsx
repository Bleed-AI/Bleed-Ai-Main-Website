import { FREE_BUILD } from "@/lib/offer";
import { Btn, Steps, TextLink, Ticks } from "@/components/paper/Pieces";

const STEPS = [
  { title: "Tell us what to build first", body: "An article, a LinkedIn post, an AI search check or a first buyer list." },
  { title: "We build it, free", body: "One finished piece, made for your company and sent to you. Reply with what you would change and we change it. No call needed." },
  { title: "Then you decide", body: <>Want it every month? One plan, and a report you can read in two minutes. The work moves to whatever is bringing you buyers. <TextLink href="/pricing/">See what a plan costs</TextLink></> },
];

const BROUGHT: [string, number, string][] = [["Articles", 100, "4 calls"], ["LinkedIn", 50, "2 calls"], ["Outreach", 50, "2 calls"], ["AI search", 25, "1 call"]];

/** The monthly report, as a page. Made up numbers, marked as an example. */
const Report = () => (
  <div className="pp-sheet hm-report rv" style={{ "--rot": "-1.6deg" } as React.CSSProperties}>
    <p className="hm-report-t"><b>Your month on one page</b><span className="pp-ex">Example</span></p>
    <p className="hm-report-k">What brought buyers</p>
    <ul>{BROUGHT.map(([k, w, n]) => <li key={k}><span>{k}</span><b>{n}</b><i style={{ width: `${w}%` }} aria-hidden="true" /></li>)}</ul>
    <p className="hm-report-n"><b>Next month:</b> one more article, fewer emails.</p>
  </div>
);

/** How it works: three steps, the report they lead to, and the free first build as the gift. */
export default function HowItWorks() {
  return (
    <section id="how-it-works" className="pp-sec">
      <div className="pp-in hm-how">
        <div className="hm-how-l">
          <h2 className="pp-h2 rv">How it works.</h2>
          <div className="mt-10"><Steps items={STEPS} /></div>
        </div>
        <Report />
        <div className="pp-sheet hm-gift rv">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/paper/gift-flat.webp" alt="" width={420} height={508} loading="lazy" />
          <p className="hm-gift-t">Your first build is free.</p>
          <p className="hm-gift-s">(That&apos;s our gift to you)</p>
          <div className="mt-6"><Ticks items={["One finished piece, made for your company", "Yours to use, whatever you decide", "No card"]} /></div>
          <div className="mt-7"><Btn href={FREE_BUILD.href}>{FREE_BUILD.label}</Btn></div>
          <p className="pp-small mt-4">Two minutes: your website and what you want built. We write back within one working day.</p>
          <p className="mt-3 text-[15px]"><TextLink href="/blog/ai-search-citation-study-2026/">See a finished article of ours</TextLink></p>
        </div>
      </div>
    </section>
  );
}
