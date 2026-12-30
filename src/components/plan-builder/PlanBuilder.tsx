"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ALWAYS, BARS, BASE, GOALS, KINDS, TIERS, adds, areaOf, clean, decode, encode, fillTo, goalOf, interested, money, nameOf, onceOf, orderOf, points, priceOf, put, readWho, readyFor, room, tierOf, total, type Goal, type Plan, type Spot, type Tier } from "./math";
import Always, { Included } from "./Always";
import { BottomSheet, Bubble, type Pointed } from "./Explain";
import HowEmail from "./HowEmail";
import Ic from "./icons";
import Kind from "./Kind";
import PlanCard from "./PlanCard";
import SendPlan, { type Form } from "./SendPlan";
import { full, monthly, noteOf, spotOf } from "./words";
import "./plan-builder.css";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const same = (a: Plan, b: Plan) => encode(a) === encode(b);

/** The plan builder. The website's /pricing/ and the call page (services.bleedai.com) both render this one component.
 *  Pick what you want most, get a full plan, then change it: one box for each kind of work, with a counter that says what the plan becomes first. */
export default function PlanBuilder({ site = "", call: callProp = false }: { site?: string; call?: boolean }) {
  const [goal, setGoal] = useState(GOALS[0].id);
  const [plan, setPlan] = useState<Plan>(clean(GOALS[0].plan));
  const [who, setWho] = useState(KINDS[0].id);
  const [undo, setUndo] = useState<{ goal: string; plan: Plan; by: "goal" | "level" } | null>(null);
  const [turn, setTurn] = useState("");                   // what a start or a level did to the one-time domains
  const [at, setAt] = useState<Pointed | null>(null);
  const [tapped, setTapped] = useState<Spot | null>(null);
  const [how, setHow] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState<Form>({ name: "", email: "", site: "", note: "", hp: "" });
  const [call, setCall] = useState(callProp);
  const [lead, setLead] = useState({ company: "", slug: "" });
  const [was, setWas] = useState(0);                       // what an older link used to cost
  const [old, setOld] = useState(false);
  const [said, setSaid] = useState("");
  const [docked, setDocked] = useState(false), [live, setLive] = useState(false);
  const ready = useRef(false), touched = useRef(false), wait = useRef<ReturnType<typeof setTimeout> | null>(null);
  const card = useRef<HTMLDivElement>(null), bars = useRef<HTMLDivElement>(null), levels = useRef<HTMLDivElement>(null), news = useRef("");
  const uid = useId();

  // open from a link: a shared plan, a start, or a call
  useEffect(() => {
    const q = new URLSearchParams(location.search), g = q.get("goal"), p = decode(q.get("plan"));
    if (g && GOALS.some((x) => x.id === g)) { setGoal(g); setPlan(clean(goalOf(g).plan)); }
    if (p) { if (Object.keys(p.plan).length) setPlan(p.plan); setOld(p.old); setWas(p.old ? p.was : 0); }   // an old link of only posts or articles: every plan has them now, so it opens on the goal's Launch plan
    setWho(readWho(q));
    if (q.get("call") === "1") setCall(true);
    setLead({ company: (q.get("company") || "").slice(0, 80), slug: (q.get("for") || "").slice(0, 80) });
    ready.current = true;
    document.documentElement.classList.remove("pb-wait");
  }, []);
  useEffect(() => {
    if (!ready.current || !touched.current) return;   // a first visit keeps its clean address
    const q = new URLSearchParams(location.search);
    q.set("goal", goal); q.set("plan", encode(plan)); q.delete("do"); q.delete("email");
    if (who !== KINDS[0].id) q.set("who", who); else q.delete("who");
    history.replaceState(null, "", `${location.pathname}?${q}${location.hash}`);
  }, [goal, plan, who]);

  const sum = total(plan), used = points(plan), tier = tierOf(plan), left = room(plan);
  const steps = TIERS.findIndex((t) => t.id === tier.id), nextTier: Tier | undefined = TIERS[steps + 1];
  const custom = !TIERS.some((t) => same(plan, clean(readyFor(goal, t.id))));

  // the bar at the bottom of a phone is there while you build and the plan itself is off the screen
  useEffect(() => {
    const a = card.current, b = bars.current, on = { plan: true, bars: false };
    if (!a || !b || typeof IntersectionObserver === "undefined") return;
    const o = new IntersectionObserver((all) => { for (const e of all) on[e.target === a ? "plan" : "bars"] = e.isIntersecting; setDocked(on.bars && !on.plan); }, { rootMargin: "-120px 0px -90px 0px" });
    o.observe(a); o.observe(b);
    return () => o.disconnect();
  }, []);
  // for a screen reader, once the hand is still: what changed, then the price
  useEffect(() => {
    if (!touched.current) return;
    const t = setTimeout(() => setSaid(`${news.current} ${nameOf(plan)}, ${money(sum)} a month.${left ? " There is room for more at this price." : ""}`.trim()), 500);
    return () => clearTimeout(t);
  }, [plan, sum, left]);
  useEffect(() => () => { if (wait.current) clearTimeout(wait.current); }, []);

  const move = (next: Plan, words?: string) => {
    const list = (a: Plan, b: Plan) => BARS.flatMap(orderOf).filter((s) => (b[s.area] || 0) === s.level && (a[s.area] || 0) < s.level).map(full);
    const put_ = list(plan, next), off = list(next, plan);
    news.current = words ?? [put_.length ? `Added: ${put_.join("; ")}.` : "", off.length ? `Taken off: ${off.join("; ")}.` : ""].filter(Boolean).join(" ");
    touched.current = true; setLive(true); setSent(false); setTurn("");   // from the first press on, numbers roll
    setPlan(clean(next));
  };
  const hand = (next: Plan) => { setUndo(null); move(next); };   // a goal pressed by hand starts from here: no way back that would throw it away
  /** A start or a level swaps many goals at once: keep the way back, and say it when the one-time cost changes. */
  const swap = (next: Plan, by: "goal" | "level", words?: string) => {
    const x = onceOf(plan), y = onceOf(next);
    setUndo((u) => (custom ? { goal, plan, by } : u && { ...u, by })); move(next, words);
    if (x !== y) setTurn(y ? `Sending domains are now ${money(y)}, once.` : next.email ? "Sending domains are now included." : "No sending domains to pay.");
  };
  const pickGoal = (g: Goal) => { if (g.id === goal) return; const next = clean(readyFor(g.id, tier.id)); setGoal(g.id); swap(next, "goal", `${g.name}: ${BARS.flatMap(orderOf).filter((s) => next[s.area] === s.level).map(full).join("; ")}.${custom || undo ? " You can put back what you had." : ""}`); };
  const pickTier = (t: Tier) => { const next = fillTo(goal, t.id, plan); if (same(next, plan)) return; swap(next, "level"); };
  const back = () => { if (!undo) return; setGoal(undo.goal); move(undo.plan); setUndo(null); requestAnimationFrame(() => levels.current?.querySelector<HTMLButtonElement>(".is-now")?.focus({ preventScroll: true })); };

  const point = useCallback((p: Pointed, quick = false) => { if (wait.current) clearTimeout(wait.current); if (quick) setAt(p); else wait.current = setTimeout(() => setAt(p), 140); }, []);
  const away = useCallback(() => { if (wait.current) clearTimeout(wait.current); wait.current = setTimeout(() => setAt(null), 120); }, []);
  const shut = useCallback(() => { if (wait.current) clearTimeout(wait.current); setAt(null); }, []);
  const stay = useCallback(() => { if (wait.current) clearTimeout(wait.current); }, []);
  useEffect(() => { if (!at) return; const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setAt(null); }; document.addEventListener("keydown", esc); return () => document.removeEventListener("keydown", esc); }, [at]);

  const mails = plan.email ? areaOf("email").levels[plan.email].n : 0, reach = !!(plan.email || plan.linkedin), listed = who === "picked" || who === "own";   // their own list: we write to as many as it holds
  const growth = nextTier ? adds(plan, fillTo(goal, nextTier.id, plan)) : [];
  const tapNext = tapped ? put(plan, tapped.area, (plan[tapped.area] || 0) + 1) : null, tapMost = tapped ? (plan[tapped.area] || 0) >= areaOf(tapped.area).levels.length - 1 : false;
  const hope = interested(plan);
  const note = at ? (at.spot ? noteOf(plan, spotOf(plan, at.spot.area)) : at.note ?? null) : null;
  const mine = BARS.find((b) => b.id === goalOf(goal).bar), order = mine ? [mine, ...BARS.filter((b) => b !== mine)] : BARS;   // the bar of what they want most comes first
  const toCard = () => { card.current?.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" }); card.current?.focus({ preventScroll: true }); };

  return (
    <div className={`pb${call ? " is-call" : ""}${live ? " is-live" : ""}`}>
      {/* a shared plan is never shown as the standard one first: the plan waits for its own numbers, six seconds at most */}
      <script dangerouslySetInnerHTML={{ __html: 'if(/[?&](plan|goal)=/.test(location.search)){var d=document.documentElement;d.classList.add("pb-wait");setTimeout(function(){d.classList.remove("pb-wait")},6000)}' }} />
      <p className="pb-sr" role="status">{said}</p>
      <div className="st">
        <h2 id={`${uid}-q`}>{call && lead.company ? `What does ${lead.company} want most?` : "What do you want most?"}</h2>
        <div className="st-r" role="radiogroup" aria-labelledby={`${uid}-q`}>
          {GOALS.map((x) => (
            <label key={x.id} className={goal === x.id ? "is-on" : ""}>
              <input type="radio" name={`${uid}-goal`} value={x.id} checked={goal === x.id} onChange={() => pickGoal(x)} />
              <span className="st-i"><Ic id={x.id} /></span><b>{x.name}<small>{x.tag}</small></b>
            </label>
          ))}
        </div>
        {undo?.by === "goal" && <p className="st-u">{turn} <button type="button" className="tx" onClick={back}>Put back what I had</button></p>}
      </div>

      <div className="pb-grid">
        <div className="lv">
          <div ref={levels} className="lv-r" role="group" aria-label="Plans">
            {TIERS.map((t) => (
              <button key={t.id} type="button" className={`is-${t.id}${tier.id === t.id ? (used > t.blocks ? " is-past" : " is-now") : ""}`} aria-pressed={tier.id === t.id && used <= t.blocks} onClick={() => pickTier(t)}>
                {t.badge && <em>{t.badge}</em>}<b>{t.name}</b><span>{money(priceOf(t.blocks))}<small> a month</small></span>
              </button>
            ))}
          </div>
          <div className="lv-m">
            {used === 0 ? <p>Add anything to start. Every plan holds at least {money(BASE)} of work.</p>
              : left > 0 ? <p><b>You have room left.</b> What says &ldquo;included&rdquo; keeps the price at {money(BASE)}.</p>
              : nextTier ? <>{!custom && <p className="lv-l">{tier.line}</p>}<details><summary>See what {nextTier.name} adds</summary><ul>{[...growth, { id: "call", label: `${nextTier.calls} strategy calls a month` }].map((x) => <li key={x.id}><Ic id={x.id} />{x.label}</li>)}</ul></details></>
              : <p><b>Every box is full.</b> This is the most we do for one company.</p>}
            {undo?.by === "level" ? <p>{turn} <button type="button" className="tx" onClick={back}>Put back what I had</button></p> : !undo && turn && <p>{turn}</p>}
            {old && <p className="lv-old">{touched.current ? `Your older link showed ${money(was)} a month.` : <>This link is from our older price list, so we matched it to the nearest plan of today.{was !== sum && ` It showed ${money(was)} a month. This one is ${money(sum)}.`}</>}</p>}
          </div>
        </div>

        <PlanCard box={card} plan={plan} site={site} call={call} goal={goal} who={who} onBook={() => setSending(true)} />

        <div ref={bars} className="pb-bars">
          {order.map((b) => {
            const inc = ALWAYS.filter((x) => x.bar === b.id);
            return (
              <section key={b.id} className={`br is-${b.id}`} aria-label={b.name}>
                <h3>{b.name}</h3>
                <div className="kd-g">
                  {inc.filter((x) => x.id !== "replies").map((x) => <Included key={x.id} x={x} onPoint={point} onAway={away} noteKey={note?.key ?? ""} />)}
                  {[...b.areas].sort((x) => (x === "email" ? -1 : 0)).map((id) => <Kind key={id} id={id} wide={id === "email" || id === "video"} plan={plan} onSet={hand} onPoint={point} onAway={away} onTap={setTapped} noteKey={note?.key ?? ""}
                    about={id === "email" ? (listed ? "as far as your list goes" : `to about ${(mails / 2).toLocaleString("en-US")} people`) : undefined} />)}
                </div>
                {inc.filter((x) => x.id === "replies").map((x) => <p key={x.id} className="br-penn"><img src="/images/penn/cut-happy.webp" alt="" width={48} height={48} loading="lazy" /><span><b>{x.name}, {x.pace}.</b> By Penn, our AI. In every plan with email.</span></p>)}{/* eslint-disable-line @next/next/no-img-element */}
                {b.id === "inbound" && <p className="br-n">Built once, then we start the next thing you pick. Same price.</p>}
                {b.id === "outbound" && !!mails && <p className="br-n">{hope && !listed && <>On our average, {hope[0]} to {hope[1]} of them write back interested. Not a promise. </>}Email starts in week three.</p>}
                {b.id === "outbound" && (
                  <div className="wh" hidden={!reach}>
                    <span id={`${uid}-w`}>Who we write to</span>
                    <div role="radiogroup" aria-labelledby={`${uid}-w`}>
                      {KINDS.map((k) => <label key={k.id} className={who === k.id ? "is-on" : ""}><input type="radio" name={`${uid}-who`} checked={who === k.id} onChange={() => { touched.current = true; setSent(false); setWho(k.id); }} />{k.short}</label>)}
                    </div>
                    <button type="button" className="tx" onClick={() => setHow(true)}>How we find them and stay out of spam</button>
                  </div>
                )}
              </section>
            );
          })}
          <button type="button" className="tx pb-jump" onClick={toCard}>Go to your plan</button>
        </div>
      </div>

      {!call && <Always once={onceOf(plan) > 0} />}

      <div className={`pb-dock${docked ? "" : " is-away"}`} aria-hidden={!docked}>
        <button type="button" className="dk-p" tabIndex={docked ? 0 : -1} onClick={toCard}><b>{money(sum)}</b> a month<small>{onceOf(plan) ? `plus ${money(onceOf(plan))} once. See the plan` : `${nameOf(plan)}. See the plan`}</small></button>
        <button type="button" className="pp-btn is-small" tabIndex={docked ? 0 : -1} aria-disabled={used === 0} onClick={() => { if (used) setSending(true); }}>{call ? "Save" : "Strategy call"}</button>
      </div>

      <Bubble el={at?.el ?? null} note={note} onStay={stay} onLeave={away} onShut={shut} />
      {tapped && tapNext && <BottomSheet note={noteOf(plan, spotOf(plan, tapped.area))} act={tapMost ? undefined : `${plan[tapped.area] ? `${areaOf(tapped.area).levels[(plan[tapped.area] || 0) + 1].step}` : "Add it"}, ${monthly(plan, tapNext)}`} extra={(() => { const a = onceOf(plan), b = onceOf(tapNext); return tapMost || a === b ? "" : b ? `Sending domains: ${money(b)} once${a ? `, instead of ${money(a)}` : ""}.` : tapNext.email ? "Sending domains become included." : "No sending domains to pay."; })()} onAct={() => hand(tapNext)} onClose={() => setTapped(null)} />}
      {how && <HowEmail onClose={() => setHow(false)} />}
      {sending && <SendPlan site={site} call={call} goal={goal} plan={plan} who={who} was={was} form={form} setForm={setForm} company={lead.company} slug={lead.slug} sent={sent} onSent={() => setSent(true)} onClose={() => setSending(false)} />}
    </div>
  );
}
