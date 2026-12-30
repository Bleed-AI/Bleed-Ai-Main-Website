import { Btn, Faq, PaperShell, Section, SectionHead, TextLink } from "@/components/paper";
import { PLAN_FROM } from "@/lib/offer";
import { ASK, CALL, QUESTIONS, RESULTS } from "./data";
import HeroStory from "./HeroStory";
import PenMark from "./PenMark";
import EndHand from "./EndHand";
import Burned from "./Burned";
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
const usd = (x: number) => `$${n(x)}`;

const HOLDS = [
  ["Up to 15,000 emails", "to about 7,500 people"],
  ["Up to 600 LinkedIn invitations", "from your profile"],
  ["A landing page", "built once"],
  ["Unlimited posts", "up to 5 a week"],
  ["Unlimited articles", "a new one every week"],
  ["Every email reply answered", "by Penn"],
  ["Strategy call and a one page report", ""],
];
const SAMPLE = [
  ["Dana Whitlock", "Brindlewood Pet Food", "11 night shift ads in nine days"],
  ["Marcus Oyelaran", "Quillan Outdoor", "Two buildings since June, peak ahead"],
  ["Ines Carvalho", "Hollin Kitchens", "Adding a second shift in May"],
];

export default function OutboundPage() {
  return (
    <PaperShell className="ox">
      <header>
        <div className="pp-in ox-top">
          <h1 className="pp-h1">Book meetings with buyers you picked.</h1>
          <div>
            <p className="pp-sub">You say who fits. We find them, write to the person who decides, and answer every email reply until there&rsquo;s a call. <b>From {usd(PLAN_FROM)} a month.</b></p>
            <div className="ox-acts"><Btn href={ASK.href}>{ASK.label}</Btn><p className="pp-small">Free, no card. By name, with the reason for each one and three finished emails.</p><TextLink href={CALL.href}>{CALL.label}</TextLink></div>
          </div>
        </div>
        <HeroStory />
      </header>

      <Section id="one-company">
        <SectionHead title="Three companies go in. One gets thrown out." sub="Say you run a staffing company for warehouses. This is your market." />
        <FollowOne />
        <p className="pp-ex ox-exline">Example, companies and people made up</p>
      </Section>

      <Section id="burned">
        <Burned />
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
        <Machine />
      </Section>

      <Section id="aim">
        <SectionHead title="Who should we write to?" sub="Every square is a company in your market, every dot a person. Switch any month, same price." />
        <Aim />
      </Section>

      <Section id="a-month">
        <SectionHead title="What a month looks like, and what it costs." sub="Email stays quiet for two weeks on purpose, new inboxes have to warm up first. You give it about two hours." />
        <div className="ox-monthgrid">
          <FirstMonth />
          <div className="pp-sheet is-ink ox-tag25">
            <p className="ox-usd"><b>{usd(PLAN_FROM)}</b> a month</p>
            <ul>{HOLDS.map((h) => <li key={h[0]}>{h[0]} <span>{h[1]}</span></li>)}</ul>
            <p>Every outside tool is paid by us. Sending domains are the one extra, about $13 each, once, and they stay yours. The full 15,000 emails need about 14.</p>
            <p>Month to month. The first month costs the same and sends less.</p>
            <TextLink href="/pricing/">Want more, or a different mix? See pricing</TextLink>
          </div>
        </div>
        <p className="ox-day30"><b>Day 30.</b> Most people who say yes do it within a day, so by now we know. If your market didn&rsquo;t bite, we change the market or the offer, or move the work to something else at the same price.</p>
      </Section>

      <Section id="results" tone="paper" seed={47}>
        <div className="ox-count120">
        <SectionHead title="120,000 people written to since April. This is what came back." />
        <p className="ox-rates rv"><b>1.9%</b> wrote back. <b>0.5%</b> were interested.</p>
        <p className="ox-inter">Interested means they wrote back and wanted to know more. It is not a call yet. Ours and our clients&rsquo; campaigns, 17 April to 22 December 2026, automatic replies left out. Without our best one it&rsquo;s 1.6% and 0.3%.</p>
        </div>
        <h3 className="ox-four">Four campaigns, the flop included. <span>The first two are not in that count.</span></h3>
        <div className="ox-results">
          {RESULTS.map((r) => (
            <article key={r.who} className={r.bad ? "is-bad" : ""}>
              <p className="ox-rnum"><b>{r.big}{(r.bad || r.hit === 529) && <PenMark strike={r.bad} />}</b> {r.unit}</p>
              <div className="ox-rbody">
                <h3>{r.who}</h3>
                <div className="ox-scale" aria-hidden="true"><i style={{ width: `${(r.sent / MAX) * 100}%` }}><u style={{ width: `${(r.hit / r.sent) * 100}%` }} /></i></div>
                <p>{n(r.sent)} people{r.when ? `, ${r.when}` : ""}. {r.line}</p>
                {r.shot && <details><summary>See the dashboard</summary>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.shot} width={1086} height={148} alt={`Sending dashboard of this campaign: ${r.big} ${r.unit}, ${n(r.sent)} sequences started`} loading="lazy" /></details>}
              </div>
            </article>
          ))}
        </div>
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


      <Section id="not-for-you" className="ox-notsec">
        <div className="ox-not">
          <div><h2 className="pp-h2">Not for you if</h2><p className="pp-sub">It&rsquo;s made for founder-led companies of about 10 to 50 people with nobody in marketing.</p></div>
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
            <p className="pp-sub">With the reason to write to each one now, and three finished emails. Free, no card.</p>
            <div className="ox-acts"><Btn href={ASK.href}>{ASK.label}</Btn><TextLink href={CALL.href}>{CALL.label}</TextLink></div>
          </div>
          <div className="ox-list25" role="img" aria-label="An example of the list: a name, a company and the reason to write now, 25 rows.">
            <div className="pp-sheet" aria-hidden="true">
              {SAMPLE.map((s, i) => <div key={s[0]} className="r"><span>{i + 1}</span><b>{s[0]}</b><em>{s[1]}</em><p>{s[2]}</p><i>email written</i></div>)}
              <div className="more"><span>and 22 more<EndHand /></span></div>
            </div>
            <span className="pp-ex">Example</span>
          </div>
        </div>
      </Section>
    </PaperShell>
  );
}
