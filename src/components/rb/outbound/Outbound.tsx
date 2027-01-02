import { Faq, PaperShell } from "@/components/paper";
import ReplyPile from "@/components/sprint/outbound/ReplyPile";
import "@/components/sprint/outbound/outbound.css";
import { START } from "../offers";
import { App, Face, FreeEnd, Head, OneLook, One, Openings, Penn, Quiet, Room, Tick } from "../kit";
import { HeroAround, HeroOneBuyer, HeroWeek } from "./heroes";
import { Buyers, Channels, Copy, Decide, Delivery, PennRoom } from "./sections";
import "./outbound.css";

/** /outbound/, the rebuild of 2 January 2027. Plan: campaign-master sprint-2027-01/PAGE-SECTIONS.md version 3. Claims: outbound/data.ts and PROOF-AND-CREDIBILITY.md. */
const LOOK = [
  { id: "buyers", name: "Find the buyers", line: "From anywhere, with a reason to write.", node: <div className="ol-find">{["hiring", "trade show", "old lead", "directory", "you named it"].map((x, k) => <span key={x} style={{ "--n": k } as React.CSSProperties}>{x}</span>)}<Face name="Dana Whitlock" s={74} /></div> },
  { id: "channels", name: "Email and LinkedIn", line: "Two places, one conversation.", node: <div className="ol-two"><App n="gmail" s={62} /><i /><Face name="Dana Whitlock" s={60} /><i /><App n="linkedin" s={58} /></div> },
  { id: "copy", name: "Emails worth answering", line: "Researched first, then five short lines.", node: <div className="ol-copy"><p>Dana,</p><p><mark>Eleven night shift jobs</mark> went up for Grove City in nine days.</p><p>Want the plan we used?</p></div> },
  { id: "penn", name: "Replies become calls", line: "Penn answers, chases and books.", node: <div className="ol-penn"><Penn mood="waving" s={96} /><p>Thursday at 2:30?</p></div> },
  { id: "delivery", name: "They arrive", line: "24 inboxes, watched every day.", node: <div className="ol-grid">{Array.from({ length: 24 }, (_, k) => <i key={k} style={{ "--n": k } as React.CSSProperties} />)}</div> },
  { id: "proof", name: "You see what came back", line: "All of it, the no’s too.", node: <div className="ol-num"><b>529</b><span>interested, one campaign</span></div> },
];
const QA = [
  { q: "How many meetings do you promise?", text: "None, and be careful with anyone who does before they’ve seen your market. If yours doesn’t bite, we change the market or the offer, or move the work to something else at the same price." },
  { q: "What do you need from me?", text: "Who you want to reach, whose name we write in, and a yes on the words. About two hours in the first month, less after that." },
  { q: "Will this annoy people in my market?", text: "You see the names first and can take anyone off. Each person gets one email and one follow-up. Whoever says stop is off every list the same day." },
  { q: "How do I hear about replies?", text: "In a Slack channel with us in it. Every interested person lands there with what they said and what happens next." },
  { q: "When does it start?", text: "New inboxes warm up for about two weeks, so emails start in week three. LinkedIn can start earlier." },
];
export default function Outbound() {
  return (
    <PaperShell className="rb rb-out">
      <header><Openings items={[{ name: "All around", node: <HeroAround /> }, { name: "One buyer", node: <HeroOneBuyer /> }, { name: "Your week", node: <HeroWeek /> }]} /></header>
      <div className="pp-in"><div className="ou-proof"><b>529</b><p>people interested, from one campaign to 11,436.</p><span /><p>5.0 on Clutch</p><p>4.9 on Upwork</p></div></div>
      <OneLook title="Everything between a stranger and a call." items={LOOK} />
      <Buyers />
      <Channels />
      <Copy />
      <PennRoom />
      <Delivery />
      <Room id="proof" tone="paper">
        <Head title="What really comes back." sub="3,842 replies to cold emails. One mark is one reply." />
        <div className="ox ou-pile"><ReplyPile /></div>
        <div className="ou-snaps">
          <figure className="is-big"><One n="529" src="11,436 people, March and April">interested in a software company’s free trial.</One></figure>
          <figure><b>102</b><p>interested in a conference</p><small>17,181 people, December 2025</small></figure>
          <figure><b>48</b><p>of 423 founders wrote back to a video studio</p><small>April 2026</small></figure>
        </div>
        <p className="ou-usual"><Tick /> These are good ones. Our usual is about 1 interested person for every 200 we write to.</p>
        <div className="ou-say"><figure><a href="https://www.youtube.com/watch?v=ze3G9OwQcUg" target="_blank" rel="noopener">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/outbound/client-martijn.webp" width={88} height={88} alt="Martijn Versteeg, watch the video" loading="lazy" /></a><div><blockquote>“1st confirmed ticket sale through you!”</blockquote><figcaption>Martijn Versteeg, Group Effort. <a className="pp-link" href="https://www.youtube.com/watch?v=ze3G9OwQcUg" target="_blank" rel="noopener">Hear him</a></figcaption></div></figure>
          <figure><div><blockquote>“I have a letter of intent coming from a big player!”</blockquote><figcaption>John Speights, JAMS Media</figcaption></div></figure></div>
      </Room>
      <Decide />
      <Room id="questions"><div className="ou-qa"><Head title="Before you ask."><p className="ou-more"><Quiet href="/pricing/">See pricing</Quiet></p></Head><Faq schema items={QA} /></div></Room>
      <FreeEnd title="Your first campaign is free." sub="Up to 1,500 of your buyers, found and written to by us. If your company fits, we start." button="Start my free campaign" href={START.outbound.href} quiet="No card. We look at every company first and tell you honestly if it won’t work."
        art={<div className="ou-end"><App n="gcal" s={44} /><b>Your first call</b><span>with somebody you picked</span></div>} />
    </PaperShell>
  );
}
