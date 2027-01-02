import type { Metadata } from "next";
import { generateMetadata as buildMeta } from "@/lib/seo";
import { FREE_BUILD, PLAN_FROM } from "@/lib/offer";
import model from "@/components/plan-builder/model.json";
import { DOMAINS_IN_FROM, TIERS, money, priceOf } from "@/components/plan-builder/math";
import { Faq, PaperShell, Quote, Section, SectionHead, type QA } from "@/components/paper";
import PlanBuilder from "@/components/plan-builder/PlanBuilder";
import FreeDoor from "@/components/plan-builder/FreeDoor";
import Compare from "@/components/plan-builder/Compare";

const FROM = money(PLAN_FROM), MOST = priceOf(TIERS[TIERS.length - 1].blocks), DOMAIN = model.onTop.domains.each;

export const metadata: Metadata = buildMeta({
  title: "Pricing",
  description: `A whole marketing team from ${FROM} a month, month to month. Outreach, LinkedIn, AI visibility and landing pages in one plan. Build yours and see the price change as you add.`,
  path: "/pricing",
  noindex: false,
});

const QUESTIONS: QA[] = [
  { q: "What does BleedAI cost?", text: `Plans start at ${FROM} a month (${TIERS[0].name}). ${TIERS[1].name} is ${money(priceOf(TIERS[1].blocks))} and ${TIERS[2].name}, everything we do, is ${money(MOST)}. Add something and the page tells you the new total before you press. If you only want one thing, the plan still starts at ${FROM}, and we put the rest of the month into work that helps it. It costs less than separate agencies because our own AI agents do much of the research and drafting, and the team decides who to go after and what to say. Your first piece of work is free, before any plan.` },
  { q: "What does unlimited mean?", text: "No monthly count, at a steady pace: up to 5 posts a week and a new article every week. Both are in every plan, on top of what the plan is for. The next batch is always ready. You say yes, it goes live, and we start the next one. You get two rounds of changes on each post and article, and our own mistakes never count. A film gets one round once it is finished. Quiet weeks are not saved up." },
  { q: "What happens after a one-time build?", text: "A landing page or a calculator is built once and it is yours. After that, the same work goes into the next thing you pick, at the same price. If the page was all you wanted, stop after that month. An automation is different: we keep it running, watch it and repair it, so it stays in your plan every month." },
  { q: "We are in health, law or finance. Does this work for us?", text: "Yes, at a slower pace: up to 3 posts a week and 2 articles a month instead. Your own expert approves every piece, every claim has a source, and we never name a patient or promise an outcome." },
  { q: "Is anything on top, and who keeps the domains?", text: `All tools are in the price. The one extra is the sending domains, which we send from so that your main one stays safe. They are about $${DOMAIN} each, paid once, if your plan has email and is under ${money(DOMAINS_IN_FROM)} a month. From there up they are included. The domains stay yours either way, and so does everything we make.` },
  { q: "What do you need from me, and when do I see something?", text: "About two hours a month, plus 10 minutes for each film: a 30 minute interview for posts, a yes before anything goes out, and a strategy call. Emails go out in the name of someone on your team. LinkedIn, posts and articles start in week one. New inboxes warm up for about two weeks, so email starts in week three. Being named by AI takes months. Nobody can honestly promise a date, or a number of meetings. What we can show is our average: of about 120,000 people we emailed from April to December 2026, 1.9% wrote back and 0.5% were interested. Without our best campaign it is 1.6% and 0.3%." },
  { q: "Can I change it, or stop?", text: "Both. Take one thing out and put another in at any time. The page shows it when the price changes. More or less work starts with your next month. There is no contract: month to month, stop any time." },
];

const offer = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "BleedAI marketing plan",
  serviceType: "Done-for-you B2B marketing",
  description: "One team that runs outreach, LinkedIn, articles, AI visibility and landing pages for a B2B company every month.",
  url: "https://bleedai.com/pricing/",
  provider: { "@id": "https://bleedai.com/#organization" },
  offers: { "@type": "Offer", url: "https://bleedai.com/pricing/", priceCurrency: "USD", priceSpecification: { "@type": "UnitPriceSpecification", minPrice: PLAN_FROM, maxPrice: MOST, priceCurrency: "USD", unitText: "MONTH" } },
};

export default function PricingPage() {
  return (
    <PaperShell>
      <div className="pp-in" style={{ paddingTop: "clamp(22px, 2.4vw, 32px)" }}>
        <div className="pr-top">
          <div>
            <h1 className="pp-h1 pr-h1">A whole marketing team, for less than one hire.</h1>
            <p className="pp-sub"><b>Plans start at {FROM} a month.</b> Stop any time.</p>
          </div>
          <FreeDoor />
        </div>
        <PlanBuilder />
      </div>

      <Section width="text">
        <SectionHead title="Questions about the price" />
        <div className="pp-sheet hm-faq rv mt-9"><Faq schema items={QUESTIONS} /></div>
      </Section>

      <Section tone="paper" seed={31}>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Quote by="John Speights" role="JAMS Media, 2026">Great job on the emails boss. I have a letter of intent coming from a big player!</Quote>
          <div className="pp-sheet">
            <h3 className="pp-h3">What each costs a month</h3>
            <Compare />
          </div>
        </div>
      </Section>

      <Section>
        <div className="pr-end">
          <h2 className="pp-h2">Not ready for a plan? Start free.</h2>
          <p className="pp-sub">One finished piece of work for your company. No card, no call needed.</p>
          <div><a className="pp-btn is-ink" href={FREE_BUILD.href}>{FREE_BUILD.label}</a><a className="pp-btn" href="/book-call/" data-book-plan="">Book a strategy call</a></div>
        </div>
      </Section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offer) }} />
    </PaperShell>
  );
}
