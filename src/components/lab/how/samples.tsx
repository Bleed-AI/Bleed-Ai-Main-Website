"use client";
import { useState, type ComponentType, type ReactNode } from "react";
import { BOARD, BUYERS, EMAILS, POST, TOOL } from "@/components/free-build/examples.data";
import type { BuildId } from "@/lib/free-build";
import { AiAnswer, ArticlePage, LinkedInPost } from "../exhibits";
import { useCompany } from "../kit/company";
import { AVERAGE } from "./plans";
import "./samples.css";

/* The five free builds as live pages, sharp at any size. The words and numbers are the ones on the real pieces:
   buyers = the made-up example of /free-build/, tool = a small one made for this page, article, post and AI answer = the shared exhibits. */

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
/** A small tool that works. Starts on the 7,500 people a month of Launch, so its 22 to 37 is the one in the price line below it.
 *  Interested = our own average as the range it is, 0.3% to 0.5% (model.average.interested); the lower end is the large number. Of those, 2.5% buy: fewer than 1 in 10 of our own yeses booked a call
 *  (PROOF-COMMENT-FACTS yes-is-cheap), and 1 in 4 calls won is the default of /free-tools/cold-email-roi-calculator/. Whole customers only. */
export function Tool() {
  const name = useCompany(), [people, setPeople] = useState(AVERAGE.people), [deal, setDeal] = useState(10000), [win, setWin] = useState(2.5);
  const yes = (rate: number) => Math.floor(people * rate), won = (rate: number) => Math.floor(people * rate * (win / 100) * 12);
  const range = (a: number, b: number) => (a === b ? `${a}` : `${a} to ${b}`), low = won(AVERAGE.low), high = won(AVERAGE.high);
  const f = (label: string, v: number, show: string, min: number, max: number, step: number, set: (n: number) => void) => (
    <label><span>{label}<b>{show}</b></span><input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(+e.target.value)} style={{ "--f": `${((v - min) / (max - min)) * 100}%` } as React.CSSProperties} /></label>
  );
  return (
    <div className="smp smp-tool">
      <Bar>What could email bring in?</Bar>
      <div className="smp-tool-top"><p>New sales in a year{name && <> for {name}</>}</p><b>{usd(low * deal)}</b>{high > low && <p className="smp-up">up to {usd(high * deal)}</p>}
        <ol><li><b>{people.toLocaleString("en-US")}</b>people a month</li><li><b>{range(yes(AVERAGE.low), yes(AVERAGE.high))}</b>interested, at our average</li><li><b>{range(low, high)}</b>{high === 1 ? "customer" : "customers"} in a year</li></ol></div>
      <div className="smp-tool-in">
        {f("People you write to in a month", people, people.toLocaleString("en-US"), 1000, 30000, 500, setPeople)}
        {f("What one customer is worth", deal, usd(deal), 1000, 50000, 1000, setDeal)}
        {f("Interested people who end up buying", win, `${win}%`, 0.5, 10, 0.5, setWin)}
        <p>An estimate, not a promise.</p>
      </div>
    </div>
  );
}

export type Pick = { id: Exclude<BuildId, "any">; build: string; name: string; line: string; real: string; href?: string; open?: string; View: ComponentType };
export const PICKS: Pick[] = [
  { id: "article", build: "article", name: "An article", line: "One question your buyers keep asking, answered with real numbers.", real: "Real. Ours, live on this site.", href: "/blog/cold-email-length-microsoft-spam/", open: "Read it", View: () => <ArticlePage body={<></>} /> },
  { id: "outbound", build: "outbound", name: "25 buyers", line: "By name, why each one now, and three emails to send them.", real: "Example, for a made-up seller of shift planning software.", View: () => <Buyers /> },
  { id: "linkedin", build: "linkedin", name: "A LinkedIn post", line: "Written and designed, ready to publish.", real: "Real. Taha's post of 23 December 2026.", href: POST.href, open: "See it on LinkedIn", View: () => <LinkedInPost /> },
  { id: "inbound", build: "calculator", name: "A page or a tool", line: "That collects leads for you. This one works, move it.", real: "A small tool, made for this page.", href: TOOL.href, open: "See a bigger one of ours", View: Tool },
  { id: "ai", build: "ai", name: "Who ChatGPT recommends in your market", line: "And an article for the biggest gap.", real: "A real answer from ChatGPT, 20 December 2026. We ask four assistants and count.", href: BOARD.href, open: "See a whole count", View: () => <AiAnswer /> },
];
