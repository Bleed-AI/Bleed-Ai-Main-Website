import type { Metadata } from "next";
import { Btn, Faq, FinalCta, PageHero, PaperShell, PaperTable, Section, SectionHead, Strip, TextLink, Ticks } from "@/components/paper";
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
  { name: "Sign-ups for a software product", sent: "11,436 people written to.", got: "529", what: "interested" },
  { name: "Seats at a paid conference", sent: "17,181 people written to in one December.", got: "102", what: "interested" },
  { name: "Explainer videos for software founders", sent: "423 people written to, all of whom had just launched something.", got: "48", what: "wrote back" },
];
const quotes = [
  { q: "Communication and speed is super relevant, and those are really good with Bleed. And what I found is I don't need to worry about anything.", who: "Martijn Versteeg, Group Effort", from: "on video", href: "https://www.youtube.com/watch?v=ze3G9OwQcUg" },
  { q: "Great job on the emails boss. I have a letter of intent coming from a big player!", who: "John Speights, JAMS Media", from: "in a message" },
  { q: "They went above and beyond.", who: "Ahmad Jabbir", from: "on Clutch, December 2025", href: "https://clutch.co/profile/bleed-ai" },
];
const path: { t: string; p: string; ids: string[] }[] = [
  { t: "Something changes at a company", p: "They hire a head of sales, open a site, post the exact job your product does, or come back to your pricing page.", ids: ["job-signals", "website-visitors"] },
  { t: "We find the person who decides", p: "A name, a role and an address that has been checked. You see the list and say yes before anyone hears from us.", ids: ["buyer-list"] },
  { t: "They get a short email that says why now", p: "Two emails at most, under the length where Outlook starts binning them. The same person sees you on LinkedIn that week.", ids: ["email-campaign", "linkedin-outreach"] },
  { t: "We handle what comes back", p: "Questions, \u201cnot now\u201d, \u201csend me more\u201d. We answer in your voice, follow up, and wake up the ones who went quiet months ago.", ids: ["reactivation", "direct-mail"] },
  { t: "A call lands in your calendar", p: "You get the conversation so far, so you never start cold.", ids: [] },
];
const faqs = [
  { q: "Do you send from my domain?", text: "No. We send from separate domains that are set up and warmed first, so your main domain stays clean." },
  { q: "Who handles the replies?", text: "We do. Every reply is handled in your voice. When a buyer is interested, you get the conversation and the meeting." },
  { q: "How fast is the first send?", text: "Outbound email is opening in small groups. Every campaign sends from its own warmed inboxes, and those take a few weeks to get ready, so we open a few at a time. Join the list and we tell you when your inboxes are ready." },
  { q: "What if a market does not bite?", text: "We change it. A new market, a new angle, or a different kind of work altogether, like LinkedIn posts or articles, from the start of the next month. No new contract, no starting over." },
  { q: "Is there a contract?", text: "No. It is month to month. Cancel any time." },
];

export default function OutboundPage() {
  return (
    <PaperShell>
      <PageHero
        title={<>Book meetings with <span className="whitespace-nowrap"><Strip>buyers you picked</Strip>.</span></>}
        sub="We find the companies where something just changed, reach the person who decides by email and LinkedIn, and handle every reply until a call is on your calendar."
        actions={<><Btn href={LIST}>Join the outbound list</Btn><TextLink href="/book-call/?outcome=outbound">or book a call</TextLink></>}
        art={
          <figure className={o.shot}>
            <div className={o.frame}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/services/outbound/saas-trial-campaign.webp" width={1240} height={387} alt="Dashboard of a campaign we ran: 11,436 people written to, 8.32% reply rate, 55.57% of replies positive, 529 opportunities" />
            </div>
            <figcaption className={o.tag}><b>529</b><span>people wanted the next step, from one campaign. This is its dashboard, with the estimated value taken out.</span></figcaption>
          </figure>
        }
      />

      <Section id="proof">
        <SectionHead title="Real campaigns. Real numbers." sub="Outbound is where our track record comes from. Interested means a reply from someone who wanted the next step, counted in the tool that sent the emails." />
        <div className={o.ledger}>
          {campaigns.map((c) => <div key={c.name} className={`${o.row} rv`}><h3>{c.name}</h3><p>{c.sent}</p><b>{c.got}<small>{c.what}</small></b></div>)}
        </div>
      </Section>

      <Section id="clients" tone="paper" seed={4}>
        <SectionHead title="What they said about it." />
        <div className={o.quotes}>
          {quotes.map((x) => <figure key={x.who} className="rv"><blockquote>&ldquo;{x.q}&rdquo;</blockquote><figcaption>{x.who}, {x.href ? <a href={x.href} target="_blank" rel="noopener noreferrer" className="pp-link">{x.from}</a> : x.from}</figcaption></figure>)}
        </div>
        <p className="mt-12 text-[16.5px]"><TextLink href="/#results-section">Watch three clients talk about it on camera</TextLink></p>
      </Section>

      <Section id="how">
        <SectionHead title="What happens to one buyer." sub="Every campaign is this, a few hundred times a month." />
        <ol className={o.path}>
          {path.map((s) => (
            <li key={s.t} className="rv"><i aria-hidden="true" /><h3>{s.t}</h3><p>{s.p}</p>{s.ids.length > 0 && <p className={o.with}>{s.ids.map((id) => <a key={id} href={slotHref(id)} className="pp-link">{slotById(id).name}</a>)}</p>}</li>
          ))}
        </ol>
      </Section>

      <Section id="domain" tone="ink" seed={13} width="mid">
        <h2 className="pp-h2">We handle the sending setup, so you never risk your domain.</h2>
        <p className="mt-6 max-w-[640px] text-[18px] leading-[1.65]">Every campaign goes out from separate domains and inboxes that were warmed for weeks. They are checked every week. If one gets tired, it rests and another takes over. Your own domain never sends a cold email, and at the end the domains, the inboxes, the lists and the copy are yours.</p>
      </Section>

      <Section id="packages">
        <SectionHead title="Start with a test. Keep what works." sub={<>What it costs is on one page. <TextLink href={PRICING_LINK.href}>{PRICING_LINK.label}</TextLink></>} />
        <div className={o.ways}>
          <div>
            <h3>Test one market</h3>
            <p>One market, worked by email and LinkedIn for a clear read on whether it bites.</p>
            <Ticks items={["1,500 emails a month to about 750 buyers you picked", "The list behind it, built on signals", "LinkedIn requests and messages to the same people", "Fresh hires and job posts, reached every week", "Every reply handled and followed up"]} />
          </div>
          <div id="specialist" className="scroll-mt-24">
            <h3>Outbound Specialist</h3>
            <p>For outbound that already works and needs more of it: several markets, constant tests, lists built per account.</p>
            <PaperTable label="Outbound Specialist levels">
              <table>
                <thead><tr><th scope="col">Level</th><th scope="col">Emails a month</th><th scope="col">Markets</th><th scope="col">Tests</th></tr></thead>
                <tbody>
                  <tr><th scope="row">Focused</th><td>Up to 6,000</td><td>One, worked deep</td><td>2 new ones a month</td></tr>
                  <tr><th scope="row">Scaled</th><td>Up to 12,000</td><td>Two or three at once</td><td>4 running every month</td></tr>
                  <tr><th scope="row">Full engine</th><td>Up to 25,000</td><td>Several at once</td><td>A new angle every week</td></tr>
                </tbody>
              </table>
            </PaperTable>
            <p className="!mb-0 mt-6">All three include LinkedIn to the same buyers, every reply handled, and a report every week. The full engine adds direct mail to your top accounts.</p>
          </div>
        </div>
      </Section>

      <Section id="numbers" tone="paper" seed={21} width="mid">
        <SectionHead title="What could outbound return for you?" sub="Put in your deal size and close rate and see what a campaign could bring back. It takes about ten seconds, and it does not ask for your email." />
        <div className="mt-8"><Btn href="/free-tools/cold-email-roi-calculator/" plain>Open the calculator</Btn></div>
      </Section>

      <Section id="faq" width="text"><SectionHead title="The things people ask first." align="center" /><div className="mt-8"><Faq schema items={faqs} /></div></Section>
      <FinalCta link={{ href: LIST, label: "or join the outbound list" }} />
    </PaperShell>
  );
}
