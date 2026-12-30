"use client";
import { useState, type ReactNode } from "react";
import board from "@/content/boards/managed-it-providers.json";
import { ARTICLE, BOARD, BUYERS, EMAILS, POST, TOOL } from "@/components/free-build/examples.data";
import type { BuildId } from "@/lib/free-build";
import "./samples.css";

/* The five free builds as live pages, sharp at any size. The words and numbers are the ones on the real pieces:
   buyers = the made-up example of /free-build/, tool = our own calculator and its sums, article and post = published,
   AI = the count behind /who-ai-names/managed-it-providers/. */
/* eslint-disable @next/next/no-img-element */

export function Bar({ children }: { children: ReactNode }) {
  return <div className="smp-bar"><i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" /><span>{children}</span></div>;
}

export function Buyers({ rows = 7, mail = true }: { rows?: number; mail?: boolean }) {
  return (
    <div className="smp smp-buy">
      <Bar>25 buyers, and why now</Bar>
      <ol>{BUYERS.slice(0, rows).map(([co, why, who], i) => { const [name, ...rest] = co.split(","); return (
        <li key={co}><em>{i + 1}</em><span><b>{name}</b><small>{rest.join(",").trim()}</small></span><span className="smp-why">{why}</span><small className="smp-who">{who}</small></li>); })}
      </ol>
      {mail && <div className="smp-mail"><p><b>{EMAILS[0].subject}</b><small>Email to buyer 1</small></p>{EMAILS[0].body.split("\n\n").map((p) => <p key={p}>{p}</p>)}</div>}
    </div>
  );
}

const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
/** Works: the same sums as /free-tools/cold-email-roi-calculator/, a quarter of the interested book, half a percent are interested. */
export function Tool() {
  const [people, setPeople] = useState(3000), [deal, setDeal] = useState(5000), [win, setWin] = useState(25);
  const yes = people * 0.005, calls = yes * 0.25, won = calls * (win / 100), year = won * deal * 12;
  const f = (label: string, v: number, show: string, min: number, max: number, step: number, set: (n: number) => void) => (
    <label><span>{label}<b>{show}</b></span><input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(+e.target.value)} style={{ "--f": `${((v - min) / (max - min)) * 100}%` } as React.CSSProperties} /></label>
  );
  return (
    <div className="smp smp-tool">
      <Bar>{TOOL.bar}</Bar>
      <div className="smp-tool-top"><p>New revenue in a year</p><b>{usd(year)}</b>
        <ol><li><b>{people.toLocaleString("en-US")}</b>people a month</li><li><b>{Math.round(yes)}</b>interested</li><li><b>{Math.round(calls)}</b>meetings</li><li><b>{won.toFixed(1)}</b>new customers</li></ol></div>
      <div className="smp-tool-in">
        {f("People you write to a month", people, people.toLocaleString("en-US"), 750, 12500, 250, setPeople)}
        {f("What a customer is worth", deal, usd(deal), 1000, 25000, 500, setDeal)}
        {f("Meetings you win", win, `${win}%`, 5, 45, 1, setWin)}
      </div>
    </div>
  );
}

export function Article({ bar = true }: { bar?: boolean }) {
  return (
    <div className="smp smp-art">
      {bar && <Bar>{ARTICLE.bar}</Bar>}
      <div className="smp-art-in">
        <small>December 23, 2026 &nbsp; Taha Anwar</small>
        <p className="smp-art-h">Does ChatGPT Read Your Website? Check the Firewall Too</p>
        <p className="smp-art-s">Your site can welcome AI crawlers in one file and turn them away at the door. We tried 364 ordinary B2B companies, and 24 turned away a crawler their own file allows.</p>
        <img src="/images/blog/does-chatgpt-read-your-website.png" alt="The article's picture: a row of doors, one of them locked. About 1 in 13 B2B sites turned away an AI search crawler when we knocked." width={1600} height={900} />
        <p>ChatGPT can use your pages in its search only if your site lets it in twice: once in a small file called robots.txt, and once at your firewall. Most people only check the file.</p>
      </div>
    </div>
  );
}

const NAMED: [string, number][] = [["WebPT", 32], ["Prompt Health", 30], ["Jane", 28], ["Physitrack", 17], ["Raintree", 14], ["TheraOffice", 14]];
export function Post() {
  return (
    <div className="smp smp-post">
      <div className="smp-post-h"><img src="/images/taha-headshot.jpg" alt="" width={52} height={52} /><span><b>Taha Anwar</b><small>Founder, BleedAI</small></span><img className="smp-in" src="/images/brand/linkedin.png" alt="LinkedIn" width={24} height={24} /></div>
      {POST.lines.map((l) => <p key={l}>{l}</p>)}
      <div className="smp-chart" role="img" aria-label="Which physical therapy software four AI assistants name in 32 answers. WebPT 32, Prompt Health 30, Jane 28, Physitrack 17, Raintree 14, TheraOffice 14.">
        <p>Software for physical therapy clinics: who AI assistants name</p><small>Out of 32 answers, 17 and 20 December 2026</small>
        <ul>{NAMED.map(([n, v]) => <li key={n}><span>{n}</span><i><u style={{ width: `${(v / 32) * 100}%` }} /></i><b>{v}</b></li>)}</ul>
      </div>
    </div>
  );
}

export function Ai() {
  return (
    <div className="smp smp-ai">
      <Bar>Who AI names for managed IT</Bar>
      <p className="smp-ask">{BOARD.ask}</p>
      <div className="smp-ai-in">
        <p>We asked ChatGPT, Claude, Perplexity and Google AI, <b>{board.answers} answers</b> in all. <b>{board.namesTotal} companies</b> came up. These five came up most.</p>
        <ol>{board.providers.slice(0, 5).map((p, i) => <li key={p.name}><span>{p.name}</span><i><u className={i < 2 ? "is-top" : ""} style={{ width: `${(p.total / board.answers) * 100}%` }} /></i><b>{p.total}</b></li>)}</ol>
        <a className="smp-next" href={BOARD.article.href}><img src={BOARD.article.img} alt="" width={1600} height={900} /><span><small>Plus an article for your biggest gap. One of ours:</small><b>{BOARD.article.title}</b></span></a>
      </div>
    </div>
  );
}

export type Pick = { id: Exclude<BuildId, "any">; build: string; name: string; line: string; real: string; href?: string; open?: string; View: () => ReactNode };
export const PICKS: Pick[] = [
  { id: "article", build: "article", name: "An article", line: "One question your buyers keep asking, answered with real numbers.", real: "Real. Ours, on this site.", href: ARTICLE.href, open: "Read it", View: Article },
  { id: "outbound", build: "outbound", name: "25 buyers", line: "By name, why each one now, and three emails to send them.", real: "Example, for a made-up seller of shift planning software.", View: Buyers },
  { id: "linkedin", build: "linkedin", name: "A LinkedIn post", line: "Written and designed, ready to publish.", real: "Real. Taha's post of 23 December 2026.", href: POST.href, open: "See it on LinkedIn", View: Post },
  { id: "inbound", build: "calculator", name: "A page or a tool", line: "That collects leads for you. This one works, move it.", real: "Real. Our calculator, a short version.", href: TOOL.href, open: "Open the full one", View: Tool },
  { id: "ai", build: "ai", name: "Who AI names", line: "When your buyers ask, plus an article for the biggest gap.", real: "Real. Counted by us, 20 and 22 December 2026.", href: BOARD.href, open: "Open the count", View: Ai },
];
