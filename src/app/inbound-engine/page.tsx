import ButtonNote from "@/components/free-build/ButtonNote";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Btn, Example, Faq, FinalCta, PageHero, PaperShell, Section, SectionHead, Strip, TextLink, Ticks } from "@/components/paper";
import SiteCheck from "@/components/packages/SiteCheck";
import i from "@/components/packages/inbound.module.css";
import p from "@/components/packages/packages.module.css";
import { FREE_BUILD, PRICING_LINK } from "@/lib/offer";
import { generateMetadata as buildMeta } from "@/lib/seo";
import { slotHref } from "@/lib/slots";
import "@/components/services/services.css";

export const metadata: Metadata = buildMeta({
  title: "Inbound Engine by BleedAI",
  description:
    "Turn your website into a lead source: a homepage that converts, articles that rank, a tool on your site that collects leads, and LinkedIn posts sending buyers to it. Month to month.",
  path: "/inbound-engine",
  noindex: false,
});

const DOOR = `${FREE_BUILD.href}?outcome=inbound-engine`;
const starts = [
  { when: "1", label: "Month", get: ["The new page is live", "The tool is live, so people who already visit can leave an email", "Your first two articles and eight posts are out"] },
  { when: "2 to 3", label: "Months", get: ["Articles begin to show in Google for specific questions", "The tool changes with how people used it", "The next page, or a second version to test against the first"] },
  { when: "4", label: "From month", get: ["You can see which part brings people in", "The effort moves to that part", "What brings nobody in is replaced"] },
];
const faqs = [
  { q: "Do I need a whole new website?", text: "No. We rebuild your homepage or one landing page and fix what Google and AI crawlers need. The rest of your site stays as it is. More pages can come later." },
  { q: "What kind of tool would you build?", text: "Whatever your buyers would use: a calculator, a price estimator, a readiness check, a short report built from their own numbers. We pick it with you on the first call, build it, put it on your site and improve it every month." },
  { q: "When do the leads start?", text: "The page and the tool go live in the first month, so visitors you already get can start leaving their email straight away. Articles take longer, often 2 to 3 months before they show up for specific questions. We don't promise a number of leads." },
  { q: "Who owns it?", text: "You do. The page, the articles, the tool and the posts are yours, and they stay on your site if you leave." },
  { q: "What if one part isn't working?", text: "Then we change the mix for the next month. If the articles bring people in and the posts don't, next month has more articles in it." },
  { q: "How much of my time does it take?", text: "A short call to start, then about 10 minutes in a normal week to read and approve things. A week with a new page or article takes longer. You approve everything before it goes live." },
  { q: "What is the free first build?", text: "One finished piece of work for your company, for example an article for your site. If you would rather have your key page rewritten, say so in the form. No card needed." },
  { q: "Can I cancel?", text: "Anytime. It's month to month, and you keep everything we made." },
];

export default function InboundEnginePage() {
  return (
    <PaperShell>
      <PageHero
        title={<>Turn your website into a <span className="whitespace-nowrap"><Strip>lead source</Strip>.</span></>}
        sub="People visit, read a little and leave without a word. We rebuild the page that matters, put a tool on it that collects emails, publish articles that get found, and post on LinkedIn to send buyers over. Every month."
        actions={<><Btn href={DOOR}>{FREE_BUILD.label}</Btn><TextLink href="/book-call/?outcome=inbound-engine">or book a call</TextLink><ButtonNote /></>}
        art={<SiteCheck />}
      />

      <Section id="parts">
        <div className={i.part}>
          <div><h2>A page that asks for the call.</h2><p>We did it to our own homepage first. The old one said &ldquo;growth systems&rdquo; and never said what you get. A buyer should know in one breath what you do, for whom, and what to press.</p><p className={i.go}><TextLink href={slotHref("page-revamp")}>Drag the old page over the new one</TextLink></p></div>
          <div className={`${i.show} ${i.prints} rv`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/services/page-revamp/before.webp" alt="Our homepage in September 2025, dark blue with a generic headline" width={1200} height={750} loading="lazy" className={i.old} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/services/page-revamp/after.webp" alt="Our homepage today, cut paper on white" width={1200} height={750} loading="lazy" className={i.new} />
          </div>
        </div>
        <div className={i.part}>
          <div><h2>A tool your buyers want to use.</h2><p>A good tool answers a question your buyer already has, with their own numbers. Yours can ask for an email before the full answer. Ours is open to anyone, and tells people what a cold email campaign could return.</p><p className={i.go}><TextLink href={slotHref("lead-magnet-app")}>Try it, and see what others could build</TextLink></p></div>
          <div className={`${i.show} ${i.rollWrap} rv`}><div className={i.roll}><dl>
            <div><dt>People written to</dt><dd>3,000</dd></div><div><dt>Interested replies</dt><dd>9</dd></div><div><dt>New customers</dt><dd>about 7 a year</dd></div><div><dt>Worth of one</dt><dd>$5,000</dd></div>
            <div className={i.sum}><dt>Could return in a year <Example /></dt><dd>$33,750</dd></div>
          </dl></div></div>
        </div>
        <div className={i.part}>
          <div><h2>Articles people can use.</h2><p>Two a month. We build them on things you know and others don&apos;t. For this one we counted what happened to about 37,000 people we had written to.</p><p className={i.go}><TextLink href="/blog/does-a-longer-cold-email-get-more-replies/">Read the article</TextLink></p></div>
          <div className={`${i.show} rv`}><div className={i.find}><b>24</b><p>times we tested a short email against a long one. Neither won, and the article shows every test.</p></div></div>
        </div>
      </Section>

      <Section id="when" tone="paper" seed={17}>
        <SectionHead title="When the leads start." sub="The page and the tool work on visitors you already have. The articles bring new ones, and that takes longer." />
        <ol className="sv-cal">
          {starts.map((t, k) => (
            <li key={t.when} className="sv-leaf rv" style={{ "--d": `${k * 90}ms`, "--rot": `${[-0.5, 0.6, -0.4][k]}deg` } as CSSProperties}>
              <span className="sv-rings" aria-hidden="true"><i /><i /></span><h3><span>{t.label}</span> {t.when}</h3><Ticks items={t.get} />
            </li>
          ))}
        </ol>
      </Section>

      <Section id="packages">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <SectionHead title="What a month is made of." sub="This is the monthly plan, pointed at one goal, and any part can be swapped for another next month. All four at once is the larger plan on our pricing page." />
            <p className="mt-6 text-[16.5px] leading-[1.6]">When it makes more sense for you, we bring in <TextLink href={slotHref("ai-search")}>AI search tracking</TextLink>, <TextLink href={slotHref("citations")}>Get cited</TextLink> or <TextLink href={slotHref("website-visitors")}>Website visitors</TextLink>.</p>
            <p className="mt-4 text-[16.5px] leading-[1.6]">Month to month, and you own everything we make. <TextLink href={PRICING_LINK.href}>{PRICING_LINK.label}</TextLink></p>
          </div>
          <div className={`${p.slipWrap} rv`}><div className={p.slip}><ul>
            <li><b>1</b><span>page rebuilt, with the technical fixes Google and AI crawlers need</span></li>
            <li><b>1</b><span>tool on your site, built and then improved</span></li>
            <li><b>2</b><span>in-depth articles, each with a tool or a table in it</span></li>
            <li><b>8</b><span>LinkedIn posts that send buyers to all of it</span></li>
          </ul></div></div>
        </div>
      </Section>

      <Section id="faq" width="text"><SectionHead title="Questions owners ask" align="center" /><div className="mt-8"><Faq schema items={faqs} /></div></Section>
      <FinalCta link={{ href: "/book-call/?outcome=inbound-engine", label: "or book a call" }} />
    </PaperShell>
  );
}
