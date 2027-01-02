import { Faq, PaperShell } from "@/components/paper";
import { HOLDS, START } from "../offers";
import { App, Face, FreeEnd, Head, OneLook, Openings, Quiet, Room, Tick } from "../kit";
import { Clip, Wave, Who } from "./bits";
import { IMG, LAB, TAHA } from "./paths";
import { HeroFeed, HeroFilm, HeroSentence } from "./heroes";
import { BigComment, BigFilm, BigFound, BigPost, BigStudy, BigTalk } from "./bigs";
import { Comments, Drafts, Films, Found, Posts, Talk, Three } from "./sections";
import "./authority.css";

/**
 * /linkedin-authority/, the rebuild of 2 January 2027. Plan: campaign-master sprint-2027-01/PAGE-SECTIONS.md version 3.
 * Claims: 38 = content_pieces, Taha's profile, published 31 October to 2 January. The rest stands beside its room in sections.tsx.
 */
const LOOK = [
  { id: "talk", big: <BigTalk />, name: "You talk", line: "30 minutes, about things you know.", node: <div className="rl-talk"><Wave n={26} /><p>“So this customer calls me on a Sunday…”</p></div> },
  // eslint-disable-next-line @next/next/no-img-element
  { id: "posts", big: <BigPost />, name: "Posts", line: "On your profile and your company page.", node: <div className="rl-posts">{["bumping", "length"].map((x) => <img key={x} src={`${IMG}/post-${x}.webp`} width={720} height={900} alt="" loading="lazy" />)}</div> },
  { id: "films", big: <BigFilm />, name: "Short films", line: "Drawn by us. You stay off camera.", node: <Clip className="rl-film" src={`${LAB}/wall/just-say-ovens.mp4`} poster={`${LAB}/wall/just-say-ovens.webp`} w={432} h={540} label="Our film Just say ovens" /> },
  { id: "comments", big: <BigComment />, name: "Comments", line: "Useful ones, where your buyers read.", node: <div className="rl-com"><p>Why do our emails land in spam?</p><div><Who s={36} role="2 hours ago" /><em>Under 60 words, almost 90% got in.</em></div></div> },
  { id: "found", big: <BigFound />, name: "Profile and listings", line: "So they find you when they look.", node: <div className="rl-prof"><i /><Face name="Priya Raman" s={64} tone={4} /><p><b>Priya Raman</b>Chilled food at your kitchen before 6 AM.</p></div> },
  { id: "study", big: <BigStudy />, name: "Your own study", line: "A number with your name on it.", node: <div className="rl-study">{Array.from({ length: 60 }, (_, k) => <i key={k} className={k < 10 ? "on" : ""} />)}</div> },
];
const QA = [
  { q: "I’ve never posted. What would I even say?", text: "More than you think. We don’t ask what inspired you. We ask about the Sunday a customer called, the job you turned down, the thing your market gets wrong. The posts are already in your answers." },
  { q: "What if I don’t answer for a few days?", text: "Then nothing goes out. A post waits until you’ve read it. A comment only makes sense while the post above it is new, so without your yes we throw it away and write another one later." },
  { q: "Will people notice that AI helped?", text: "AI does most of the drafting. The stories are yours, every number needs a source, and whatever you’d never say out loud goes back. In health, legal and finance your own expert reads everything first." },
  { q: "How much of my time does it take?", text: "About two hours a month: one talk of 30 minutes, a quarter of an hour a week to read and say yes, and a call about what comes next." },
  { q: "My profile or our company page?", text: "Both. Up to five posts a week are shared between them, three in health, legal and finance, and each gets its own words." },
  { q: "When does it bring in work?", text: "Nobody can give you a date, and we won’t. Being known takes months. If you need calls this quarter, start with outbound and let the posts run next to it." },
  { q: "Who answers the people who write to me?", text: "You do, and we tell you who wrote. They’re talking to you, and it’s the part they remember." },
  { q: "Does it work outside the United States?", text: "Yes, wherever your buyers read English. We write in English, so for another language ask us first." },
];
export default function Authority() {
  return (
    <PaperShell className="rb rb-auth">
      <header><Openings items={[{ name: "Four weeks", node: <HeroFeed /> }, { name: "The film", node: <HeroFilm /> }, { name: "One sentence", node: <HeroSentence /> }]} /></header>
      <div className="pp-in"><div className="ra-proof"><b>38</b><p>posts and films on our own founder’s profile in nine weeks. We try it on ourselves first.</p><a className="k-quiet" href={TAHA} target="_blank" rel="noopener noreferrer"><App n="linkedin" s={20} /> Read them</a><span /><p>5.0 on Clutch</p></div></div>
      <OneLook title={<>You talk once.<br />People see you all month.</>} items={LOOK} />
      <Talk />
      <Three />
      <Drafts />
      <Posts />
      <Films />
      <Comments />
      <Found />
      <Room id="questions"><div className="ra-qa"><Head title="Before you ask."><p className="rs-after"><Quiet href="/pricing/">See pricing</Quiet></p><p className="ra-next">Need buyers sooner? <a href="/outbound/">We go and find them.</a></p></Head><Faq schema items={QA} /></div></Room>
      <FreeEnd title="Your first week on LinkedIn is free." sub="Three posts and five comments, ready for your yes. Or one animated film, up to 90 seconds." button="Get my free week" href={START.authority.href} quiet="No card. Not in it: rewriting your profile or your listings."
        art={<ul className="ra-week">{HOLDS.authority.gets.map((t) => <li key={t}><Tick s={24} /><span>{t}</span></li>)}</ul>} />
    </PaperShell>
  );
}
