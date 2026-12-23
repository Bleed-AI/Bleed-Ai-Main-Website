import ButtonNote from "@/components/free-build/ButtonNote";
import type { Metadata } from "next";
import { Btn, Faq, FinalCta, PageHero, PaperShell, Section, SectionHead, Strip, TextLink, Ticks } from "@/components/paper";
import ToScale from "@/components/packages/ToScale";
import o from "@/components/packages/outbound.module.css";
import { FREE_BUILD, PRICING_LINK } from "@/lib/offer";
import { generateMetadata as buildMeta } from "@/lib/seo";
import { outcomeById, slotById, slotHref } from "@/lib/slots";

const outcome = outcomeById("outbound");
const LIST = `${FREE_BUILD.href}?outcome=outbound`;

export const metadata: Metadata = buildMeta({
  title: `${outcome.name}: ${outcome.title}`,
  description:
    "Meetings with buyers you picked. We find the companies showing the right signals, reach the people who decide by email and LinkedIn, and handle every reply.",
  path: "/outbound",
  noindex: false,
});

const campaigns = [
  { name: "Seats at a paid conference", sent: "17,181 people written to in one December.", got: "102", what: "interested" },
  { name: "Explainer videos for software founders", sent: "423 people written to, all of whom had just launched something.", got: "43", what: "wrote back" },
];
const quotes = [
  { q: "Communication and speed is super relevant, and those are really good with Bleed. And what I found is I don't need to worry about anything.", who: "Martijn Versteeg, Group Effort", from: "on video", href: "https://www.youtube.com/watch?v=ze3G9OwQcUg" },
  { q: "Great job on the emails boss. I have a letter of intent coming from a big player!", who: "John Speights, JAMS Media", from: "in a message" },
];
const path: { t: string; p: string; ids: string[] }[] = [
  { t: "Something changes at a company", p: "They hire a head of sales, open a site, post the exact job your product does, or come back to your pricing page.", ids: ["job-signals", "website-visitors"] },
  { t: "We find the person who decides", p: "A name, a role and an address that has been checked. You go through the list before anyone hears from us.", ids: ["buyer-list"] },
  { t: "They get a short email that says why now", p: "Two emails at most, short enough for Outlook to let them in. The same person sees you on LinkedIn that week.", ids: ["email-campaign", "linkedin-outreach"] },
  { t: "We handle what comes back", p: "Questions, \u201cnot now\u201d, \u201csend me more\u201d. Penn, our AI, writes each answer in your voice, and you can see every one before it goes if you want. Then we wake up the ones who went quiet months ago.", ids: ["reactivation", "direct-mail"] },
  { t: "A call lands in your calendar", p: "You get the conversation so far, so you never start cold.", ids: [] },
];
const levels = [
  { name: "Focused", mail: "Up to 6,000", markets: "One, in depth", tests: "2 new ones a month" },
  { name: "Scaled", mail: "Up to 12,000", markets: "Two or three at once", tests: "4 running every month" },
  { name: "Full engine", mail: "Up to 25,000", markets: "Several at once", tests: "A new angle every week" },
];
const faqs = [
  { q: "Do you send from my domain?", text: "No. We send from separate domains that are set up and warmed first, so your main domain stays clean." },
  { q: "Who handles the replies?", text: "Penn, our AI, reads every reply and writes the answer in your voice. You choose whether you want to see each answer before it goes out. When a buyer is interested, you get the conversation and the meeting." },
  { q: "How fast is the first send?", text: "New inboxes warm up for about two weeks before the first email goes out. Every client gets their own, so we open outbound in small groups and there can be a wait before those two weeks start. Joining the list costs nothing, and we tell you when it is your turn." },
  { q: "What if a market doesn't answer?", text: "We change it. A new market, a new angle, or a different kind of work altogether, like LinkedIn posts or articles, from the start of the next month, in the same plan." },
  { q: "Is there a contract?", text: "No. It is month to month. Cancel any time." },
];

export default function OutboundPage() {
  return (
    <PaperShell>
      <PageHero
        title={<>Book meetings with <span className="whitespace-nowrap"><Strip>buyers you picked</Strip>.</span></>}
        sub="We find the companies where something just changed, reach the person who decides by email and LinkedIn, and handle every reply until a call is on your calendar."
        actions={<><Btn href={LIST}>Join the outbound list</Btn><TextLink href="/book-call/?outcome=outbound">or book a call</TextLink><ButtonNote list /></>}
        art={<ToScale />}
      />

      <Section id="proof">
        <SectionHead title="Two more campaigns we ran." sub="Results are far apart, and yours will be different again. Interested means a reply from someone who wanted the next step, counted in the tool that sent the emails." />
        <div className={o.ledger}>
          {campaigns.map((c) => <div key={c.name} className={`${o.row} rv`}><h3>{c.name}</h3><p>{c.sent}</p><b>{c.got}<small>{c.what}</small></b></div>)}
        </div>
        <figure className={`${o.dash} rv`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/services/outbound/saas-trial-campaign.webp" width={1240} height={387} loading="lazy" alt="Dashboard of a campaign we ran: 11,436 people written to, 8.32% reply rate, 55.57% of replies positive, 529 opportunities" />
          <figcaption>The dashboard of the campaign at the top of this page, with the estimated value taken out.</figcaption>
        </figure>
      </Section>

      <Section id="clients" tone="paper" seed={4}>
        <SectionHead title="What they said about it." />
        <div className={o.quotes}>
          {quotes.map((x) => <figure key={x.who} className="rv"><blockquote>&ldquo;{x.q}&rdquo;</blockquote><figcaption>{x.who}, {x.href ? <a href={x.href} target="_blank" rel="noopener noreferrer" className="pp-link">{x.from}</a> : x.from}</figcaption></figure>)}
        </div>
        <p className="mt-12 text-[16.5px]"><a href="/#results-section" className={o.watch}>{/* eslint-disable-next-line @next/next/no-img-element */}{["martijn", "alberto", "ahmad"].map((n) => <img key={n} src={`/images/home/client-${n}.webp`} alt="" width={56} height={56} loading="lazy" />)}<span>Watch three clients talk about it on camera</span></a></p>
      </Section>

      <Section id="how">
        <SectionHead title="What happens to one buyer." sub="A campaign does this a few hundred times a month." />
        <ol className={o.path}>
          {path.map((s) => (
            <li key={s.t} className="rv"><i aria-hidden="true" /><h3>{s.t}</h3><p>{s.p}</p>{s.ids.length > 0 && <p className={o.with}>{s.ids.map((id) => <a key={id} href={slotHref(id)} className="pp-link">{slotById(id).name}</a>)}</p>}</li>
          ))}
        </ol>
      </Section>

      <Section id="domain" tone="ink" seed={13}>
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <h2 className="pp-h2">We handle the sending setup, so you never risk your domain.</h2>
          <p className="max-w-[640px] text-[18px] leading-[1.65]">Every campaign goes out from separate domains and inboxes that were warmed up first. We check them every week. If one gets tired, it rests and another takes over. Your own domain never sends a cold email. The lists and the emails we write are yours to keep.</p>
        </div>
      </Section>

      <Section id="packages">
        <SectionHead title="Start with one market." sub={<>One market is priced on our pricing page. The three bigger sizes are priced with you on a call. <TextLink href={PRICING_LINK.href}>{PRICING_LINK.label}</TextLink></>} />
        <div className={o.ways}>
          <div>
            <h3>Test one market</h3>
            <p>One market, worked by email and LinkedIn, to find out if that market answers.</p>
            <Ticks items={["1,500 emails a month to about 750 buyers you picked", "The list behind it, built on signals", "LinkedIn requests and messages to the same people", "Fresh hires and job posts, reached every week", "Every reply handled and followed up"]} />
            <p className="mt-6 !mb-0">At the rates of the campaigns on this page, 750 people bring back somewhere between 4 and 35 who are interested. A new market can do worse, so look at the first month as a test. This is the monthly plan pointed at one goal, and any part can be swapped for another next month.</p>
          </div>
          <div id="specialist" className="scroll-mt-24">
            <h3>Outbound Specialist</h3>
            <p>For outbound that already works and needs more of it: several markets, constant tests, lists built per account.</p>
            <ul className={o.levels}>
              {levels.map((x) => <li key={x.name}><h4>{x.name}</h4><dl><div><dt>Emails a month</dt><dd>{x.mail}</dd></div><div><dt>Markets</dt><dd>{x.markets}</dd></div><div><dt>Tests</dt><dd>{x.tests}</dd></div></dl></li>)}
            </ul>
            <p className="!mb-0 mt-6">All three include LinkedIn to the same buyers, every reply handled, and a report every week. The full engine adds direct mail to your top accounts.</p>
          </div>
        </div>
      </Section>

      <Section id="numbers" tone="paper" seed={21}>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHead title="What could outbound return for you?" sub="Put in your deal size and close rate and see what a campaign could bring back. It doesn't ask for your email." />
          <Btn href="/free-tools/cold-email-roi-calculator/" plain>Open the calculator</Btn>
        </div>
      </Section>

      <Section id="faq" width="text"><SectionHead title="The things people ask first." align="center" /><div className="mt-8"><Faq schema items={faqs} /></div></Section>
      <FinalCta link={{ href: LIST, label: "or join the outbound list" }} />
    </PaperShell>
  );
}
