import { Faq, PaperShell } from "@/components/paper";
import ReplyPile from "@/components/sprint/outbound/ReplyPile";
import "@/components/sprint/outbound/outbound.css";
import { START } from "../offers";
import { App, Face, FreeEnd, Go, Head, OneLook, Openings, Penn, Quiet, Room, Tick } from "../kit";
import { HeroAround, HeroOneBuyer, HeroWeek, Windows } from "./heroes";
import { Buyers, Channels, Copy, Decide, Delivery, PennRoom } from "./sections";
import "./outbound.css";

/** /outbound/, the rebuild of 2 January 2027. Plan: campaign-master sprint-2027-01/PAGE-SECTIONS.md version 3. Claims: outbound/data.ts and PROOF-AND-CREDIBILITY.md. */
const LOOK = [
  { id: "buyers", name: "Find the buyers", line: "From anywhere, with a reason to write.", node: <div className="ol-find">{["hiring", "trade show", "old lead", "directory", "you named it"].map((x, k) => <span key={x} style={{ "--n": k } as React.CSSProperties}>{x}</span>)}<Face name="Dana Whitlock" s={74} /></div> },
  { id: "channels", name: "Email and LinkedIn", line: "Two places, one conversation.", big: <Windows from={0} to={2} />, node: <div className="ol-two"><App n="gmail" s={62} /><i /><Face name="Dana Whitlock" s={60} /><i /><App n="linkedin" s={58} /></div> },
  { id: "copy", name: "Emails worth answering", line: "Researched first, then five short lines.", big: <div className="ob-letter"><p>Dana,</p><p><mark>Eleven night shift jobs</mark> went up for Grove City in nine days.</p><p>Your first site took about four months to fill.</p><p>We staffed two pet food warehouses in Ohio last year.</p><p><mark>Want the plan we used there?</mark></p></div>, node: <div className="ol-copy"><p>Dana,</p><p><mark>Eleven night shift jobs</mark> went up for Grove City in nine days.</p><p>Want the plan we used?</p></div> },
  { id: "penn", name: "Replies become calls", line: "Penn answers, chases and books.", big: <Windows from={2} to={5} />, node: <div className="ol-penn"><Penn mood="waving" s={96} /><p>Thursday at 2:30?</p></div> },
  { id: "delivery", name: "Built to arrive", line: "From new domains, never from yours.", big: <div className="ob-field">{Array.from({ length: 48 }, (_, k) => <i key={k} className={k === 20 ? "rest" : ""} style={{ "--n": k } as React.CSSProperties} />)}<p><Tick />yourcompany.com is never used</p></div>, node: <div className="ol-grid">{Array.from({ length: 24 }, (_, k) => <i key={k} style={{ "--n": k } as React.CSSProperties} />)}</div> },
  { id: "proof", name: "You see what came back", line: "All of it, the no’s too.", big: <div className="ob-snap"><b>529</b>{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/rb/snap-529.webp" width={1200} height={382} alt="" /></div>, node: <div className="ol-pile">{[41, 20, 8, 11, 6, 5, 9].map((h, k) => <i key={k} style={{ "--w": h } as React.CSSProperties} className={k === 6 ? "yes" : k > 2 ? "ink" : ""} />)}</div> },
];
const SNAPS = [
  { n: "529", what: "people interested in a software company’s free trial", who: "We wrote to 11,436 people who could use it. The ask was small: try it, free.", img: "/images/rb/snap-529.webp", h: 382, alt: "Sending dashboard: 11,436 people, 8.32% replied, 529 interested" },
  { n: "102", what: "people interested in tickets for a conference", who: "17,181 people in three weeks of December, all from the trade it was for.", img: "/images/rb/snap-102.webp", h: 399, alt: "Sending dashboard: 17,181 people, 102 interested" },
];
const QA = [
  { q: "We’ve been burned by an agency. Why is this different?", text: "You see the people and the emails before anything goes out, you see every reply that comes back, the bad ones too, and it’s month to month. And the first campaign is free, so you find out before you pay." },
  { q: "What does a campaign usually bring?", text: "About 1 in 200 people are interested across everything we’ve sent since April, about 1 in 300 if you leave out our best campaign. So 1,500 people usually means 5 to 8 who want to know more. Some of them become calls." },
  { q: "How many meetings do you promise?", text: "None, and be careful with anyone who does before they’ve seen your market. If yours doesn’t bite, we change the market or the offer, or move the work to something else at the same price." },
  { q: "What do you need from me?", text: "Who you want to reach, whose name we write in, and a yes on the words. About two hours a month." },
  { q: "Will this annoy people in my market?", text: "You see the names first and can take anyone off. Each person gets one email and one follow-up, and a hello on LinkedIn if you use it. Whoever says stop is off every list the same day." },
  { q: "How do I hear about replies?", text: "In a Slack channel with us in it, or by email if you don’t use Slack. Every interested person lands there with what they said and what happens next." },
  { q: "When does it start?", text: "New inboxes warm up for about two weeks, so emails start in week three. LinkedIn can start earlier." },
];
export default function Outbound() {
  return (
    <PaperShell className="rb rb-out">
      <header><Openings items={[{ name: "One buyer", node: <HeroOneBuyer /> }, { name: "Your week", node: <HeroWeek /> }, { name: "All around", node: <HeroAround /> }]} /></header>
      <div className="pp-in"><div className="ou-proof"><ul><li><App n="gmail" s={24} /><App n="linkedin" s={24} />Email and LinkedIn</li><li><Penn mood="happy" s={34} />Email replies handled</li><li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 10V8a6 6 0 0 1 12 0v2m-13 0h14v10H5z" /></svg>Your own domain stays safe</li></ul><p><b>529</b> people interested, in our best campaign</p></div></div>
      <OneLook title="Everything between a stranger and a call." sub="Made for companies of 2 to 25 people, where the founder still does the selling." items={LOOK} />
      <Buyers />
      <Channels />
      <Copy />
      <PennRoom />
      <Delivery />
      <Room id="proof" tone="paper">
        <Head title="What really comes back." sub="3,842 replies to cold emails. One mark is one reply." />
        <div className="ox ou-pile"><ReplyPile /></div>
        <div className="ou-snaps">
          {SNAPS.map((x) => <figure key={x.n}><div><b>{x.n}</b><p>{x.what}</p></div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={x.img} width={1200} height={x.h} alt={x.alt} loading="lazy" decoding="async" /><figcaption>{x.who}</figcaption></figure>)}
        </div>
        <p className="ou-usual"><Tick /> Real dashboards, two of our best. The usual is about 1 interested person in 200, and the dollar figure is the tool’s own guess.</p>
        <div className="ou-say"><figure><div><blockquote>“I have a letter of intent coming from a big player!”</blockquote><figcaption>John Speights, JAMS Media</figcaption></div></figure>
          <figure><div><blockquote>“First leads starting to come in after the rebuild.”</blockquote><figcaption>Hunter Owens, Umbrella</figcaption></div></figure></div>
        <p className="ou-again"><Go href={START.outbound.href}>{START.outbound.label}</Go></p>
      </Room>
      <Decide />
      <Room id="questions"><div className="ou-qa"><Head title="Before you ask."><p className="ou-more"><Quiet href="/pricing/">See pricing</Quiet></p></Head><Faq schema items={QA} /></div></Room>
      <FreeEnd title="Your first campaign is free." sub="We find up to 1,500 of your buyers, write to them by email, and Penn answers the replies. You say yes first." button={START.outbound.label} href={START.outbound.href} quiet="No card, no contract. We look at every company first and tell you honestly if it won’t work."
        art={<div className="ou-end"><App n="gcal" s={44} /><b>Your first call</b><span>with somebody you picked</span></div>} />
    </PaperShell>
  );
}
