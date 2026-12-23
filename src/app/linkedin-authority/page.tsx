import type { Metadata } from "next";
import { Btn, Faq, FinalCta, PageHero, PaperShell, Section, SectionHead, Strip, TextLink } from "@/components/paper";
import WeekPlanner from "@/components/packages/WeekPlanner";
import p from "@/components/packages/packages.module.css";
import l from "@/components/packages/linkedin.module.css";
import { FREE_BUILD, PRICING_LINK } from "@/lib/offer";
import { generateMetadata as buildMeta } from "@/lib/seo";
import { outcomeById, slotById, slotHref } from "@/lib/slots";
import "@/components/services/services.css";

const outcome = outcomeById("linkedin-authority");
const DOOR = `${FREE_BUILD.href}?outcome=linkedin-authority`;

export const metadata: Metadata = buildMeta({
  title: `${outcome.name}: ${outcome.title}`,
  description:
    "Buyers in your market know your name before you ever pitch them. Posts in your voice, a network made of buyers, and every person who engages followed up.",
  path: "/linkedin-authority",
  noindex: false,
});

const faqs = [
  { q: "Will it sound like me?", text: "Yes. We learn your voice from your past posts, your calls and a short kickoff. If a line does not sound like you, it does not go out." },
  { q: "Do I approve every post?", text: "Yes. You see each post before it is published and can edit or drop it. Nothing goes out under your name without your yes." },
  { q: "Will it look automated?", text: "No. Posts are written for your market, with designed images and carousels. Invites and follow-ups go to people who fit your buyer, at a careful pace." },
  { q: "What does it need from me?", text: "One short call to start, so we learn your voice and your buyer. After that, about 10 minutes a week to approve posts, and someone to take the conversations we hand you." },
  { q: "Is my LinkedIn account safe?", text: "We start slowly, build up over the first weeks and keep inside LinkedIn's weekly limit." },
  { q: "What if LinkedIn is not working for us?", text: "Then we move the effort. Any part of the month can change at the start of the next one, to articles, AI search or outbound, without a new contract." },
];
const more = ["competitor-engagers", "video", "video-repurpose", "smart-engagement"];

export default function LinkedinAuthorityPage() {
  return (
    <PaperShell>
      <PageHero stack
        title={<>Become the <Strip>known name</Strip> on LinkedIn.</>}
        sub="Buyers in your market know your name before you ever pitch them. We write the posts, grow a network made of buyers, and follow up the people who engage. This is what a week looks like."
        actions={<><Btn href={DOOR}>{FREE_BUILD.label}</Btn><TextLink href="/book-call/?outcome=linkedin-authority">or book a call</TextLink></>}
        art={<WeekPlanner />}
      />

      <Section id="posts">
        <div className="grid items-start gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div>
            <SectionHead title="Posts your buyers read. Replies you can take." sub="Before we write anything we look at what your market is reacting to this month, and what your competitors keep repeating. Then we find the thing you know that they don't." />
            <p className="mt-6 text-[17px] leading-[1.6]">This one is ours. We ran a test, wrote down what happened and cut it into seven slides. <TextLink href={slotHref("linkedin-posts")}>Flip through it</TextLink></p>
          </div>
          <article className={`${l.post} rv`}>
            <header>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/taha-headshot.jpg" alt="" width={46} height={46} loading="lazy" /><p><b>Taha Anwar</b><span>2 November 2026</span></p>
            </header>
            <p>Google didn&apos;t care at all. Every length landed somewhere between 79.6% and 98.5%.</p>
            <p>Microsoft is a completely different story, because somewhere between 77 and 89 words the inbox rate just falls off a cliff and it never really comes back after that.</p>
            <p>And it wasn&apos;t the salesy words either, which is what we suspected first.</p>
            <p className={l.more}><a href="https://www.linkedin.com/posts/taha-outbound_your-cold-email-is-probably-too-long-for-activity-7523029411617583106-JMbo" target="_blank" rel="noopener noreferrer" className="pp-link">Read the post on LinkedIn</a></p>
          </article>
        </div>
      </Section>

      <Section id="network" tone="paper" seed={9}>
        <SectionHead title="Your posts only work if buyers see them." sub="If your network is mostly old classmates, recruiters and vendors, the right people never see a word. So we add 150 to 200 of your buyers a week, from your own profile." />
        <div className={l.two}>
          <div className="rv"><b>24.2%</b><p>said yes when they had posted something recently</p></div>
          <div className="rv"><b>11.1%</b><p>said yes when they had not</p></div>
        </div>
        <p className="mt-8 max-w-[640px] text-[17px] leading-[1.6]">We measured that on invites from our own profile in autumn 2026. So we look at who is awake on LinkedIn before we spend an invite. <TextLink href={slotHref("network-growth")}>How we grow a network</TextLink></p>
      </Section>

      <Section id="follow">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <SectionHead title="A like is a small thing. We treat it like one." sub="Most people who react to a post will never buy from you: students, recruiters, friends, other agencies. We look at every one of them and write to the few who could. One short message about the thing they liked, with no pitch in it." />
          <p className="rv text-[17px] leading-[1.6]"><TextLink href={slotHref("post-engagers")}>See how we pick three people out of twelve</TextLink></p>
        </div>
      </Section>

      <Section id="packages">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div className="lg:order-2">
            <SectionHead title="What a month is made of." sub="The mix changes when your numbers say so." />
            <p className="mt-6 text-[16.5px] leading-[1.6]">We can also bring in {more.map((id, i) => <span key={id}>{i > 0 && (i === more.length - 1 ? " or " : ", ")}<TextLink href={slotHref(id)}>{slotById(id).name.toLowerCase()}</TextLink></span>)}. Want cold messages sent to buyers who have never seen you? That is <TextLink href="/outbound/">Outbound</TextLink>.</p>
            <p className="mt-4 text-[16.5px] leading-[1.6]">Month to month. <TextLink href={PRICING_LINK.href}>{PRICING_LINK.label}</TextLink></p>
          </div>
          <div className={`${p.slipWrap} rv`}>
            <div className={p.slip}><ul>
              <li><b>8</b><span>posts, researched, written in your voice and designed</span></li>
              <li><b>600+</b><span>invites to people who buy what you sell, 150 to 200 a week once your account is warmed up</span></li>
              <li><b>4</b><span>rounds of follow-ups, one a week, to people who reacted</span></li>
              <li><b>1</b><span>finished video, 10 to 12 minutes, or your competitors&apos; audience followed up instead</span></li>
            </ul></div>
          </div>
        </div>
      </Section>

      <Section id="faq" width="text"><SectionHead title="The things people ask first." align="center" /><div className="mt-8"><Faq schema items={faqs} /></div></Section>
      <FinalCta link={{ href: "/book-call/?outcome=linkedin-authority", label: "or book a call" }} />
    </PaperShell>
  );
}
