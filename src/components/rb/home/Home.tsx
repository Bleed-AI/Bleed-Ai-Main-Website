import { Faq, PaperShell } from "@/components/paper";
import { Head, Openings, Quiet, Room } from "../kit";
import { HeroLast, HeroList, HeroSeat } from "./heroes";
import { AuRoom, End, Held, InRoom, Month, OutRoom, People, Proof, Six, Yes } from "./sections";
import "./home.css";
import "./rooms.css";

/** The homepage, rebuilt 2 January 2027 (campaign-master sprint-2027-01/BUILD-BRIEF.md). The one before: /before/home/, every older option: /lab/home/.
 *  Claims: clients/bleedai/PROOF-AND-CREDIBILITY.md (1a, 1b, 3), PROOF-COMMENT-FACTS.md (held-68-emails), components/lab/penn/B.tsx (the 51). */
const QA = [
  { q: "What happens after I press the button?", text: "You tell us about your company, and we look at it. If we can help, we make your free piece and show it to you. If we can’t, we say so. No card." },
  { q: "Is this just AI writing?", text: "AI does most of the drafting. The stories, numbers and opinions are yours, every claim needs a source, and nothing goes on your website or your LinkedIn before you say yes." },
  { q: "How much of my time does it take?", text: "About two hours a month: one call to get your stories, your yes on the work, and one call about what comes next." },
  { q: "We’ve been burned by an agency. Why are you different?", text: "You see finished work before you pay. Then it’s month to month, and you can stop any time." },
  { q: "Where do I hear about new leads?", text: "In a Slack channel with us in it. Every interested person lands there, with what they said and what happens next." },
  { q: "Can you promise a number of meetings?", text: "No, and be careful with anyone who does before they’ve seen your market. If something doesn’t work, we change it or put the work into something else." },
];
export default function Home() {
  return (
    <PaperShell className="rb rb-home">
      <header><Openings items={[{ name: "The last team", node: <HeroLast /> }, { name: "Your list", node: <HeroList /> }, { name: "The red seat", node: <HeroSeat /> }]} /></header>
      <div className="pp-in"><div className="hm-strip">
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/outbound/client-martijn.webp" width={60} height={60} alt="" loading="lazy" /><figcaption><b>“1st confirmed ticket sale through you!”</b><span>Martijn Versteeg, Group Effort</span></figcaption></figure>
        <p><b>5.0</b>on Clutch</p><p><b>4.9</b>on Upwork</p>
      </div></div>
      <Six />
      <OutRoom />
      <InRoom />
      <AuRoom />
      <Month />
      <Yes />
      <Held />
      <Proof />
      <People />
      <Room id="questions"><div className="hz-qa"><Head title="Before you ask."><p className="hz-more"><Quiet href="/pricing/">See pricing</Quiet></p></Head><Faq schema items={QA} /></div></Room>
      <End />
    </PaperShell>
  );
}
