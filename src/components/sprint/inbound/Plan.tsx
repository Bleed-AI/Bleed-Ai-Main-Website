"use client";

// One picture and one price. Tear off a month: the blocks turn into the next goal, the price does not move.
// Contents: sprint-2027-01/PRICING-MODEL.md, ready plan "Turn visitors into leads", Launch (five blocks). Posts and articles are in every plan and cost no block.

import { useEffect, useState } from "react";
import { Section, SectionHead, TextLink } from "@/components/paper";
import { PLAN_FROM, PRICING_LINK, TERMS_LINE } from "@/lib/offer";
import { calm, useSeen } from "./ui";
import { Written } from "./Pen";

const P = `$${PLAN_FROM.toLocaleString("en-US")}`;
type Block = [name: string, note: string, tone: "once" | "next" | "on"];
const MONTHS: { you: string; blocks: [Block, Block, Block] }[] = [
  { you: "The first posts and the first article go live too. Those are in every plan.", blocks: [["Landing page", "Live this month", "once"], ["Calculator, quiz or guide", "Ready for you to test", "once"], ["LinkedIn invitations, and posts that give away a guide", "Up to 600 and up to 2 a month", "on"]] },
  { you: "The calculator goes live. The finished work turns into this.", blocks: [["A marketplace or directory page, rewritten", "The page is done, so its share moves here", "next"], ["Outreach emails", "Up to 10,000 a month", "next"], ["LinkedIn invitations, and posts that give away a guide", "Up to 600 and up to 2 a month", "on"]] },
  { you: "First articles start to show in Google for narrow questions. That\u2019s our judgement, not a promise.", blocks: [["4 animated films", "Or another page rewritten. You pick, any month", "next"], ["Outreach emails", "They carry on", "next"], ["LinkedIn invitations, and posts that give away a guide", "Up to 600 and up to 2 a month", "on"]] },
];

export default function Plan() {
  const { ref, seen } = useSeen<HTMLDivElement>(0.6);
  const [m, setM] = useState(0);
  const [off, setOff] = useState<number | null>(null); // the page just torn off
  const [mine, setMine] = useState(false);
  const go = (k: number) => { if (k === m) return; setOff(k > m ? m : null); setM(k); };
  useEffect(() => {
    if (!seen || mine || m > 1 || calm()) return;
    const t = setTimeout(() => go(m + 1), m ? 3600 : 2600);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen, mine, m]);
  const pick = (k: number) => { setMine(true); go(k); };
  const M = MONTHS[m];
  return (
    <Section id="plan">
      <SectionHead title="Built once. Then the work moves on, and the price stays." />
      <div ref={ref} className="ib-plan">
        <div className="ib-cal">
          <button type="button" className="ib-cal-b" onClick={() => pick((m + 1) % 3)} aria-label={`Month ${m + 1}. Show the next one`} data-press="the months">
            <span className="ib-leaf"><small>Month</small>{" "}{m + 1}</span>
            {off !== null && <span key={`${off}-${m}`} className="ib-leaf is-off" aria-hidden="true"><small>Month</small>{off + 1}</span>}
          </button>
          <div className="ib-cal-n" role="group" aria-label="Choose a month">{MONTHS.map((_, k) => <button key={k} type="button" aria-pressed={k === m} onClick={() => pick(k)} data-press="the months">{k + 1}</button>)}</div>
        </div>
        <div className="ib-stack" aria-live="polite">
          {M.blocks.map(([t, s, tone], i) => <div key={`${i}${t}`} className={`ib-block s${i} is-${tone}`}><b>{t}</b><span>{s}</span>{tone === "once" && <i className="ib-stamp">Built once</i>}</div>)}
          <p className="ib-stack-n">{M.you}</p>
        </div>
        <div className="ib-tag">
          <i aria-hidden="true" />
          <span className="ib-tag-s">{m > 0 && <Written key={m} text="Still" />}</span>
          <b>{P}</b>
          <span>a month</span>
        </div>
      </div>
      <p className="ib-every">Every plan also has unlimited posts, up to 5 a week, unlimited articles, a new one every week, a strategy call, a check of who AI names in your market, and every outside tool paid by us. Sending domains are the one extra, about $13 each, once, and they stay yours. {TERMS_LINE} <TextLink href={PRICING_LINK.href}>{PRICING_LINK.label}</TextLink></p>
    </Section>
  );
}
