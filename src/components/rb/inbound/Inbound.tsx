/* eslint-disable @next/next/no-img-element */
import { Faq, PaperShell } from "@/components/paper";
import { START } from "../offers";
import { App, FreeEnd, Head, OneLook, Openings, Quiet, Room, Tick } from "../kit";
import { HeroDoors, HeroLeaver, HeroNight } from "./heroes";
import { AiRoom, Articles, Decide, Handled, Visitors } from "./sections";
import { BigAi, BigApp, BigArticle, BigExtra, BigPage, BigPost } from "./big";
import { Landing } from "./pages";
import { Chain, Magnets } from "./magnets";
import "./inbound.css";

/** /inbound-engine/, the rebuild of 2 January 2027. Plan: campaign-master sprint-2027-01/PAGE-SECTIONS.md version 3. Claims: PROOF-AND-CREDIBILITY.md, research/D-service-truth.md. */
const LOOK = [
  { id: "try", name: "Free apps", line: "Useful to them, so they leave a name.", big: <BigApp />, node: <div className="lo-app"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" /><circle cx="60" cy="60" r="50" pathLength={100} /></svg><b>86</b><p><Tick />They’d get it in five seconds</p></div> },
  { id: "post", name: "They keep following up", line: "Name to you, newsletter to them.", big: <BigPost />, node: <div className="lo-post"><p><App n="gmail" s={26} /><span><b>Priya Raman</b>used your app</span></p><p><App n="gmail" s={26} /><span><b>Your newsletter</b>to Priya</span></p><p className="o"><span><b>Your offer</b>Thursday, 8:30</span></p></div> },
  { id: "ai", name: "AI brings up your name", line: "Others mention you, AI repeats it.", big: <BigAi />, node: <div className="lo-ai"><p>Who’s good at this?</p><div>{(["chatgpt", "claude", "perplexity", "google"] as const).map((a) => <App key={a} n={a} s={46} />)}</div></div> },
  { id: "articles", name: "Articles", line: "One buyer question, answered properly.", big: <BigArticle />, node: <div className="lo-art"><img src="/images/blog/how-many-follow-up-emails.png" alt="" width={1200} height={630} /><img src="/images/blog/apollo-vs-clay.png" alt="" width={1200} height={630} /></div> },
  { id: "page", name: "Landing pages", line: "One page, one job.", big: <BigPage />, node: <div className="lo-page"><b>Cold room down? We pick up at 3 AM.</b><span>Call me back</span></div> },
  { id: "visitors", name: "Two extras", line: "Visitors get a name, quiet ones a next step.", big: <BigExtra />, node: <div className="lo-vis"><span><svg viewBox="0 0 24 28"><path d="M3 2l17 12.5-7.6 1.2 4.3 8.2-3.6 1.9-4.2-8.4L3 22.8z" /></svg><b>Tom, Kestrel Parts</b></span><span><svg viewBox="0 0 24 28"><path d="M3 2l17 12.5-7.6 1.2 4.3 8.2-3.6 1.9-4.2-8.4L3 22.8z" /></svg><b>Somebody</b></span></div> },
];
const QA = [
  { q: "Have you built apps like this before?", text: "For ourselves, yes. The one on this page that reads your website is ours, so try it. For clients it’s new, which is one reason the first one is free." },
  { q: "Almost nobody visits my website. Is this for me?", text: "Yes, but we’d start somewhere else. First the articles, the posts and the places AI and buyers already look. The page and the app come once there are people to use them." },
  { q: "When do I see something?", text: "A page can be live in the first month, an app soon after it. Articles take longer: count on two to three months before the first ones show up in Google search. We don’t promise a number of leads." },
  { q: "We don’t sell anything you can calculate. What would our app do?", text: "It could read a photo, a contract or a spreadsheet, or tell people which of your services they need. We bring three ideas, you pick one." },
  { q: "I don’t use Slack. Where do the leads arrive?", text: "In your email. In Slack if you use it, with us in the same channel. You see who it is and what they typed." },
  { q: "Who puts it on our website?", text: "We do, if somebody can let us in. If nobody can, we host the page or the app for you, in your colours. It’s yours to keep." },
  { q: "How much of my time does this take?", text: "About two hours a month: one call, the questions your buyers keep asking you, and a yes on every piece before it goes live." },
];
export default function Inbound() {
  return (
    <PaperShell className="rb rb-in">
      <header><Openings items={[{ name: "While you sleep", node: <HeroNight /> }, { name: "Before and after", node: <HeroLeaver /> }, { name: "Three doors", node: <HeroDoors /> }]} /></header>
      <div className="pp-in"><div className="ri-proof"><b>1st</b><p>for one search on a software marketplace. Five days earlier this client’s page wasn’t in the first 72.</p><span /><p>5.0 on Clutch</p><p>4.9 on Upwork, Taha’s profile</p></div></div>
      <OneLook title={<><span className="ri-nb">Get found. Get the name.</span> <span className="ri-nb">Get the call.</span></>} items={LOOK} />
      <Magnets />
      <Chain />
      <AiRoom />
      <Articles />
      <Landing />
      <Visitors />
      <Handled />
      <Decide />
      <Room id="questions"><div className="ri-qa"><Head title="Before you ask."><p className="ri-more"><Quiet href="/pricing/">See pricing</Quiet></p><p><Quiet href="/outbound/">Rather have us go and find them? See Outbound</Quiet></p></Head><Faq schema items={QA} /></div></Room>
      <FreeEnd title="Your first app is free." sub="Made for companies of 2 to 25 people. It answers what your buyers ask, sends you every name, adds them to your newsletter and shows what you sell." button="Build my free app" href={START.inbound.href} quiet="Or a landing page, if you’d rather. No card, and it’s yours to keep."
        art={<div className="ri-end"><p>Will yours make it to August?</p><b>3 of 6 signs</b><span>priya@norrland.example</span><em><App n="gmail" s={22} />A new lead for you</em></div>} />
    </PaperShell>
  );
}
