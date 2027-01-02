import type { ReactNode } from "react";
import { Btn, Faq, PaperShell, Section, TextLink } from "@/components/paper";
import { ASK, CALL, QUESTIONS } from "../outbound/data";
import FollowOne from "../outbound/FollowOne";
import { Doors } from "../outbound/Machine";
import PennDesk from "../outbound/PennDesk";
import ReplyPile from "../outbound/ReplyPile";
import Changed from "./Changed";
import People from "./People";
import Burned from "../outbound/Burned";
import FirstMonth from "../outbound/FirstMonth";
import { PARTS } from "./parts";
import Stage from "./Stage";
import TwoWays from "./TwoWays";
import "../outbound/outbound.css";
import "./stage.css";
import "./parts.css";

/** Outbound, version 2, a proposal next to the present page (Taha, 2 January 2027): the whole service in one look, then a section for each part, no prices.
 *  The idea and the reasons: campaign-master sprint-2027-01/outbound-v2-2027-01-02/DESIGN-PLAN.md. The strong demos of the present page are used again as they are. */
function Head({ n, title, sub }: { n: number; title: string; sub: ReactNode }) {
  return (
    <div className="ow-head">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/images/outbound2/part-${n}.webp`} width={900} height={760} alt="" loading="lazy" />
      <div><p className="ow-where"><span>{n}</span>{PARTS[n - 1].pin}</p><h2 className="pp-h2">{title}</h2><p className="pp-sub">{sub}</p></div>
    </div>
  );
}
const FAQS = QUESTIONS.map((x) => (x.q.startsWith("How many meetings") ? { ...x, text: "None, and be careful with anyone who does before they’ve seen your market. If yours doesn’t bite, we change the market or the offer, or move the work to something else." } : x));

export default function Outbound2() {
  return (
    <PaperShell className="ox ow">
      <Stage />
      <Section id="burned" className="ow-burned"><Burned /></Section>
      <Section id="companies"><Head n={1} title="One database misses 21 of 60 buyers." sub="Everyone who fits, accounts you name, or your old leads: you choose, and you can change it any month. Then the hard part is finding the person." /><People /></Section>
      <Section id="reason" tone="paper" seed={7}><Head n={2} title="Every line has a reason behind it." sub="Say you run a staffing company for warehouses. Cut a thread and see what that line turns into. The third company looked best on paper, and we threw it out." /><FollowOne /><p className="pp-ex ox-exline">Example, companies and people made up</p></Section>
      <Section id="email" tone="ink" seed={12} className="ow-dark"><Head n={3} title="Short emails arrive. Long ones often don’t." sub="We tested it with the same pitch. And it never goes out from your own domain." /><div className="ox-machine is-joined"><Doors /></div></Section>
      <Section id="linkedin"><Head n={4} title="She answers in one place. Everything else stops." sub="Dana runs operations at a pet food maker. She has your email and your invitation. What does she do?" /><TwoWays /></Section>
      <Section id="penn" tone="paper" seed={19}><Head n={5} title="Seven in ten replies come from nobody you can sell to." sub="3,842 replies to cold emails, automatic ones too. One mark is one reply. Watch them get sorted." /><ReplyPile /><div className="ow-pennhead"><h3>Penn answers the easy ones. The hard ones wait for you.</h3><p className="pp-sub">Penn is our AI agent, on day and night. Go on, answer Marcus.</p></div><PennDesk /></Section>
      <Section id="plan"><Head n={6} title="Three things we saw, and what we changed." sub="A tool sends what you tell it to. We read what came back and decide what to do about it." /><Changed /></Section>
      <Section id="proof" className="ow-proof"><p className="ow-say"><b>120,000 people written to since April.</b> 1.9% of them wrote back and 0.5% were interested. Most people don&rsquo;t answer a cold email. So we care about who gets one, and about everybody who does.</p>
        <div className="ox-voices">
          <figure><a href="https://www.youtube.com/watch?v=ze3G9OwQcUg" target="_blank" rel="noopener">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/outbound/client-martijn.webp" width={88} height={88} alt="Martijn Versteeg, watch the video" loading="lazy" /></a>
            <div><blockquote>&ldquo;I think communication and speed is super relevant and those are really good with Bleed.&rdquo;</blockquote><figcaption>Martijn Versteeg, Group Effort, <a className="pp-link" href="https://www.youtube.com/watch?v=ze3G9OwQcUg" target="_blank" rel="noopener">on video</a></figcaption></div></figure>
          <figure><div><blockquote>&ldquo;Great job on the emails boss. I have a letter of intent coming from a big player!&rdquo;</blockquote><figcaption>John Speights, JAMS Media, in a message</figcaption></div></figure>
        </div>
        <p className="pp-small ow-src">Our own and our clients&rsquo; campaigns, 17 April to 22 December 2026, automatic replies left out. Interested means they wrote back and wanted to know more. It is not a call yet.</p></Section>
      <Section id="month" className="ow-month"><div className="ow-monthgrid"><div><h2 className="pp-h2">Your first month.</h2><p className="pp-sub">Email stays quiet for two weeks on purpose, new inboxes have to warm up first. You give it about two hours.</p><p className="pp-sub">Month to month. On day 30 we know if your market bites. If it doesn&rsquo;t, we change the market or the offer.</p><TextLink href="/pricing/">What it costs</TextLink></div><FirstMonth /></div></Section>
      <Section id="questions"><div className="ox-ask"><h2 className="pp-h2">Before you ask.</h2><div className="pp-sheet hm-faq ox-faq"><Faq schema items={FAQS.map((x, i) => ({ ...x, open: i === 0 }))} /></div></div></Section>
      <Section id="show-me-25" className="ow-end">
        <div className="ow-endgrid"><div><h2 className="pp-h2">Start with 25 of your buyers.</h2><p className="pp-sub">Tell us who you sell to. You get them by name, with the reason to write to each one now, and three finished emails. Free, no card.</p><div className="ow-acts"><Btn href={ASK.href}>{ASK.label}</Btn><TextLink href={CALL.href}>{CALL.label}</TextLink></div></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/outbound2/part-7.webp" width={900} height={760} alt="The red figure, your buyer, sitting at a table with you" loading="lazy" /></div>
      </Section>
    </PaperShell>
  );
}
