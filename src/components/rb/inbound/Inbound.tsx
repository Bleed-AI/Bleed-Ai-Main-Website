/* eslint-disable @next/next/no-img-element */
import { Faq, PaperShell } from "@/components/paper";
import { START } from "../offers";
import { App, Face, FreeEnd, Head, OneLook, Openings, Quiet, Room, Tick } from "../kit";
import { HeroDoors, HeroLeaver, HeroNight } from "./heroes";
import { AiRoom, Articles, Decide, Handled, Visitors } from "./sections";
import { Landing } from "./pages";
import { Chain, Magnets } from "./magnets";
import "./inbound.css";

/** /inbound-engine/, the rebuild of 2 January 2027. Plan: campaign-master sprint-2027-01/PAGE-SECTIONS.md version 3. Claims: PROOF-AND-CREDIBILITY.md, research/D-service-truth.md. */
const LOOK = [
  { id: "ai", name: "AI brings up your name", line: "Others mention you, AI repeats it.", node: <div className="lo-ai"><p>Who’s good at this?</p><div>{(["chatgpt", "claude", "perplexity", "google"] as const).map((a) => <App key={a} n={a} s={46} />)}</div></div> },
  { id: "articles", name: "Articles", line: "One buyer question, answered properly.", node: <div className="lo-art"><img src="/images/blog/how-many-follow-up-emails.png" alt="" width={1200} height={630} /><img src="/images/blog/apollo-vs-clay.png" alt="" width={1200} height={630} /></div> },
  { id: "page", name: "Landing pages", line: "One page, one job.", node: <div className="lo-page"><b>Cold room down? We pick up at 3 AM.</b><span>Call me back</span></div> },
  { id: "try", name: "Free apps", line: "Useful today, so they leave a name.", node: <div className="lo-app"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" /><circle cx="60" cy="60" r="50" pathLength={100} /></svg><b>86</b><p><Tick />They’d get it in five seconds</p></div> },
  { id: "visitors", name: "Who was on your site", line: "Silent visitors get a name.", node: <div className="lo-vis"><span><svg viewBox="0 0 24 28"><path d="M3 2l17 12.5-7.6 1.2 4.3 8.2-3.6 1.9-4.2-8.4L3 22.8z" /></svg><b>Tom, Kestrel Parts</b></span><span><svg viewBox="0 0 24 28"><path d="M3 2l17 12.5-7.6 1.2 4.3 8.2-3.6 1.9-4.2-8.4L3 22.8z" /></svg><b>Somebody</b></span></div> },
  { id: "handled", name: "Every lead answered", line: "Looked up, answered, booked.", node: <div className="lo-han"><Face name="Ines Carvalho" tone={2} s={64} /><i /><App n="slack" s={50} /><i /><App n="gcal" s={56} /></div> },
];
const QA = [
  { q: "Almost nobody visits my website. Is this for me?", text: "Yes, but we’d start somewhere else. First the articles, the posts and the places AI and buyers already look. The page and the app come once there are people to use them." },
  { q: "When do I see something?", text: "A page can be live in the first month, an app soon after it. Articles are slower, count on two to three months before the first ones show up in Google. We won’t promise a number of leads, and be careful with anyone who does." },
  { q: "We don’t sell anything you can calculate. What would our app do?", text: "It could read a photo, a contract or a spreadsheet, or tell people which of your services they need. We bring three ideas, you pick one." },
  { q: "Where do the leads arrive?", text: "In a Slack channel with us in it. You see who it is, what they typed, what we found about them and what happens next." },
  { q: "Who can put it on our website?", text: "We can, if somebody can let us in. If nobody can, we host the page or the app for you, in your colours. It’s yours to keep." },
  { q: "How much of my time does this take?", text: "A call a month, the questions your buyers keep asking you, and a yes on every piece before it goes live." },
];
export default function Inbound() {
  return (
    <PaperShell className="rb rb-in">
      <header><Openings items={[{ name: "Three doors", node: <HeroDoors /> }, { name: "While you sleep", node: <HeroNight /> }, { name: "Before and after", node: <HeroLeaver /> }]} /></header>
      <div className="pp-in"><div className="ri-proof"><b>1st</b><p>in the search that matters. Five days earlier this client’s page wasn’t in the top 72.</p><span /><p>5.0 on Clutch</p><p>4.9 on Upwork</p></div></div>
      <OneLook title={<><span className="ri-nb">Get found. Get the name.</span> <span className="ri-nb">Get the call.</span></>} items={LOOK} />
      <AiRoom />
      <Articles />
      <Landing />
      <Magnets />
      <Chain />
      <Visitors />
      <Handled />
      <Decide />
      <Room id="questions"><div className="ri-qa"><Head title="Before you ask."><p className="ri-more"><Quiet href="/pricing/">See pricing</Quiet></p></Head><Faq schema items={QA} /></div></Room>
      <FreeEnd title="Your first app is free." sub="A small app for your buyers that collects leads, puts them on your newsletter and shows what you sell." button="Build my free app" href={START.inbound.href} quiet="Or a landing page, if you’d rather. No card, and it’s yours to keep."
        art={<div className="ri-end"><p>Will yours make it to August?</p><b>3 of 6 signs</b><span>priya@norrland.example</span><em><App n="slack" s={22} />A new lead for you</em></div>} />
    </PaperShell>
  );
}
