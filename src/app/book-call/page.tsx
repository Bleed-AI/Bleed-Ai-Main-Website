import type { Metadata } from "next";
import { generateMetadata } from "@/lib/seo";
import { FinalCta, PaperShell, Section, SectionHead, Strip, TextLink, Ticks } from "@/components/paper";
import DeskCalendar from "@/components/doors/DeskCalendar";
import PaperClock from "@/components/doors/PaperClock";
import { JabbirReview, MartijnVideo, Scores, SpeightsMessage } from "@/components/doors/Proof";
import s from "./book-call.module.css";

export const metadata: Metadata = generateMetadata({
  title: "Book a Free Strategy Call",
  description: "Book a free call to plan your marketing: AI search, LinkedIn, your website and outbound. Start with the services you need, or get your first build free.",
  path: "/book-call",
  keywords: [
    "book call",
    "free strategy call",
    "marketing team",
    "First build free",
    "outbound consultation",
    "schedule meeting",
    "free consultation"
  ],
});

const MINUTES: [string, string][] = [
  ["0 to 3", "Taha shows you two or three things he found about your company before the call."],
  ["3 to 9", "He asks up to five questions. Only things your website and LinkedIn don't already answer."],
  ["9 to 13", "What we would run for you first, and what a month of it costs."],
  ["13 to 15", "You agree on one piece we build for you, free, and the day it lands."],
];

export default function BookCall() {
  return (
    <PaperShell>
      <div className={`pp-in ${s.top}`}>
        <header className={s.head}>
          <h1 className="pp-h1">Book Your Free <Strip>Strategy Call</Strip></h1>
          <p className="pp-sub mt-5">15 minutes on video with Taha, who runs Bleed AI. Pick a day and a time.</p>
        </header>
        <div className={s.cal}><DeskCalendar /></div>
        <div className={s.who}>
          <figure className={s.photo}>
            <span className="pp-tape" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/taha-anwar-desk-640.webp" alt="Taha Anwar at his desk" width={640} height={853} />
            <figcaption><b>Taha Anwar</b><span>Founder. He takes the call himself.</span></figcaption>
          </figure>
          <div className={s.bio}>
            <p>Before Bleed AI he built AI systems and taught them to more than a million students. Today he runs strategy for every client.</p>
            <p><a href="https://www.linkedin.com/in/taha-outbound" target="_blank" rel="noopener noreferrer" className="pp-link">Taha on LinkedIn</a></p>
          </div>
          <div className={s.scores}><Scores /></div>
        </div>
      </div>

      <Section id="minutes" tone="paper" seed={23}>
        <div className={s.quarter}>
          <div className={`${s.face} rv`}><PaperClock /></div>
          <div>
            <SectionHead title="A quarter of an hour, and where it goes." />
            <ol className={s.mins}>
              {MINUTES.map(([t, body]) => <li key={t}><b>{t}</b><p>{body}</p></li>)}
            </ol>
          </div>
        </div>
      </Section>

      <Section id="fit">
        <div className={s.fit}>
          <div className="rv">
            <h2 className="pp-h2">Book it if this is you.</h2>
            <p className={s.yes}>You run a B2B company of 2 to 60 people. What you sell already sells. Nobody has the hours to do the marketing every week.</p>
          </div>
          <div className="rv">
            <h3 className="pp-h3 mb-5">Skip it if</h3>
            <Ticks no items={[
              "You sell to consumers. We only know how to reach other businesses",
              "You want a guaranteed number of meetings. We don't give one",
              "You have no customers yet. Get a few by hand first, then call",
            ]} />
            <p className={s.first}>Rather see work before you talk to anyone? <TextLink href="/free-build/">Get your first build free</TextLink> and skip the call.</p>
          </div>
        </div>
      </Section>

      <Section id="clients">
        <SectionHead title="Three clients, in their own words." />
        <div className={s.heard}>
          <MartijnVideo />
          <div>
            <JabbirReview />
            <SpeightsMessage />
          </div>
        </div>
      </Section>

      <FinalCta link={null} />
    </PaperShell>
  );
}
