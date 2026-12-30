"use client";
import { useState, type ReactNode } from "react";
import { ArticlePage, EmailThread, LinkedInPost, NamesChart } from "../exhibits";
import Icon from "../exhibits/Icon";
import { Scene } from "../kit/kit";
import type { WayId } from "./ways";
import "./labels.css";
import "./D.css";

/** ONE QUESTION, FOUR WAYS. The post, the article and the page are real and live; the email is an example with a real finding. All come from one question: which companies does AI name?
 *  email: marked Example. It is our GITEX email of 14 December 2026, reworded so every sentence holds. The finding is real and kept vague on purpose, so the exhibitor cannot recognise
 *    himself: the answers are saved in campaign-master, leads/gitex-dubai-2026/gap-2026-12-11/answers.jsonl.
 *  post: Taha, 24 Dec 2026. article: bleedai.com/blog/ai-search-citation-study-2026, live since 23 Nov 2026, 400 answers. page: bleedai.com/who-ai-names/managed-it-providers, live, 48 answers (content/boards). */
const Bar = ({ w }: { w: number }) => <span className="waysD-bar" style={{ width: w }}><span>name removed</span></span>;
const MAIL = [{ from: "Taha Anwar", to: "an exhibitor", photo: "/images/taha-headshot.jpg", when: "December 2026", body: [
  <>Hey <Bar w={64} />,</>, <>Hope GITEX went well for <Bar w={110} />. I asked ChatGPT something your buyers might ask:</>,
  <>&ldquo;Which tool should a company like ours use for this?&rdquo;</>,
  <>It named two others. <Bar w={110} /> didn’t come up.</>, "Can I send you the full answer, and what I’d change first?", "Best,", "Taha"] }];
const IT: [string, number][] = [["Dataprise", 28], ["Ntiva", 28], ["Thrive", 25], ["Corsica", 19], ["Magna5", 14], ["Electric", 13]];
const ITEMS: { id: WayId; name: string; did: string; show: ReactNode }[] = [
  { id: "outbound", name: "The email", did: "An email that tells them who ChatGPT named.", show: <EmailThread subject="who ChatGPT named" messages={MAIL} tools={false} /> },
  { id: "authority", name: "The post", did: "A post with what we found.", show: <LinkedInPost /> },
  { id: "ai", name: "The article", did: "The full study on our site, for people and for ChatGPT.", show: <ArticlePage url="bleedai.com/blog/ai-search-citation-study-2026" title="Who Does AI Name? We Asked ChatGPT and Three Others Which Agency to Hire, 400 Times" lead="20 questions a small company asks before it hires outside help, put to ChatGPT, Claude, Perplexity and Google." figure={<img src="/images/blog/ai-search-citation-study-2026.png" alt="ChatGPT found Reddit 710 times. It never linked to it." loading="lazy" />} body={<></>} /> },
  { id: "inbound", name: "The page", did: "A free page to look things up in.", show: <div className="waysD-page k-win"><p className="waysD-url"><Icon n="lock" s={14} />bleedai.com/who-ai-names/managed-it-providers</p><div><NamesChart rows={IT} of={48} title="Who ChatGPT, Claude, Perplexity and Google name for managed IT" sub="48 answers: 4 questions, asked on 20 and 22 December 2026." source="Counts how often a name comes up, not a ranking of quality. None of them paid us." /></div></div> },
];
export default function WaysOne() {
  const [front, setFront] = useState<[WayId, WayId]>(["outbound", "ai"]); // left sheet, right sheet; the other two stand behind
  const bring = (id: WayId) => setFront(([l, r]) => (id === l || id === r ? [l, r] : id === "authority" ? [l, id] : [id, r]));
  const back = ITEMS.filter((x) => !front.includes(x.id)).map((x) => x.id);
  const slot = (id: WayId) => (id === front[0] ? "is-left" : id === front[1] ? "is-right" : id === back[0] ? "is-back1" : "is-back2");
  return (
    <Scene room="paperroom" className="waysD" label="What we do" at={0.2}>
      <div className="k-in">
        <div className="waysD-head"><h2 className="k-h2">We keep asking one question. We use the answers four ways.</h2><p className="k-p">“Which companies does AI name?” Four agencies would each have asked it, or not at all.</p></div>
        <div className="waysD-names" role="group" aria-label="Bring one to the front">{ITEMS.map((x) => <button key={x.id} type="button" aria-pressed={front.includes(x.id)} onClick={() => bring(x.id)}><b>{x.name}</b><span>{x.did}</span></button>)}</div>
        <div className="waysD-table">{ITEMS.map((x) => <div key={x.id} className={`waysD-item ${slot(x.id)}`} onClick={() => bring(x.id)}><p className="waysD-label"><b>{x.name}</b>{x.did}</p><div className="waysD-sheet">{x.show}</div></div>)}</div>
      </div>
    </Scene>
  );
}
