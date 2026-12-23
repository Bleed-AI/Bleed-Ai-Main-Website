import type { Metadata } from "next";
import { generateMetadata as buildMeta } from "@/lib/seo";
import { PLAN_FROM } from "@/lib/offer";
import { Btn, Faq, FreeBuildBtn, PageHero, PaperShell, PaperTable, Quote, Section, SectionHead, Sheet, Steps, TextLink, Ticks, type QA } from "@/components/paper";
import { HomeEnding } from "@/components/written";
import "@/components/plan/plan.css";

const FROM = `$${PLAN_FROM.toLocaleString("en-US")}`;

export const metadata: Metadata = buildMeta({
  title: "Pricing",
  description: `One marketing team on one plan, from ${FROM} a month: articles, LinkedIn, AI search and outreach, all aimed at being the name your buyers bring up. Your first build is free. Month to month.`,
  path: "/pricing",
  noindex: false,
});

const MONTH: [string, string][] = [
  ["In-depth articles, written, designed and published on your site", "2"],
  ["LinkedIn posts in your founder's voice, each with a picture", "8"],
  ["Of your buyers' questions checked in ChatGPT, Claude, Perplexity and Google AI, with a fix list", "20"],
  ["Outlets that AI tools quote, asked to include you", "up to 40"],
  ["Emails to about 750 buyers you pick, every reply handled", "1,500"],
  ["People who like or comment on your posts, followed up", "weekly"],
  ["One report you can read in two minutes, and a call about it", "1"],
];

const WHAT = [
  { t: "What AI and Google read", b: "Articles that answer what your buyers ask, and your name on the lists, directories and review pages that Google and AI assistants read." },
  { t: "A founder people recognise", b: "Your founder in the feed every week. Researched posts, in their own words, seen by a network that is made of buyers." },
  { t: "Messages to the buyers you pick", b: "Email and LinkedIn messages to the buyers you pick, at the moment they have a reason to care. We handle the replies and hand you the ones who want to talk." },
];

const SIZES = [
  { t: "One market", p: <>{FROM} <small>a month</small></>, b: "Everything on the receipt above, aimed at one kind of buyer.", l: ["Articles, LinkedIn, AI search and outreach from the start", "A report and a call every month", "Change the mix any month, same price"], go: ["/free-build/", "Start with a free build"] },
  { t: "More going at once", p: <>Up to $4,000 <small>a month</small></>, b: "For when one part clearly works and you want more of it.", l: ["A second market, or double the articles or outreach", "Video and a tool on your site can join in", "You only move up when the report says it is worth it"], go: ["/book-call/", "Talk it through"] },
];

const QUESTIONS: QA[] = [
  { q: "What does BleedAI cost?", text: `Plans start at ${FROM} a month for one market and go up to $4,000, depending on how much we run at once. It is one price for the whole plan, agreed before anything starts. Heavy outbound across several markets is priced separately.` },
  { q: "Why is it one plan and not a menu?", text: "Because the parts work together. An article gives your founder something to post, the post brings people to the article, and the outreach has something worth sending. You still see and choose what is in your month." },
  { q: "Can I change what is in it?", text: "Yep. Any month, same price. The report shows what each part brought in, and we move the effort to what works." },
  { q: "Is there a contract?", text: "No. Month to month, cancel any time." },
  { q: "What if I only want one thing?", text: "Tell us on the call. If one thing is really all you need, we will say so, and tell you if someone else would do it better." },
  { q: "Will you email people in our name?", text: "Only the buyers you pick, and you see the emails before the first one goes out. They are sent from separate domains, never from your main one. We answer the replies and hand you the people who want to talk." },
  { q: "How do I pay?", text: "By card, once a month. Bank transfer works too." },
  { q: "Who owns the work?", text: "You do. The articles, posts, lists and pages we make for you stay yours, also if you stop." },
];

const offer = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "BleedAI marketing plan",
  serviceType: "Done-for-you B2B marketing",
  description: "One team that runs articles, LinkedIn, AI search visibility and outreach for a B2B company every month.",
  url: "https://bleedai.com/pricing/",
  provider: { "@id": "https://bleedai.com/#organization" },
  offers: { "@type": "Offer", url: "https://bleedai.com/pricing/", priceCurrency: "USD", priceSpecification: { "@type": "UnitPriceSpecification", minPrice: PLAN_FROM, priceCurrency: "USD", unitText: "MONTH" } },
};

function Receipt() {
  return (
    <div className="pl-slot">
      <div className="pl-bar" aria-hidden="true" />
      <div className="pl-clip">
        <div className="pl-shadow">
          <div className="pl-rec">
            <div className="pl-rec-top"><span>One month</span><span className="pp-ex">Example</span></div>
            <ul>{MONTH.map(([t, n]) => <li key={t}><span>{t}</span><b>{n}</b></li>)}</ul>
            <div className="pl-total"><span>All of it</span><strong>{FROM}</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PricingPage() {
  return (
    <PaperShell>
      <PageHero
        title={<>One team, one plan, from {FROM} a month.</>}
        sub="All of it aims at one thing: being the name your buyers and AI assistants bring up. We build you something free first, so you see the work before you pay for any. After that it is month to month."
        actions={<><FreeBuildBtn /><TextLink href="/book-call/">Book a call</TextLink></>}
        art={<Receipt />}
      />

      <Section>
        <SectionHead title="What the money does." />
        <div className="rv mt-9"><Sheet tape="left" tilt={-0.25} className="pl-jobs">
          <dl>{WHAT.map((w) => <div key={w.t}><dt>{w.t}</dt><dd>{w.b}</dd></div>)}</dl>
        </Sheet></div>
      </Section>

      <Section tone="paper" seed={31}>
        <SectionHead title="How it grows." sub="You start with one market. You pay more only when you want more running at the same time." />
        <div className="pl-size">
          {SIZES.map((s, i) => (
            <div key={s.t} className="rv" style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
              <Sheet tilt={[-0.4, 0.4][i]}>
                <h3>{s.t}</h3>
                <p className="pl-price">{s.p}</p>
                <p className="pl-t">{s.b}</p>
                <Ticks items={s.l} />
                <p className="pl-go">{i === 0 ? <Btn href={s.go[0]}>{s.go[1]}</Btn> : <Btn href={s.go[0]} plain>{s.go[1]}</Btn>}</p>
              </Sheet>
            </div>
          ))}
        </div>
        <p className="pl-heavy rv"><b>Already doing a lot of outbound?</b> Several markets at once, with constant tests and a list built for every account, is priced with you on a call. <TextLink href="/book-call/">Ask for a price</TextLink></p>
      </Section>

      <Section>
        <SectionHead title="What is in it, and what is not." />
        <div className="pl-in rv mt-10">
          <div className="pl-kept"><h3>In the price</h3><Ticks items={["The research, writing, design, building and publishing", "The lists of buyers and the outreach to them", "Every reply answered and followed up", "Your say on the emails and on every piece of content before it goes out", "The monthly report and the call about it"]} /></div>
          <div className="pl-cut"><h3>Not in the price</h3><Ticks no items={["Money for ads, if you ever run them", "The LinkedIn tool we send through, $50 a month at cost, when we message people from your profile", "Sending domains and inboxes with your own name on them. Without them the emails go from ours", "Your own software, like your CRM or website host"]} /></div>
        </div>
      </Section>

      <Section>
        <SectionHead title="What agencies charge for one of these." sub="Other people's published numbers, each for a single channel." />
        <div className="rv mt-9">
          <PaperTable label="What agencies charge for one channel">
            <table className="pl-table">
              <thead><tr><th>What you would hire</th><th>A month</th><th className="pl-src">Where the number is from</th></tr></thead>
              <tbody>
                <tr><td>A B2B content agency</td><td className="pl-num">$5,000 to $15,000</td><td><a href="https://www.columnfivemedia.com/content-marketing-agency-pricing/" target="_blank" rel="noopener">Column Five, October 2026</a></td></tr>
                <tr><td>An AI search agency</td><td className="pl-num">$6,850 in the middle</td><td><a href="https://firstpagesage.com/reports/geo-aeo-pricing-statistics/" target="_blank" rel="noopener">First Page Sage, October 2026</a>, quotes from 214 agencies</td></tr>
                <tr><td>A LinkedIn ghostwriter</td><td className="pl-num">$2,000 to $5,000</td><td><a href="https://www.sproutworth.com/linkedin-ghostwriting-for-b2b-saas-founders/" target="_blank" rel="noopener">Sproutworth, October 2026</a>, for funded software companies</td></tr>
                <tr className="is-us"><td>One BleedAI plan, all of these and outreach</td><td className="pl-num">from {FROM}</td><td>This page</td></tr>
              </tbody>
            </table>
          </PaperTable>
          <p className="pl-why"><b>Why ours costs less.</b> AI agents do a lot of the research and production here, so a small team can run all of it. You approve every piece of content before it goes live. <TextLink href="/blog/ai-search-citation-study-2026/">See a finished article of ours</TextLink></p>
          <p className="pp-small mt-4">Bigger agencies often do more of one thing than we do. If you need ten articles a month and nothing else, hire one of them.</p>
        </div>
      </Section>

      <Section tone="paper" seed={37}>
        <div className="pl-proof">
          <Quote by="John Speights" role="JAMS Media">Great job on the emails boss. I have a letter of intent coming from a big player!</Quote>
          <div className="rv">
            <Steps items={[
              { title: "We build one thing, free", body: "You tell us what. We aim to have it with you the next working day." },
              { title: "15 minutes with Taha", body: "He asks what you are working on and tells you honestly if we fit. Then you get a second free build, shaped by that call." },
              { title: "Your plan on one page", body: "What we do each month, and the price. Say yes and we start." },
            ]} />
          </div>
        </div>
      </Section>

      <Section width="text">
        <SectionHead title="Questions about the price." align="center" />
        <div className="rv mt-9"><Faq schema items={QUESTIONS} /></div>
        <p className="mt-9 text-center text-[16px]"><TextLink href="/#results-section">See the campaigns behind this</TextLink></p>
      </Section>

      <HomeEnding />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offer) }} />
    </PaperShell>
  );
}
