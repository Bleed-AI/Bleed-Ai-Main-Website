import { Btn, Faq, PaperShell, Section, SectionHead, TextLink } from "@/components/paper";
import { ASK, CALL, QUESTIONS, RESULTS } from "./data";
import HeroStory from "./HeroStory";
import FollowOne from "./FollowOne";
import ReplyPile from "./ReplyPile";
import PennDesk from "./PennDesk";
import Machine from "./Machine";
import Aim from "./Aim";
import FirstMonth from "./FirstMonth";
import "./outbound.css";

/** /outbound/, sprint January 2027. Order and lines: campaign-master sprint-2027-01/pages/outbound.md. */
const MAX = Math.max(...RESULTS.map((r) => r.sent));
const n = (x: number) => x.toLocaleString("en-US");

const HOLDS = [
  { b: "Up to 15,000 emails", s: "to about 7,500 people" },
  { b: "Up to 600 LinkedIn requests", s: "from your own profile, built up week by week" },
  { b: "2 LinkedIn posts a week", s: "so whoever looks you up finds somebody" },
  { b: "Every email reply answered", s: "and followed up, by Penn" },
  { b: "One call and a report a month", s: "what came back, counted in people" },
];
const SAMPLE = [
  ["Dana Whitlock", "Brindlewood Pet Food", "11 night shift ads in nine days"],
  ["Marcus Oyelaran", "Quillan Outdoor", "Two buildings since June, peak ahead"],
  ["Ines Carvalho", "Hollin Kitchens", "Adding a second shift in May"],
];

export default function OutboundPage() {
  return (
    <PaperShell className="ox">
      <header className="pp-in ox-top">
        <div>
          <h1 className="pp-h1">Book meetings with buyers you picked.</h1>
          <p className="pp-sub">We find the companies that fit, write to the person who decides, and answer every email reply until a call is on your calendar.</p>
          <p className="ox-from25">From $2,500 a month</p>
          <div className="ox-acts"><Btn href={ASK.href}>{ASK.label}</Btn><p className="pp-small">Free, no card. Tell us your website and you get 25 people by name, why each one now, and the email for three of them. A person writes back within one working day.</p><TextLink href={CALL.href}>{CALL.label}</TextLink></div>
        </div>
        <HeroStory />
      </header>

      <Section id="one-company">
        <SectionHead title="Three companies go in. One gets thrown out." sub="Say you run a staffing company for warehouses. This is what we do with your market." />
        <FollowOne />
        <p className="pp-ex ox-exline">Example, companies and people made up</p>
      </Section>

      <Section id="what-comes-back" tone="paper" seed={12}>
        <SectionHead title="What really comes back." sub="3,842 replies to cold emails. One mark is one reply." />
        <ReplyPile />
      </Section>

      <Section id="replies">
        <SectionHead title="Penn answers the easy replies and asks you about the hard ones." sub="Penn is our AI agent, on day and night. Go on, answer Marcus." />
        <PennDesk />
      </Section>

      <Section id="how-we-run-it" tone="ink" seed={27}>
        <SectionHead title="Getting seen is its own job." sub="Most of this you'd never see. Press anything." />
        <Machine />
      </Section>

      <Section id="aim">
        <SectionHead title="Who should we write to?" sub="Every square is a company in your market, every dot a person. Mix the three, switch any month, same price." />
        <Aim />
      </Section>

      <Section id="first-30-days" tone="paper" seed={41}>
        <SectionHead title="Your first 30 days." sub="Email is quiet for two weeks on purpose: new inboxes have to warm up first. It takes about two hours of your time in all." />
        <FirstMonth />
        <p className="ox-day30"><b>Day 30.</b> Most people who say yes do it within a day, so by now we know. If the market didn&rsquo;t bite, we change the market or the offer, or move the work to something else at the same price.</p>
      </Section>

      <Section id="results">
        <SectionHead title="What our campaigns did, the flop included." sub="Drawn to scale. The bar is everyone we wrote to, the red is everyone who was interested." />
        <div className="ox-results">
          {RESULTS.map((r) => (
            <article key={r.who} className={r.bad ? "is-bad" : ""}>
              <p className="ox-rnum"><b>{r.big}</b> {r.unit}</p>
              <div className="ox-rbody">
                <h3>{r.who}</h3>
                <div className="ox-scale" aria-hidden="true"><i style={{ width: `${(r.sent / MAX) * 100}%` }}><u style={{ width: `${(r.hit / r.sent) * 100}%` }} /></i></div>
                <p>{n(r.sent)} people{r.when ? `, ${r.when}` : ""}. {r.line}</p>
                {r.shot && <details><summary>See the dashboard</summary><p>The dollar figure is the tool&rsquo;s guess from a typed in deal size. Ignore it, we do.</p>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.shot} width={1507} height={667} alt={`Sending dashboard of this campaign: ${r.big} ${r.unit}, ${n(r.sent)} sequences started`} loading="lazy" /></details>}
              </div>
            </article>
          ))}
        </div>
        <p className="ox-all120"><b>And everything together:</b> about 120,000 people between April and December 2026, for clients and for ourselves. 1.9% wrote back, 0.5% were interested. Without our best campaign it&rsquo;s 1.6% and 0.3%. The first two above are not in that count.</p>
        <div className="ox-voices">
          <figure>
            <a href="https://www.youtube.com/watch?v=ze3G9OwQcUg" target="_blank" rel="noopener">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/outbound/client-martijn.webp" width={88} height={88} alt="Martijn Versteeg, watch the video" loading="lazy" />
            </a>
            <div><blockquote>&ldquo;I think communication and speed is super relevant and those are really good with Bleed.&rdquo;</blockquote><figcaption>Martijn Versteeg, Group Effort, <a className="pp-link" href="https://www.youtube.com/watch?v=ze3G9OwQcUg" target="_blank" rel="noopener">on video</a></figcaption></div>
          </figure>
          <figure><div><blockquote>&ldquo;Great job on the emails boss. I have a letter of intent coming from a big player!&rdquo;</blockquote><figcaption>John Speights, JAMS Media, in a message</figcaption></div></figure>
        </div>
      </Section>

      <Section id="a-month" tone="paper" seed={47}>
        <div className="ox-price">
          <div className="pp-sheet ox-packed">
            <h2 className="pp-h2">What a month holds.</h2>
            <ul>{HOLDS.map((h) => <li key={h.b}><b>{h.b}</b><span>{h.s}</span></li>)}</ul>
            <p>A list builder, a writer, somebody for the inboxes and somebody for the replies. You hire none of them.</p>
          </div>
          <div className="pp-sheet is-ink ox-tag25">
            <p className="ox-usd"><b>$2,500</b> a month</p>
            <p>Every outside tool is paid by us. Only the sending domains are on top, about $13 each, once. The full 15,000 emails need about 14.</p>
            <p><b>Yours to keep if you stop:</b> the list, the emails, the replies, the domains.</p>
            <p>Month to month. Month one costs the same and sends less, because email starts in week three.</p>
            <TextLink href="/pricing/">Want more emails, or a different mix? See pricing</TextLink>
          </div>
        </div>
      </Section>

      <Section id="not-for-you" className="ox-notsec">
        <div className="ox-not">
          <h2 className="pp-h2">Not for you if</h2>
          <ul>
            <li>Nobody has bought what you sell yet.</li>
            <li>A customer is worth a few hundred dollars, once.</li>
            <li>You want someone to phone people. We don&rsquo;t make calls.</li>
          </ul>
        </div>
      </Section>

      <Section id="questions">
        <div className="ox-ask">
        <SectionHead title="Before you ask." />
        <div className="pp-sheet hm-faq ox-faq"><Faq schema items={QUESTIONS.map((x, i) => ({ ...x, open: i === 0 }))} /></div>
        </div>
      </Section>

      <Section id="show-me-25" className="ox-end">
        <div className="ox-endgrid">
          <div>
            <h2 className="pp-h2">See 25 of your buyers first.</h2>
            <p className="pp-sub">By name, with the reason each one is worth writing to now, and the email ready for three of them. Free, no card.</p>
            <div className="ox-acts"><Btn href={ASK.href}>{ASK.label}</Btn><TextLink href={CALL.href}>{CALL.label}</TextLink></div>
          </div>
          <div className="ox-list25" role="img" aria-label="An example of the list: a name, a company and the reason to write now, 25 rows.">
            <div className="pp-sheet" aria-hidden="true">
              {SAMPLE.map((s, i) => <div key={s[0]} className="r"><span>{i + 1}</span><b>{s[0]}</b><em>{s[1]}</em><p>{s[2]}</p><i>email written</i></div>)}
              <div className="more">and 22 more</div>
            </div>
            <span className="pp-ex">Example</span>
          </div>
        </div>
      </Section>
    </PaperShell>
  );
}
