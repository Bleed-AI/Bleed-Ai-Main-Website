"use client";

import { useState, type RefObject } from "react";
import Ic from "./icons";
import Roll from "./Roll";
import { ALWAYS, AREAS, KINDS, encode, domainsOf, money, nameOf, onceOf, points, tierOf, total, type Plan } from "./math";

/** What a free build is asked for, from the thing they want most. The free build page reads it as ?build= */
const FREE: Record<string, string> = { meetings: "outbound", inbound: "inbound", known: "linkedin", found: "ai" };
/** Work that arrives, as against how we work together. */
const made = (r: Row) => ["posts", "articles", "replies", "check"].includes(r.id);
type Row = { id: string; text: string; once?: boolean };

/** The plan: one total, one red button, the free way in, then EVERYTHING that arrives, what every plan holds included. */
export default function PlanCard({ box, plan, site, call, goal, who, onBook }: { box: RefObject<HTMLDivElement | null>; plan: Plan; site: string; call: boolean; goal: string; who: string; onBook: () => void }) {
  const [copied, setCopied] = useState("");
  const sum = total(plan), tier = tierOf(plan), once = onceOf(plan), empty = points(plan) === 0;
  const kind = KINDS.find((k) => k.id === who) ?? KINDS[0], words = new URLSearchParams({ goal, plan: encode(plan), ...(kind !== KINDS[0] ? { who: kind.id } : {}) }).toString();
  const copy = async () => {
    const u = new URL(location.href), keep = ["company", "for"].map((k) => [k, u.searchParams.get(k)] as const).filter(([, v]) => v);
    u.search = words; for (const [k, v] of keep) u.searchParams.set(k, v!);
    try { await navigator.clipboard.writeText(u.href); setCopied("Link copied"); } catch { setCopied("Copy it from the address bar"); }
    setTimeout(() => setCopied(""), 2500);
  };
  const picked: Row[] = AREAS.filter((a) => plan[a.id]).map((a) => { const l = a.levels[plan[a.id]]; return { id: a.id, text: l.row, once: l.once }; });
  const inc = ALWAYS.filter((x) => x.id !== "replies" || plan.email).map((x): Row => ({ id: x.id, text: x.id === "call" ? (tier.calls > 1 ? `${tier.calls} strategy calls a month` : "Strategy call with us") : x.id === "paid" && once ? "All other tools, paid by us" : x.row }));
  const li = (r: Row) => <li key={r.id + r.text}><Ic id={r.id} /><span>{r.text}{r.once && <small>built once</small>}</span></li>;
  return (
    <aside className="pc-w" aria-label="Your plan">
      <div ref={box} className={"pc"} tabIndex={-1} id="your-plan">
        <div className="pc-head">
          <p className="pc-t"><b>{nameOf(plan)}</b></p>
          <p className="pc-sum"><strong><Roll value={sum} prefix="$" /></strong><span className="pb-sr">{money(sum)}</span> <span>a month</span></p>
          <button type="button" className="pp-btn pc-go" aria-disabled={empty} onClick={() => { if (!empty) onBook(); }}>{call ? "Save this plan" : "Book a strategy call"}</button>
          {!call && <>
            <p className="pc-who">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/home/taha-face.webp" alt="" width={34} height={34} />15 minutes with Taha, our founder. Nothing is charged.</p>
            <a className="pp-btn is-plain pc-free" href={`${site}/free-build/${FREE[goal] ? `?build=${FREE[goal]}` : ""}`}>Or start with a free build</a>
          </>}
        </div>
        <div className="pc-list">
          <h3>Your month</h3>
          <ul>{[...inc.filter(made).slice(0, 2), ...picked, ...inc.filter(made).slice(2)].map(li)}</ul>
          <h3>Working with us</h3>
          <ul>{inc.filter((r) => !made(r)).map(li)}</ul>
        </div>
        <div className="pc-foot">
          <p>{once > 0 ? <>One extra: {money(once)} once for {domainsOf(plan)} sending domains. They stay yours.</> : plan.email ? <>Sending domains included. Nothing on top.</> : <>Nothing on top.</>} Month to month.</p>
          {!empty && <p className="pc-l"><button type="button" className="tx" onClick={copy}>{copied || "Copy a link to this plan"}</button>{call && <a className="tx" href={`${site}/pricing/?${words}`} target="_blank" rel="noopener">Open it on the site</a>}</p>}
        </div>
      </div>
    </aside>
  );
}
