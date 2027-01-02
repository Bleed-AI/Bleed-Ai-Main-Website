/* eslint-disable @next/next/no-img-element */
import { Faq, PaperShell } from "@/components/paper";
import { App, Head, OneLook, Openings, Quiet, Room, Tick } from "../kit";
import { HeroAsk, HeroCount } from "./heroes";
import { BigAsk, BigCount, BigFix, BigWrite } from "./big";
import { AskEnd, Lists, Month, Moved, Names, Narrow, Promise } from "./sections";
import "./ai.css";

/** /get-recommended-by-ai/, the rebuild of 2 January 2027: a page inside Inbound that keeps its address for search. Claims: PROOF-AND-CREDIBILITY.md 1a, sprint/ai/askAgain.json, lab/exhibits/data.ts. */
const LOOK = [
  { id: "names", name: "Count", line: "Who does AI name today?", big: <BigCount />, node: <div className="lk-c">{(["chatgpt", "claude", "perplexity", "google"] as const).map((a, k) => <p key={a}><App n={a} s={28} />{[0, 1, 2].map((x) => <i key={x} className={[[0], [], [0, 1], []][k].includes(x as never) ? "on" : ""} />)}</p>)}</div> },
  { id: "start", name: "Write", line: "Answers to the questions you’re missing from.", big: <BigWrite />, node: <div className="lk-w"><img src="/images/blog/chatgpt-same-question-different-answers.png" alt="" width={1200} height={630} /><img src="/images/blog/how-small-companies-get-recommended-by-chatgpt.png" alt="" width={1200} height={630} /></div> },
  { id: "month", name: "Fix", line: "So a machine can tell what you do.", big: <BigFix />, node: <div className="lk-f"><s>IT solutions for all sizes</s><b>IT for law firms in Copenhagen</b></div> },
  { id: "lists", name: "Ask", line: "To be on the lists AI reads.", big: <BigAsk />, node: <div className="lk-l"><p>A rival</p><p>Another rival</p><p className="you"><Tick s={17} />You</p></div> },
];
export const QA = [
  { q: "Can you promise ChatGPT will name us?", text: "No, and nobody honestly can. We promise the work, the count, and the truth about what moved and what didn’t." },
  { q: "The answer changes every time I ask. How do you measure it?", text: "By asking many times. Your 20 questions go to ChatGPT, Claude, Perplexity and Google, more than once each, and we compare how often you’re named from month to month. For one client a single count was 252 answers." },
  { q: "How long does it take?", text: "Perplexity and Google’s AI answers can move within days, ChatGPT is slower. Normal Google search takes longer, two to three months. In the first month you may see nothing yet, and we’ll say so." },
  { q: "Is this just SEO?", text: "Partly. A page that answers one question well helps on Google too. The rest is different: finding which websites the AI read, asking the people behind them, and counting names instead of rankings." },
  { q: "What happens when you ask a site to add us?", text: "We find who runs the list, write to them with the reason you belong on it, and chase. If they want money, we tell you and you decide, we’d usually leave it. You see who we asked and what came back." },
  { q: "We already pay for a tracking tool. Do we need you?", text: "Keep it, and send us its questions. If you have somebody to write the articles and chase the websites, the tool is all you need. If you don’t, that’s us." },
  { q: "We’re in health, law or finance. Does it change anything?", text: "Yes. Up to two articles a month instead of one a week, and your own expert approves each one before it’s published." },
  { q: "What do you need from us, and what do we keep?", text: "About two hours a month: a call, your facts, and a yes on every article. If you stop, everything stays yours. The articles are on your site." },
];
export default function Ai() {
  return (
    <PaperShell className="rb rb-ai">
      <header><Openings items={[{ name: "The count", node: <HeroCount /> }, { name: "Four answers", node: <HeroAsk /> }]} /></header>
      <div className="pp-in"><div className="ri-proof"><b>3 of 3</b><p>Three days after a client’s first article, Perplexity named them every time. Before, we’d asked once: no. Then it slipped. <a className="pp-link" href="#client">See all of it</a></p></div></div>
      <OneLook cols={4} title="Count, write, fix, ask. Every month." items={LOOK} />
      <Names />
      <Lists />
      <Narrow />
      <Month />
      <Moved />
      <Promise />
      <Room id="questions"><div className="ri-qa"><Head title="Common questions."><p className="ri-more"><Quiet href="/pricing/">See pricing</Quiet></p><p><Quiet href="/inbound-engine/">This is one part of Inbound</Quiet></p></Head><Faq schema items={QA} /></div></Room>
      <AskEnd />
    </PaperShell>
  );
}
