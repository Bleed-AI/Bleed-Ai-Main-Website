import type { Metadata } from "next";
import { generateMetadata as buildMeta } from "@/lib/seo";
import { PLAN_FROM } from "@/lib/offer";
import model from "@/components/plan-builder/model.json";
import { Btn, Faq, PaperShell, PaperTable, Quote, Section, SectionHead, TextLink, type QA } from "@/components/paper";
import { HomeEnding } from "@/components/written";
import PlanBuilder from "@/components/plan-builder/PlanBuilder";
import "@/components/plan/plan.css";

const FROM = `$${PLAN_FROM.toLocaleString("en-US")}`;
const SEAT = model.onTop.linkedinSeat.monthly, BOXES = model.onTop.inboxes;

export const metadata: Metadata = buildMeta({
  title: "Pricing",
  description: `Plans start at ${FROM} a month. Pick what you want most, get a ready plan and move the effort where you need it: meetings with buyers, being named by ChatGPT, LinkedIn. Month to month, first build free.`,
  path: "/pricing",
  noindex: false,
});

const QUESTIONS: QA[] = [
  { q: "What does BleedAI cost?", text: `Every plan starts at ${FROM} a month. That holds a set amount of work, and you choose what it goes into. Ask for more work and the price goes up with it. You see the total as you move the bars.` },
  { q: "Can I change the mix after we start?", text: "Yes. Tell us what matters now and we move the effort there, at the same price. Work we have already started gets finished first. More work, or less, starts with your next month." },
  { q: "What if I only want one thing?", text: `Then we put as much into it as it can take, and you choose where the rest goes. The price still starts at ${FROM}, because a team stays on your account either way. If one thing alone is better bought from someone else, we'll say so.` },
  { q: "What happens in month one?", text: "LinkedIn, posts and articles start in week one. If your emails need new inboxes, those warm up for about two weeks. We build the list and write the emails with you in that time, so sending starts in week three. Month one costs the same as any other." },
  { q: "What is paid on top?", text: `Two tools, and your plan shows them when they apply. The LinkedIn tool we send through is $${SEAT} a month, at cost. Above ${BOXES.freeUpTo.toLocaleString("en-US")} emails a month you get sending inboxes of your own, from $${BOXES.tiers[0].monthly} a month plus $13 once for each new domain. Ad money is always yours.` },
  { q: "Will you email people in our name?", text: "Only the kind of buyer you name, and you read the emails before the first one goes out. They are sent from separate domains, never your main one." },
  { q: "Is there a contract?", text: "No. Month to month, cancel any time. The articles, posts, lists and pages we make stay yours." },
];

const offer = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "BleedAI marketing plan",
  serviceType: "Done-for-you B2B marketing",
  description: "One team that runs outreach, LinkedIn, articles and AI search visibility for a B2B company every month.",
  url: "https://bleedai.com/pricing/",
  provider: { "@id": "https://bleedai.com/#organization" },
  offers: { "@type": "Offer", url: "https://bleedai.com/pricing/", priceCurrency: "USD", priceSpecification: { "@type": "UnitPriceSpecification", minPrice: PLAN_FROM, priceCurrency: "USD", unitText: "MONTH" } },
};

export default function PricingPage() {
  return (
    <PaperShell>
      <div className="pp-in" style={{ paddingTop: "clamp(30px, 3.4vw, 44px)" }}>
        <h1 className="pp-h1" style={{ fontSize: "clamp(33px, 4vw, 48px)" }}>Plans start at {FROM} a month.</h1>
        <p className="pp-sub mt-2 mb-9">You decide what the work goes into.</p>
        <PlanBuilder />
      </div>

      <Section>
        <SectionHead title="What agencies charge for one of these." sub="Other people's published numbers, each for a single channel." />
        <div className="rv mt-9">
          <PaperTable label="What agencies charge for one channel">
            <table className="pl-table">
              <thead><tr><th>What you would hire</th><th>A month</th><th className="pl-src">Where the number is from</th></tr></thead>
              <tbody>
                <tr><td>An outbound agency</td><td className="pl-num">$4,000 to $10,500</td><td><a href="https://www.cleverly.co/blog/cold-email-agencies-for-service-businesses" target="_blank" rel="noopener">Cleverly, October 2026</a>, for one that covers email, LinkedIn and calls</td></tr>
                <tr><td>A B2B content agency</td><td className="pl-num">$5,000 to $15,000</td><td><a href="https://www.columnfivemedia.com/content-marketing-agency-pricing/" target="_blank" rel="noopener">Column Five, October 2026</a></td></tr>
                <tr><td>An AI search agency</td><td className="pl-num">$6,850 in the middle</td><td><a href="https://firstpagesage.com/reports/geo-aeo-pricing-statistics/" target="_blank" rel="noopener">First Page Sage, October 2026</a>, quotes from 214 agencies</td></tr>
                <tr><td>A LinkedIn ghostwriter</td><td className="pl-num">$2,000 to $5,000</td><td><a href="https://www.sproutworth.com/linkedin-ghostwriting-for-b2b-saas-founders/" target="_blank" rel="noopener">Sproutworth, October 2026</a>, for funded software companies</td></tr>
                <tr className="is-us"><td>A BleedAI plan that mixes them</td><td className="pl-num">from {FROM}</td><td>This page</td></tr>
              </tbody>
            </table>
          </PaperTable>
          <p className="pl-why"><b>Why ours costs less.</b> Our own AI agents do much of the research and drafting. That leaves the team for the part a tool can&apos;t do: who to go after, what to say to them, and where next month&apos;s work should go. <TextLink href="/blog/ai-search-citation-study-2026/">See a finished article of ours</TextLink></p>
        </div>
      </Section>

      <Section tone="paper" seed={31}>
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <SectionHead title="See our work before you pay for any." sub="We make one piece for your company, free: an article, a LinkedIn post, a first list of buyers, or a check of who AI names. It's yours either way." />
            <p className="mt-7"><Btn href="/free-build/" plain>Get your first build free</Btn></p>
          </div>
          <Quote by="Martijn Versteeg" role="Group Effort">I don&apos;t need to worry about anything, and you actually challenge me.</Quote>
        </div>
      </Section>

      <Section width="text">
        <SectionHead title="Questions about the price." />
        <div className="pp-sheet hm-faq rv mt-9"><Faq schema items={QUESTIONS} /></div>
        <p className="mt-9 text-center"><Btn href="/book-call/" plain>Talk it through on a call</Btn></p>
      </Section>

      <HomeEnding />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offer) }} />
    </PaperShell>
  );
}
