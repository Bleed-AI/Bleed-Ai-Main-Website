import type { Metadata } from "next";
import { generateMetadata as buildMeta } from "@/lib/seo";
import { PLAN_FROM } from "@/lib/offer";
import model from "@/components/plan-builder/model.json";
import { Btn, Faq, PaperShell, Quote, Section, SectionHead, TextLink, type QA } from "@/components/paper";
import { HomeEnding } from "@/components/written";
import PlanBuilder from "@/components/plan-builder/PlanBuilder";
import Compare from "@/components/plan-builder/Compare";

const FROM = `$${PLAN_FROM.toLocaleString("en-US")}`;
const SEAT = model.onTop.linkedinSeat.monthly, BOXES = model.onTop.inboxes, PAID = model.onTop.covered as { from: number; monthly?: number }[];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export const metadata: Metadata = buildMeta({
  title: "Pricing",
  description: `Plans start at ${FROM} a month. Pick what you want most, get a ready plan and move the effort where you need it: meetings with buyers, leads from your website, being named by ChatGPT, LinkedIn. Month to month, first build free.`,
  path: "/pricing",
  noindex: false,
});

const QUESTIONS: QA[] = [
  { q: "What does BleedAI cost?", text: `Every plan starts at ${FROM} a month. That holds a set amount of work, and you choose what it goes into. Ask for more work and the price goes up with it. You see the total as you move the bars.` },
  { q: "Can I change the mix after we start?", text: "Yes. Tell us what matters now and we move the effort there, at the same price. Work we have already started gets finished first. More work, or less, starts with your next month." },
  { q: "Does ticking more things cost more?", text: "No. The bar sets how much work we do, and the ticks say what it goes into. Ask for hiring companies or a customer story and the price stays where it is. The only extras are real outside costs, like postage, and they are marked." },
  { q: "What if I only want one thing?", text: `Then we put as much into it as it can take, and you choose where the rest goes. The price still starts at ${FROM}, because a team stays on your account either way. If one thing alone is better bought from someone else, we'll say so.` },
  { q: "What happens in month one?", text: "LinkedIn, posts and articles start in week one. If your emails need new inboxes, those warm up for about two weeks. We build the list and write the emails with you in that time, so sending starts in week three. Month one costs the same as any other." },
  { q: "What is paid on top?", text: `Only for outreach, which runs on two outside tools: the LinkedIn tool at $${SEAT} a month, and above ${BOXES.freeUpTo.toLocaleString("en-US")} emails a month, sending inboxes of your own from $${BOXES.tiers[0].monthly} a month plus $${model.onTop.domainOnce} once per domain. At ${FROM} we pay the first ${usd(PAID[0].monthly ?? 0)} of that every month and part of the setup, and the page shows what is left for you. From ${usd(PAID[1].from)} a month, all of it is included. Postage for cards is yours.` },
  { q: "What should I expect, and when?", text: "Work you can see from week one. Replies from email start once sending does, in week three. Being named by AI takes months, and nobody can honestly promise a date. You see the numbers every month either way." },
  { q: "How much of my time does it take?", text: "About two hours a month: a 30 minute interview twice a month if you have posts, a look at what goes out before it does, and one call." },
  { q: "Whose name is on the emails?", text: "A person on your team, and only to the kind of buyer you name. You read the emails before the first one goes out, and you choose whether Penn answers replies by itself or waits for your yes. They go from separate domains, never your main one." },
  { q: "When do I pay?", text: "Not on this page and not on the call. If you say yes, you pay for the first month, and it renews each month until you stop it." },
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
      <div className="pp-in" style={{ paddingTop: "clamp(24px, 2.4vw, 32px)" }}>
        <h1 className="pp-h1" style={{ fontSize: "clamp(33px, 4vw, 48px)" }}>Plans start at {FROM} a month.</h1>
        <p className="pp-sub mt-1 mb-4">You decide what the work goes into.</p>
        <PlanBuilder />
      </div>

      <Section>
        <SectionHead title="What others charge for one of these." sub="Published monthly prices for one kind of work." />
        <div className="pp-sheet rv mt-9"><Compare /></div>
        <p className="pp-sub mt-7" style={{ maxWidth: "42em" }}>Ours costs less because our own AI agents do much of the research and drafting. The team decides who to go after and what to say. <TextLink href="/blog/ai-search-citation-study-2026/">See a finished article of ours</TextLink></p>
      </Section>

      <Section tone="paper" seed={31}>
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <SectionHead title="See our work before you pay for any." sub="We make one piece for your company, free: an article, a LinkedIn post, a first list of buyers, or a check of who AI names. It's yours either way." />
            <p className="mt-7"><Btn href="/free-build/" plain>Get your first build free</Btn></p>
          </div>
          <Quote by="John Speights" role="JAMS Media">Great job on the emails boss. I have a letter of intent coming from a big player!</Quote>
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
