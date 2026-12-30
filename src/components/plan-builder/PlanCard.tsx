"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import Ic from "./icons";
import Roll from "./Roll";
import { ALWAYS, AREAS, KINDS, encode, money, nameOf, onceOf, points, tierOf, total, type Plan } from "./math";

/** What a free build is asked for, from the thing they want most. The free build page reads it as ?build= */
const FREE: Record<string, string> = { meetings: "outbound", inbound: "inbound", known: "linkedin", found: "ai" };
type Row = { id: string; text: string; once?: boolean };
/** Work that arrives, as against how we work together. */
const made = (r: Row) => ["posts", "articles", "replies", "check", "call"].includes(r.id);

/** The plan: one total with the one extra beside it, one red button, the free way in, then EVERYTHING that arrives, what every plan
 *  holds included. On a low screen the list scrolls inside the card, so the price and the button never leave. */
export default function PlanCard({ box, price, plan, site, call, goal, who, onBook }: { box: RefObject<HTMLDivElement | null>; price: RefObject<HTMLParagraphElement | null>; plan: Plan; site: string; call: boolean; goal: string; who: string; onBook: () => void }) {
  const [copied, setCopied] = useState(""), [scrolls, setScrolls] = useState(false), [end, setEnd] = useState(false), list = useRef<HTMLDivElement>(null);
  const sum = total(plan), tier = tierOf(plan), once = onceOf(plan), empty = points(plan) === 0;
  const kind = KINDS.find((k) => k.id === who) ?? KINDS[0], words = new URLSearchParams({ goal, plan: encode(plan), ...(kind !== KINDS[0] ? { who: kind.id } : {}) }).toString();
  const copy = async () => {
    const u = new URL(location.href), keep = ["company", "for"].map((k) => [k, u.searchParams.get(k)] as const).filter(([, v]) => v);
    u.search = words; for (const [k, v] of keep) u.searchParams.set(k, v!);
    try { await navigator.clipboard.writeText(u.href); setCopied("Link copied"); } catch { setCopied("Copy it from the address bar"); }
    setTimeout(() => setCopied(""), 2500);
  };
  useEffect(() => {
    const l = list.current; if (!l || typeof ResizeObserver === "undefined") return;
    const look = () => { setScrolls(l.scrollHeight > l.clientHeight + 2); setEnd(l.scrollTop + l.clientHeight > l.scrollHeight - 12); };
    const o = new ResizeObserver(look); o.observe(l); for (const x of l.children) o.observe(x); l.addEventListener("scroll", look, { passive: true });
    return () => { o.disconnect(); l.removeEventListener("scroll", look); };
  }, []);
  const picked: Row[] = AREAS.filter((a) => plan[a.id]).map((a) => { const l = a.levels[plan[a.id]]; return { id: a.id, text: l.row, once: l.once }; });
  const inc = ALWAYS.filter((x) => x.id !== "replies" || plan.email).map((x): Row => ({ id: x.id, text: x.id === "call" ? `${tier.calls} strategy call${tier.calls > 1 ? "s" : ""}` : x.id === "paid" && once ? "All other tools, paid by us" : x.row }));
  const li = (r: Row) => <li key={r.id + r.text}><Ic id={r.id} /><span>{r.text}</span></li>, built = picked.filter((r) => r.once);
  return (
    <aside className="pc-w" aria-label="Your plan">
      <div ref={box} className="pc" tabIndex={-1} id="your-plan">
        <div className="pc-head">
          <p className="pc-t">{nameOf(plan)}</p>
          <p ref={price} className="pc-sum"><strong><Roll value={sum} prefix="$" /></strong><span className="pb-sr">{money(sum)}</span> <span>a month</span></p>
          <p className="pc-once" id="pc-once">{empty ? "Add anything to start." : once > 0 ? <>Plus <b>{money(once)}</b> once for email domains we send from</> : plan.email ? "Email domains included" : "Nothing on top"}</p>
          <button type="button" className="pp-btn pc-go" aria-disabled={empty} aria-describedby={empty ? "pc-once" : undefined} onClick={() => { if (!empty) onBook(); }}>{call ? "Save this plan" : "Book a strategy call"}</button>
          {!call && <>
            <p className="pc-who">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/home/taha-face.webp" alt="" width={34} height={34} />15 minutes with Taha, no charge</p>
            <a className="pp-btn is-ink pc-free" href={`${site}/free-build/${FREE[goal] ? `?build=${FREE[goal]}` : ""}`}>Or start free</a>
          </>}
        </div>
        <div ref={list} className={`pc-list${scrolls ? " is-long" : ""}`} {...(scrolls ? { tabIndex: 0, role: "group", "aria-label": "Everything in your plan" } : {})}>
          <h3>Every month</h3>
          <ul>{[...inc.filter(made).slice(0, 2), ...picked.filter((r) => !r.once), ...inc.filter(made).slice(2)].map(li)}</ul>
          {built.length > 0 && <><h3>Built once</h3><ul>{built.map(li)}</ul></>}
          <ul className="is-rest">{inc.filter((r) => !made(r)).map(li)}</ul>
        </div>
        {scrolls && !end && <button type="button" className="pc-down" tabIndex={-1} aria-hidden="true" onClick={() => list.current?.scrollTo({ top: 9999, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}>More below</button>}
        <div className="pc-foot">
          <p><Ic id="yes" />You approve the wording before anything goes out</p>
          <p>Month to month</p>
          {!empty && <p className="pc-l"><button type="button" className="tx" onClick={copy}>{copied || "Copy a link"}</button>{call && <a className="tx" href={`${site}/pricing/?${words}`} target="_blank" rel="noopener">Open it on the site</a>}</p>}
        </div>
      </div>
    </aside>
  );
}
