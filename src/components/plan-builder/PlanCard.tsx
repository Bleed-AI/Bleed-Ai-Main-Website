"use client";

import { useState, type RefObject } from "react";
import Ic from "./icons";
import Roll from "./Roll";
import { AREAS, KINDS, encode, domainsOf, money, onceOf, points, tierOf, total, type Plan } from "./math";

/** The plan: one total, what arrives, one red button. Everything on it follows the blocks. */
export default function PlanCard({ box, plan, site, call, goal, who, onBook }: { box: RefObject<HTMLDivElement | null>; plan: Plan; site: string; call: boolean; goal: string; who: string; onBook: () => void }) {
  const [copied, setCopied] = useState("");
  const sum = total(plan), tier = tierOf(plan), once = onceOf(plan), empty = points(plan) === 0;
  const on = AREAS.filter((a) => plan[a.id]).map((a) => ({ id: a.id, level: a.levels[plan[a.id]] })), monthly = on.filter((x) => !x.level.once), built = on.filter((x) => x.level.once);
  const kind = KINDS.find((k) => k.id === who) ?? KINDS[0];
  const copy = async () => {
    const u = new URL(location.href); u.searchParams.delete("call"); u.searchParams.delete("test"); u.searchParams.set("goal", goal); u.searchParams.set("plan", encode(plan)); u.searchParams.delete("do"); u.searchParams.delete("email");
    if (kind !== KINDS[0]) u.searchParams.set("who", kind.id);
    try { await navigator.clipboard.writeText(u.href); setCopied("Link copied"); } catch { setCopied("Copy it from the address bar"); }
    setTimeout(() => setCopied(""), 2500);
  };
  return (
    <aside className="pc-w" aria-label="Your plan">
      <div ref={box} className="pc">
        <p className="pc-t">Your plan: <b>{tier.name}</b></p>
        <p className="pc-sum"><strong className={sum % 600 === 100 ? "is-a" : "is-b"}><Roll value={sum} prefix="$" /></strong><span className="pb-sr">{money(sum)}</span> <span>a month</span></p>
        <p className="pc-top">{once > 0 ? <>All tools included. One time: {money(once)} for {domainsOf(plan)} sending domains, yours to keep.</> : <>All tools included. Nothing on top.</>}</p>
        <h3>Every month</h3>
        <ul>
          {monthly.map(({ id, level }) => <li key={id}><Ic id={id} />{level.row}</li>)}
          <li><Ic id="call" />{tier.calls} {tier.calls === 1 ? "call" : "calls"} with us, and a report</li>
        </ul>
        {built.length > 0 && <><h3>Built once</h3><ul>{built.map(({ id, level }) => <li key={id}><Ic id={id} />{level.row}</li>)}</ul><p className="pc-n">{tier.id === "full" ? "Then we start the next one: another page, tool or workflow." : "Then that work moves to your next goal, at the same price."}</p></>}
        <button type="button" className="pp-btn pc-go" aria-disabled={empty} onClick={() => { if (!empty) onBook(); }}>{call ? "Save this plan" : "Book a call with this plan"}</button>
        {!call && <p className="pc-who">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/home/taha-face.webp" alt="" width={34} height={34} />15 minutes with Taha, our founder. Nothing is charged.</p>}
        <p className="pc-l"><button type="button" className="tx" onClick={copy}>{copied || "Copy a link to this plan"}</button>{call && <a className="tx" href={`${site}/pricing/`} target="_blank" rel="noopener">Open it on the site</a>}</p>
      </div>
    </aside>
  );
}
