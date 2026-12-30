"use client";
import { useState, type ReactNode } from "react";
import { ArticlePage, EmailThread, LinkedInPost, NamesChart } from "../exhibits";
import Icon from "../exhibits/Icon";
import { css, Scene } from "../kit/kit";
import type { WayId } from "./ways";
import "./labels.css";
import "./D.css";

/** ONE QUESTION, FOUR WAYS. The post, the article and the page are real and live; the email is an example with a real finding. All come from one question: which companies does AI name?
 *  email: marked Example. It is our GITEX email of 14 December 2026, reworded so every sentence holds. The finding is real: that question was asked on 11 Dec 2026
 *    (ChatGPT with web search, through its API) and the saved answer names those two and not the exhibitor (campaign-master leads/gitex-dubai-2026/gap-2026-12-11/answers.jsonl, 14:19 UTC).
 *  post: Taha, 24 Dec 2026. article: bleedai.com/blog/ai-search-citation-study-2026, live since 23 Nov 2026, 400 answers. page: bleedai.com/who-ai-names/managed-it-providers, live, 48 answers (content/boards). */
const Bar = ({ w }: { w: number }) => <span className="waysD-bar" style={{ width: w }}><span>name removed</span></span>;
const MAIL = [{ from: "Taha Anwar", to: "an exhibitor", photo: "/images/taha-headshot.jpg", when: "December 2026", body: [
  <>Hey <Bar w={64} />,</>, <>Hope GITEX went well for <Bar w={110} />. I asked ChatGPT something your buyers might ask:</>,
  <>&ldquo;We run marketing for a 40-location retail chain and changing offers on every store screen is a mess. What tool would help us update them all?&rdquo;</>,
  <>It named ScreenCloud and Yodeck Enterprise. <Bar w={110} /> didn&apos;t come up.</>, "Can I send you the full answer, and what I'd change first?", "Best,", "Taha"] }];
const IT: [string, number][] = [["Dataprise", 28], ["Ntiva", 28], ["Thrive", 25], ["Corsica", 19], ["Magna5", 14], ["Electric", 13]];
const ITEMS: { id: WayId; name: string; did: string; show: ReactNode }[] = [
  { id: "outbound", name: "Outbound", did: "We told companies who ChatGPT named instead of them.", show: <EmailThread subject="after gitex" messages={MAIL} tools={false} end={false} /> },
  { id: "authority", name: "Authority", did: "Taha posted what we found.", show: <LinkedInPost /> },
  { id: "ai", name: "AI visibility", did: "The full study went on our site, where the assistants can read it.", show: <ArticlePage url="bleedai.com/blog/ai-search-citation-study-2026" title="Who Does AI Name? We Asked ChatGPT and Three Others Which Agency to Hire, 400 Times" lead="20 questions a small company asks before it hires outside help, put to ChatGPT, Claude, Perplexity and Google." figure={<img src="/images/blog/ai-search-citation-study-2026.png" alt="ChatGPT found Reddit 710 times. It never linked to it." loading="lazy" />} body={<></>} /> },
  { id: "inbound", name: "Inbound", did: "One free page per industry, for buyers to look things up.", show: <div className="waysD-page k-win"><p className="waysD-url"><Icon n="lock" s={14} />bleedai.com/who-ai-names/managed-it-providers</p><div><NamesChart rows={IT} of={48} title="Who ChatGPT, Claude, Perplexity and Google name for managed IT" sub="48 answers: 4 questions, asked on 20 and 22 December 2026." source="Counts how often a name comes up, not a ranking of quality. None of them paid us." /></div></div> },
];
export default function WaysOne() {
  const [top, setTop] = useState<WayId>("ai");
  return (
    <Scene className="waysD" label="What we do" at={0.2}>
      <div className="k-in">
        <div className="waysD-head"><h2 className="k-h2">We asked one question. <span className="k-soft">We used the answer four ways.</span></h2><p className="k-p">&ldquo;Which companies does AI name?&rdquo; Four agencies would have asked it four times, or not at all. One team asks once.</p></div>
        <div className="waysD-names" role="group" aria-label="Bring one to the front">{ITEMS.map((x) => <button key={x.id} type="button" aria-pressed={top === x.id} onClick={() => setTop(x.id)} onPointerEnter={(e) => { if (e.pointerType === "mouse") setTop(x.id); }}><b>{x.name}</b><span>{x.did}</span></button>)}</div>
        <div className="waysD-table">
          <i className="k-red k-slide" style={css({ "--from": "-120px" })} aria-hidden="true" />
          {ITEMS.map((x, i) => <div key={x.id} className={`waysD-item is-${x.id} ${top === x.id ? "is-top" : ""}`} onClick={() => setTop(x.id)}><p className="waysD-label"><b>{x.name}</b>{x.did}</p><div className="k-lay" style={css({ "--i": 1 + i })}>{x.show}</div></div>)}
        </div>
      </div>
    </Scene>
  );
}
