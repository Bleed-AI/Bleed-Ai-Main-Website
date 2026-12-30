"use client";

import { useState, type RefObject } from "react";
import Ic from "./icons";
import Roll from "./Roll";
import { AREAS, KINDS, encode, domainsOf, money, nameOf, onceOf, points, tierOf, total, type Plan } from "./math";

/** The plan: one total, one red button, then what arrives. Like a receipt, it only grows downwards, so the button never moves. */
export default function PlanCard({ box, plan, site, call, goal, who, onBook, onMore }: { box: RefObject<HTMLDivElement | null>; plan: Plan; site: string; call: boolean; goal: string; who: string; onBook: () => void; onMore: () => void }) {
  const [copied, setCopied] = useState("");
  const sum = total(plan), tier = tierOf(plan), once = onceOf(plan), empty = points(plan) === 0;
  const on = AREAS.filter((a) => plan[a.id]).map((a) => ({ id: a.id, level: a.levels[plan[a.id]] })), monthly = on.filter((x) => !x.level.once), built = on.filter((x) => x.level.once);
  const kind = KINDS.find((k) => k.id === who) ?? KINDS[0], words = new URLSearchParams({ goal, plan: encode(plan), ...(kind !== KINDS[0] ? { who: kind.id } : {}) }).toString();
  const copy = async () => {
    const u = new URL(location.href), keep = ["company", "for"].map((k) => [k, u.searchParams.get(k)] as const).filter(([, v]) => v);
    u.search = words; for (const [k, v] of keep) u.searchParams.set(k, v!);
    try { await navigator.clipboard.writeText(u.href); setCopied("Link copied"); } catch { setCopied("Copy it from the address bar"); }
    setTimeout(() => setCopied(""), 2500);
  };
  const tools = once > 0 ? <>All tools included. Plus {money(once)} once for {domainsOf(plan)} extra domains we send from, so your own stays safe. You keep them.</> : plan.email ? <>All tools included, your sending domains too.</> : <>All tools included. Nothing on top.</>;
  return (
    <aside className="pc-w" aria-label="Your plan">
      <div ref={box} className="pc" tabIndex={-1} id="your-plan">
        <p className="pc-t">Your plan: <b>{nameOf(plan)}</b><button type="button" className="tx pc-more" onClick={onMore}>{points(plan) > 5 ? "Go bigger or smaller" : "Make it bigger"}</button></p>
        <p className="pc-sum"><strong className={sum % 600 === 100 ? "is-a" : "is-b"}><Roll value={sum} prefix="$" /></strong><span className="pb-sr">{money(sum)}</span> <span>a month</span></p>
        <p className="pc-top">{empty ? "Add something first. Every plan starts here." : tools}</p>
        <button type="button" className="pp-btn pc-go" aria-disabled={empty} onClick={() => { if (!empty) onBook(); }}>{call ? "Save this plan" : "Book a call with this plan"}</button>
        {!call && <p className="pc-who">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/home/taha-face.webp" alt="" width={34} height={34} />15 minutes with Taha, our founder. Nothing is charged.</p>}
        <h3>Every month</h3>
        <ul>
          {monthly.map(({ id, level }) => <li key={level.row}><Ic id={id} />{level.row}</li>)}
          {!!plan.email && <li key="replies"><Ic id="replies" />Every email reply answered</li>}
          <li key={`c${tier.calls}`}><Ic id="call" />{tier.calls} {tier.calls === 1 ? "call" : "calls"} and an AI visibility report</li>
        </ul>
        {!empty && <p className="pc-n">You approve the wording before anything goes out.</p>}
        {built.length > 0 && <><h3>Built once</h3><ul>{built.map(({ id, level }) => <li key={level.row}><Ic id={id} />{level.row}</li>)}</ul><p className="pc-n">{tier.id === "full" ? "Once it is live we start the next one: another page, tool or automation. Same price." : "Once it is live we start the next thing you pick. Same price."}</p></>}
        {!empty && <p className="pc-l"><button type="button" className="tx" onClick={copy}>{copied || "Copy a link to this plan"}</button>{call && <a className="tx" href={`${site}/pricing/?${words}`} target="_blank" rel="noopener">Open it on the site</a>}</p>}
      </div>
    </aside>
  );
}
