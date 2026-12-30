"use client";
import { useState, type ComponentType, type ReactNode } from "react";
import { BOARD, BUYERS, EMAILS, POST, TOOL } from "@/components/free-build/examples.data";
import type { BuildId } from "@/lib/free-build";
import { AiAnswer, ArticlePage, LinkedInPost } from "../exhibits";
import "./samples.css";

/* The five free builds as live pages, sharp at any size. The words and numbers are the ones on the real pieces:
   buyers = the made-up example of /free-build/, tool = our own calculator and its sums, article, post and AI answer = the shared exhibits. */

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

export type Pick = { id: Exclude<BuildId, "any">; build: string; name: string; line: string; real: string; href?: string; open?: string; View: ComponentType };
export const PICKS: Pick[] = [
  { id: "article", build: "article", name: "An article", line: "One question your buyers keep asking, answered with real numbers.", real: "Real. Ours, live on this site.", href: "/blog/cold-email-length-microsoft-spam/", open: "Read it", View: () => <ArticlePage body={<></>} /> },
  { id: "outbound", build: "outbound", name: "25 buyers", line: "By name, why each one now, and three emails to send them.", real: "Example, for a made-up seller of shift planning software.", View: () => <Buyers /> },
  { id: "linkedin", build: "linkedin", name: "A LinkedIn post", line: "Written and designed, ready to publish.", real: "Real. Taha's post of 24 December 2026.", href: POST.href, open: "See it on LinkedIn", View: () => <LinkedInPost /> },
  { id: "inbound", build: "calculator", name: "A page or a tool", line: "That collects leads for you. This one works, move it.", real: "Real. Our calculator, a short version.", href: TOOL.href, open: "Open the full one", View: Tool },
  { id: "ai", build: "ai", name: "Who ChatGPT recommends in your market", line: "And an article for the biggest gap.", real: "A real answer from ChatGPT, 20 December 2026. We ask four assistants and count.", href: BOARD.href, open: "See a whole count", View: () => <AiAnswer /> },
];
