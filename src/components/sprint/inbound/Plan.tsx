import { Btn, Section, SectionHead, TextLink } from "@/components/paper";
import { PLAN_FROM, PRICING_LINK, TERMS_LINE } from "@/lib/offer";
import { ASK } from "./words";

const P = `$${PLAN_FROM.toLocaleString("en-US")}`;

const MONTHS = [
  { see: "Your page and the first article are live. The calculator is ready for you to test.", you: "One call, then a yes on each piece." },
  { see: "The calculator is live. Whoever fills it in arrives with their numbers.", you: "One call, and a yes on what goes out." },
  { see: "Early articles start to show up in Google for narrow questions.", you: "Tell us which leads were any good." },
];
const EVERY = [
  ["One call a month", "Every lead that came in, which door it used, and what we do next."],
  ["Who AI names in your market", "20 buyer questions, asked to 4 assistants. You see who gets named."],
  ["Email replies answered", "If email is in your plan, Penn, our reply assistant, answers and follows up."],
  ["Outside tools", "We pay for them. Only sending domains for email are extra, about $13 each, once."],
];

export default function Plan() {
  return (
    <Section id="plan" className="ib-plan">
      <SectionHead title="The page and the calculator are built once. After that, the same money goes into your next goal." />
      <div className="ib-board rv">
        <div className="ib-cols" aria-hidden="true"><b>Month one</b><b>Month two</b><b>Month three</b></div>
        <div className="ib-lane">
          <div className="ib-bl is-once"><b>Landing page</b><span>Built once</span></div>
          <div className="ib-bl is-next"><b>Giveaway posts</b><span>The page work moves here</span></div>
        </div>
        <div className="ib-lane">
          <div className="ib-bl is-once is-tall"><b>Calculator, quiz or guide</b><span>Built once</span></div>
          <div className="ib-bl is-next is-tall"><b>LinkedIn requests and emails to buyers you pick</b><span>Up to 600 requests and 5,000 emails a month. Or posts, or a second page. You choose, any month.</span></div>
        </div>
        <div className="ib-lane"><div className="ib-bl is-on"><b>Unlimited articles, up to 1 new one a week</b><span>Two rounds of changes on each</span></div></div>
        <p className="ib-price"><b>{P}</b> every month. The price stays, the work moves.</p>
        <div className="ib-see">
          {MONTHS.map((m, i) => (
            <div key={i} data-m={i + 1}><p className="ib-see-m">{["Month one", "Month two", "Month three"][i]}</p><dl><dt>What you see{i === 0 ? " by the end of it" : ""}</dt><dd>{m.see}</dd><dt>What we need</dt><dd>{m.you}</dd></dl></div>
          ))}
        </div>
      </div>
      <p className="ib-honest">The Google line is our judgement from our own site. We won&apos;t promise a number of leads, because nobody honest can.</p>
      <div className="ib-every">
        <ul>{EVERY.map(([t, b]) => <li key={t}><b>{t}</b><span>{b}</span></li>)}</ul>
        <div className="ib-buy">
          <p><b>{P}</b> a month</p>
          <span>{TERMS_LINE} The page, the articles and the calculator are yours to keep.</span>
          <Btn href={ASK.href()}>{ASK.label}</Btn>
          <TextLink href={PRICING_LINK.href}>{PRICING_LINK.label}</TextLink>
        </div>
      </div>
    </Section>
  );
}
