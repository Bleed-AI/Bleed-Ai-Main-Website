"use client";
import { useState, type ReactNode } from "react";
import { ArticlePage, EmailThread, LinkedInPost, NamesChart } from "../exhibits";
import Icon from "../exhibits/Icon";
import { css, Scene } from "../kit/kit";
import type { WayId } from "./ways";
import "./D.css";

/** ONE QUESTION, FOUR WAYS. All four windows are real and ours, and all come from one question: which companies does AI name?
 *  email: the text we sent GITEX exhibitors in December 2026, names and question blacked out, as in our post of 25 Dec (content/posts/2026-12-26-forty-held-emails).
 *  post: Taha, 24 Dec 2026. article: bleedai.com/blog/ai-search-citation-study-2026, live since 23 Nov 2026, 400 answers. page: bleedai.com/who-ai-names/managed-it-providers, live, 48 answers (content/boards). */
const Bar = ({ w }: { w: number }) => <span className="waysD-bar" style={{ width: w }}><span>name removed</span></span>;
const MAIL = [{ from: "Taha Anwar", to: "an exhibitor", photo: "/images/taha-headshot.jpg", when: "December 2026", body: [
  <>Hey <Bar w={64} />,</>, <>Hope GITEX went well for <Bar w={110} />. Before most of the people you met reply, they&apos;ll ask ChatGPT something like: <Bar w={220} /></>,
  <>I asked it. It didn&apos;t name a single vendor, just types of tools, so nobody owns that answer yet.</>, <>I put the full answer and how <Bar w={110} /> could be the name it gives on one page. Can I send it over?</>, "Best,", "Taha"] }];
const IT: [string, number][] = [["Dataprise", 28], ["Ntiva", 28], ["Thrive", 25], ["Corsica", 19], ["Magna5", 14], ["Electric", 13]];
const ITEMS: { id: WayId; name: string; did: string; show: ReactNode }[] = [
  { id: "outbound", name: "Outbound", did: "We told companies what ChatGPT said about them.", show: <EmailThread subject="after gitex" messages={MAIL} example={false} tools={false} end={false} /> },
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
