import type { Metadata } from "next";
import { generateMetadata as buildMeta } from "@/lib/seo";
import { Btn, FinalCta, PageHero, PaperShell, Section, SectionHead, Strip, TextLink } from "@/components/paper";
import PaperDoors, { type Pass } from "@/components/records/PaperDoors";
import ReplyFork, { type Way } from "@/components/records/ReplyFork";

export const metadata: Metadata = buildMeta({
  title: "The Pass System",
  description: "One email is easy to ignore. Four doors in 30 days is not. We work your target accounts in passes, each with a new door and a better reason, so the person who signs actually sees you.",
  path: "/pass-system",
  noindex: true,
});

const PASSES: Pass[] = [
  { day: 0, title: "LinkedIn", send: "A connection request with a note that fits them.", counts: "they accept, or write back.", behind: "note" },
  { day: 3, title: "Email", send: "Something useful, made for them. No pitch yet.", counts: "they answer, or click to see it.", behind: "gift" },
  { day: 12, title: "A colleague", send: "Someone else on their team, from another angle.", counts: "it gets forwarded, or someone wants to talk.", behind: "pair" },
  { day: 20, title: "Direct mail", send: "A real card on their desk, from a name they know by now.", counts: "there is a meeting in the calendar.", behind: "card" },
];

const WAYS: Way[] = [
  { label: "Yes", says: "Sure, Thursday works.", next: "We book the meeting and hand it to you." },
  { label: "Yes, then quiet", says: "Sounds good, let me check my calendar.", next: "We follow up politely until they pick a time or say no." },
  { label: "Not now", says: "Come back after the summer.", next: "We put it away and write again when the time is right." },
  { label: "Remove me", says: "Please take me off your list.", next: "We stop at once, on every channel." },
];

export default function PassSystemPage() {
  return (
    <PaperShell>
      <PageHero
        stack
        above={<a href="/outbound/" className="pp-tag !block w-fit mx-auto !py-3">This is how we used to run it. <span className="pp-link">See how outbound works today</span></a>}
        title={<><Strip>Four ways</Strip> to reach one company in 30 days</>}
        sub="The same company, four times in a month. Each time through a different door and with a better reason to answer."
        actions={<><Btn href="/outbound/">See how outbound works today</Btn><TextLink href="/book-call/">or book a call</TextLink></>}
        art={<PaperDoors items={PASSES} />}
      />
      <Section id="today" width="mid">
        <p className="rv mx-auto max-w-[760px] text-balance text-center text-[clamp(22px,2.6vw,30px)] font-semibold leading-[1.34] tracking-[-.018em]">What changed: today we start with what just happened at a company, and that decides when we write and which way it goes.</p>
      </Section>
      <Section id="replies" tone="paper" seed={9}>
        <SectionHead title="A reply can go four ways." sub="What comes back decides what happens next." />
        <ReplyFork items={WAYS} />
      </Section>
      <FinalCta />
    </PaperShell>
  );
}
