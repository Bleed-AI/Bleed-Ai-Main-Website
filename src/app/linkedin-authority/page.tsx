import type { Metadata } from "next";
import { generateMetadata as buildMeta } from "@/lib/seo";
import { Plus_Jakarta_Sans } from "next/font/google";
import Navigation from "@/components/Navigation";
import FooterCompact from "@/components/FooterCompact";
import "../home-light.css";
import "@/components/outbound/paper-sub.css";
import TrustStrip from "@/components/home/TrustStrip";
import HomeMotion from "@/components/home/HomeMotion";
import PackageSpotlight from "@/components/slots/PackageSpotlight";
import LinkedInShowcase from "@/components/linkedin/LinkedInShowcase";
import NetworkInvites from "@/components/linkedin/NetworkInvites";
import EngageBurst from "@/components/linkedin/EngageBurst";
import { OutcomeHero, PageCta, PageFaq, SectionHead } from "@/components/outbound/OutcomeKit";
import { MIN_SLOTS, outcomeById, PRICE_LINE, unitLabel } from "@/lib/slots";

// Round 2 (2026-10-30): visitor words are package, plan and service, never slot. The examples are a real
// looking LinkedIn feed post, a LinkedIn message thread and the invitations page, not diagrams.

// Paper cut-out theme + homepage upgrade (2026-12-24, branch paper-sub-outbound): shorter page, moving flow, one package card. SEO surface, prices and facts unchanged.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["400", "500", "600", "700"] });

const OUTCOME = "linkedin-authority" as const;
const outcome = outcomeById(OUTCOME);

export const metadata: Metadata = buildMeta({
  title: `${outcome.name}: ${outcome.title}`,
  description:
    "Buyers in your market know your name before you ever pitch them. Posts in your voice, a network made of buyers, and every person who engages followed up.",
  path: "/linkedin-authority",
  noindex: false,
});

const faqs = [
  {
    q: "Will it sound like me?",
    a: "Yes. We learn your voice from your past posts, your calls and a short kickoff, and every post is written to sound like you on a good day. If a line does not sound like you, it does not go out.",
  },
  {
    q: "Do I approve every post?",
    a: "Yes. You see each post before it is published and can edit or drop it. Nothing goes out under your name without your yes.",
  },
  {
    q: "Will it look automated?",
    a: "No. Posts are written for your market, with designed images and carousels, not templates. Connection requests and follow-ups go to people who fit your buyer, at a careful pace, with notes written for them.",
  },
  {
    q: "What does it need from me?",
    a: "One short call to start, so we learn your voice and your buyer. After that, about 10 minutes a week to approve posts, and someone to take the conversations we hand you.",
  },
  {
    q: "Is my LinkedIn account safe?",
    a: "We stay well under LinkedIn's limits and ramp up slowly, the way a careful person would.",
  },
  {
    q: "What if LinkedIn is not working for us?",
    a: "Then we swap it. Each service is a full service on its own, and any of them can change at the start of a month, to articles, AI search or outbound, without a new contract.",
  },
];

export default function LinkedinAuthorityPage() {
  return (
    <div className={`${jakarta.variable} bai-jakarta`}>
      <main className="bai bai-light relative overflow-x-clip">
        <Navigation light />

        <OutcomeHero
          outcome={OUTCOME}
          title={
            <>
              Become the known name <span className="hd-em">on LinkedIn.</span>
            </>
          }
          sub="Buyers in your market know your name before you ever pitch them. We write the posts, grow a network made of buyers, and follow up everyone who engages."
        />
        <TrustStrip />

        {/* The actual work: the draft, the post, the likes and comments, the follow-up */}
        <section className="ps-sec">
          <SectionHead
            title={
              <>
                Posts your buyers read. <span className="hd-em">Replies you can take.</span>
              </>
            }
            sub="We write the post in your voice and design the carousel. When a buyer comments, they get a follow-up, and the conversation lands with you."
          />
          <LinkedInShowcase />
          <div className="ps-wrap" style={{ maxWidth: 560, marginTop: 40 }}>
            <EngageBurst />
          </div>
        </section>

        <section className="ps-sec">
          <div className="ps-wrap">
            <NetworkInvites />
          </div>
        </section>

        <section id="packages" className="ps-sec scroll-mt-24">
          <div className="ps-wrap">
            <SectionHead
              title={
                <>
                  Pick a plan. <span className="hd-em">Swap any service.</span>
                </>
              }
              sub={`Start with ${unitLabel(MIN_SLOTS)}, and the fourth is free. ${PRICE_LINE}.`}
            />
            <PackageSpotlight outcome={OUTCOME} />
            <p className="pc-sub">
              Want cold messages sent to buyers who have never seen you? That is LinkedIn outreach, and it lives in <a href="/outbound/">Outbound</a>.
            </p>
          </div>
        </section>

        <PageFaq items={faqs} />

        <PageCta
          outcome={OUTCOME}
          title={
            <>
              Be the name they <span className="hd-em">already know.</span>
            </>
          }
          sub="Your first build is free: a post in your voice, written for you to judge. You approve everything."
        />
        <HomeMotion />
      </main>
      <div className="bai">
        <FooterCompact />
      </div>
    </div>
  );
}
