"use client";

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { ALL_BLOCKS, BARS, BASE, GOALS, KINDS, TIERS, adds, areaOf, clean, decode, encode, fillTo, goalOf, interested, money, nameOf, onceOf, orderOf, points, priceOf, put, readWho, readyFor, room, tierOf, total, type Goal, type Plan, type Spot, type Tier } from "./math";
import Always from "./Always";
import BarRow, { monthly, full, keyOf, noteOf, press } from "./BarRow";
import { BottomSheet, Bubble, type Pointed } from "./Explain";
import HowEmail from "./HowEmail";
import Ic from "./icons";
import PlanCard from "./PlanCard";
import Roll from "./Roll";
import SendPlan, { type Form } from "./SendPlan";
import "./plan-builder.css";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const same = (a: Plan, b: Plan) => encode(a) === encode(b);

/** The plan builder. The website's /pricing/ and the call page (services.bleedai.com) both render this one component.
 *  Pick a start, get a full plan, then build: every goal is a block, plus drops in the next one and says what the plan becomes first. */
export default function PlanBuilder({ site = "", call: callProp = false }: { site?: string; call?: boolean }) {
  const [goal, setGoal] = useState(GOALS[0].id);
  const [plan, setPlan] = useState<Plan>(clean(GOALS[0].plan));
  const [skip, setSkip] = useState<string[]>([]);          // taken off by hand: plus offers these last
  const [who, setWho] = useState(KINDS[0].id);
  const [undo, setUndo] = useState<{ goal: string; plan: Plan; by: "goal" | "level" } | null>(null);
  const [turn, setTurn] = useState("");                   // what a start or a level did to the one-time domains
  const [leaving, setLeaving] = useState<Spot | null>(null);
  const [fresh, setFresh] = useState<Record<string, number>>({});   // blocks that just landed, in the order they land
  const [ghost, setGhost] = useState<Spot | null>(null);   // what a press here would fill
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
  const ready = useRef(false), touched = useRef(false), wait = useRef<ReturnType<typeof setTimeout> | null>(null), landed = useRef<ReturnType<typeof setTimeout> | null>(null);
  const card = useRef<HTMLDivElement>(null), bars = useRef<HTMLDivElement>(null), levels = useRef<HTMLDivElement>(null), news = useRef("");
  const uid = useId();

  // open from a link: a shared plan, a start, or a call
  useEffect(() => {
    const q = new URLSearchParams(location.search), g = q.get("goal"), p = decode(q.get("plan"));
    if (g && GOALS.some((x) => x.id === g)) { setGoal(g); setPlan(clean(goalOf(g).plan)); }
    if (p) { setPlan(p.plan); setOld(p.old); setWas(p.old ? p.was : 0); }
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
  useEffect(() => () => { if (wait.current) clearTimeout(wait.current); if (landed.current) clearTimeout(landed.current); }, []);

  const move = (next: Plan, words?: string) => {
    const list = (a: Plan, b: Plan) => BARS.flatMap(orderOf).filter((s) => (b[s.area] || 0) === s.level && (a[s.area] || 0) < s.level).map(full);
    const put_ = list(plan, next), off = list(next, plan);
    news.current = words ?? [put_.length ? `Added: ${put_.join("; ")}.` : "", off.length ? `Taken off: ${off.join("; ")}.` : ""].filter(Boolean).join(" ");
    touched.current = true; setLive(true); setSent(false); setTurn("");   // from the first press on, numbers roll
    const drops: Record<string, number> = {}; let n = 0;
    for (const b of BARS) for (const s of orderOf(b)) if ((next[s.area] || 0) >= s.level && (plan[s.area] || 0) < s.level) drops[keyOf(s)] = n++;
    if (landed.current) clearTimeout(landed.current);
    setFresh(drops); landed.current = setTimeout(() => setFresh({}), 700 + n * 70);
    setPlan(clean(next));
  };
  const hand = (next: Plan) => { setUndo(null); move(next); };   // a goal pressed by hand starts from here: no way back that would throw it away
  /** A start or a level swaps many goals at once: keep the way back, and say it when the one-time cost changes. */
  const swap = (next: Plan, by: "goal" | "level", words?: string) => {
    const x = onceOf(plan), y = onceOf(next);
    setUndo((u) => (custom ? { goal, plan, by } : u && { ...u, by })); setSkip([]); move(next, words);
    if (x !== y) setTurn(y ? `Sending domains are now ${money(y)}, once.` : next.email ? "Sending domains are now included." : "No sending domains to pay.");
  };
  const pressBlock = (s: Spot, stay = false) => {
    const { next } = press(plan, s);
    if (wait.current) clearTimeout(wait.current);
    if (!stay) { setAt(null); setGhost(null); }   // under a mouse or the keyboard the note stays and says what the next press does
    setSkip((x) => (next[s.area] ? x.filter((a) => a !== s.area) : [...x.filter((a) => a !== s.area), s.area]));
    hand(next);
  };
  const setBar = (next: Plan) => { setSkip((x) => x.filter((a) => !next[a])); hand(next); };
  const pickGoal = (g: Goal) => { if (g.id === goal) return; const next = clean(readyFor(g.id, tier.id)); setGoal(g.id); swap(next, "goal", `${g.name}: ${BARS.flatMap(orderOf).filter((s) => next[s.area] === s.level).map(full).join("; ")}.${custom || undo ? " You can put back what you had." : ""}`); };
  const pickTier = (t: Tier) => { const next = fillTo(goal, t.id, plan); if (same(next, plan)) return; swap(next, "level"); };
  const back = () => { if (!undo) return; setGoal(undo.goal); move(undo.plan); setUndo(null); requestAnimationFrame(() => levels.current?.querySelector<HTMLButtonElement>(".is-now")?.focus({ preventScroll: true })); };

  const point = useCallback((p: Pointed, quick = false) => { if (wait.current) clearTimeout(wait.current); if (quick) setAt(p); else wait.current = setTimeout(() => setAt(p), 140); }, []);
  const away = useCallback(() => { if (wait.current) clearTimeout(wait.current); wait.current = setTimeout(() => setAt(null), 120); }, []);
  const shut = useCallback(() => { if (wait.current) clearTimeout(wait.current); setAt(null); }, []);
  const stay = useCallback(() => { if (wait.current) clearTimeout(wait.current); }, []);
  useEffect(() => { if (!at) return; const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setAt(null); }; document.addEventListener("keydown", esc); return () => document.removeEventListener("keydown", esc); }, [at]);

  const mails = plan.email ? areaOf("email").levels[plan.email].n : 0, reach = !!(plan.email || plan.linkedin), listed = who === "picked" || who === "own";   // their own list: we write to as many as it holds
  const more = nextTier ? adds(plan, fillTo(goal, nextTier.id, plan)) : [];
  const tapNext = tapped ? press(plan, tapped) : null;
  const hope = interested(plan);
  const could = ghost && (plan[ghost.area] || 0) < ghost.level ? points(put(plan, ghost.area, ghost.level)) : used;
  const note = at ? (at.spot ? noteOf(plan, at.spot) : at.note ?? null) : null;
  const mine = BARS.find((b) => b.id === goalOf(goal).bar), order = mine ? [mine, ...BARS.filter((b) => b !== mine)] : BARS;   // the bar of what they want most comes first
  const toCard = () => { card.current?.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" }); card.current?.focus({ preventScroll: true }); };

  return (
    <div className={`pb${call ? " is-call" : ""}${live ? " is-live" : ""}`}>
      {/* a shared plan is never shown as the standard one first: the plan waits for its own numbers, six seconds at most */}
      <script dangerouslySetInnerHTML={{ __html: 'if(/[?&]plan=/.test(location.search)){var d=document.documentElement;d.classList.add("pb-wait");setTimeout(function(){d.classList.remove("pb-wait")},6000)}' }} />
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
          <div className="mt">
            <h3>How much we do</h3>
            <div className="mt-c" aria-hidden="true">{Array.from({ length: ALL_BLOCKS }, (_, i) => <i key={i} className={i < used ? "is-on" : i < could ? "is-peek" : ""} style={{ "--i": i } as CSSProperties} />)}</div>
            <div ref={levels} className="mt-s" role="group" aria-label="How much work">
              {TIERS.map((t) => (
                <button key={t.id} type="button" className={`is-${t.id}${tier.id === t.id ? (used > t.blocks ? " is-past" : " is-now") : ""}`} aria-pressed={tier.id === t.id && used <= t.blocks} onClick={() => pickTier(t)}>
                  <b>{t.name}</b><span>{money(priceOf(t.blocks))}</span>{t.badge && <em>{t.badge}</em>}
                </button>
              ))}
            </div>
            <div className="mt-m">
              {used === 0 ? <>Press a block to start. Every plan holds at least {money(BASE)} of work.</>
                : left > 0 ? <><b>You have room left.</b> What says &ldquo;included&rdquo; keeps the price at {money(BASE)}.</>
                : nextTier ? <><b>{nextTier.name} adds, for {money(priceOf(nextTier.blocks) - sum)} more a month</b><ul className="mt-a">{[...more, { id: "call", label: `A ${nextTier.calls === 2 ? "second" : "third"} call` }].map((x) => <li key={x.id}><Ic id={x.id} />{x.label}</li>)}</ul></>
                : <><b>Every bar is full.</b> This is the most we do for one company.</>}
              {undo?.by === "level" ? <> {turn} <button type="button" className="tx" onClick={back}>Put back what I had</button></> : !undo && turn && <> {turn}</>}
            </div>
            {old && <p className="mt-old">{touched.current ? `Your older link showed ${money(was)} a month.` : <>This link is from our older price list, so we matched it to the nearest plan of today.{was !== sum && ` It showed ${money(was)} a month. This one is ${money(sum)}.`}</>}</p>}
          </div>

        <PlanCard box={card} plan={plan} site={site} call={call} goal={goal} who={who} onBook={() => setSending(true)} onMore={() => { levels.current?.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "center" }); levels.current?.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true }); }} />

        <div ref={bars} className="pb-bars">
          <p className="pb-tipline">What is red is in your plan. <span className="is-mouse">Hover over anything</span><span className="is-touch">Tap anything</span> to see what you get.</p>
          {order.map((b) => (
            <BarRow key={b.id} bar={b} main={b === mine} plan={plan} skip={skip} fresh={fresh} ghost={ghost} setGhost={setGhost} leaving={leaving} setLeaving={setLeaving} onSet={setBar} onPress={pressBlock} onPoint={point} onAway={away} onTap={setTapped} noteKey={note?.key ?? ""}
              top={b.id === "outbound" ? (
                <p className={`ob${mails ? "" : " is-none"}`}>
                  <span className="pb-sr">{mails ? `Up to ${mails.toLocaleString("en-US")} emails a month${listed ? ", as far as your list goes" : ` to about ${(mails / 2).toLocaleString("en-US")} people`}` : "No emails in this plan"}</span>
                  <span aria-hidden="true">{mails ? <><small>up to</small> <strong><Roll value={mails} /></strong> emails a month{listed ? ", " : " "}<span className="ob-p">{listed ? "as far as your list goes" : <>to about <b><Roll value={mails / 2} /></b> people</>}</span></> : "No emails in this plan yet"}</span>
                </p>
              ) : undefined}>
              {b.id === "inbound" && <p className="br-n">Built once, then we start the next thing you pick. Same price.</p>}
              {b.id === "outbound" && !!mails && <p className="br-n">{hope && !listed && <>On our average, {hope[0]} to {hope[1]} of them write back interested. Not a promise. </>}Email starts in week three.</p>}
              {b.id === "outbound" && (
                <div className="wh" hidden={!reach}>
                  <span id={`${uid}-w`}>Who we write to</span>
                  <div role="radiogroup" aria-labelledby={`${uid}-w`}>
                    {KINDS.map((k) => <label key={k.id} className={who === k.id ? "is-on" : ""}><input type="radio" name={`${uid}-who`} checked={who === k.id} onChange={() => { touched.current = true; setSent(false); setWho(k.id); }} />{k.short}</label>)}
                  </div>
                  <p>{KINDS.find((k) => k.id === who)?.line}. Same price.</p>
                  <button type="button" className="tx" onClick={() => setHow(true)}>How we find them and stay out of spam</button>
                </div>
              )}
            </BarRow>
          ))}
          <button type="button" className="tx pb-jump" onClick={toCard}>Go to your plan</button>
        </div>
      </div>

      <Always once={onceOf(plan) > 0} onPoint={point} onAway={away} noteKey={note?.key ?? ""} />

      <div className={`pb-dock${docked ? "" : " is-away"}`} aria-hidden={!docked}>
        <button type="button" className="dk-p" tabIndex={docked ? 0 : -1} onClick={toCard}><b>{money(sum)}</b> a month<small>{onceOf(plan) ? `plus ${money(onceOf(plan))} once. See the plan` : `${nameOf(plan)}. See the plan`}</small></button>
        <button type="button" className="pp-btn is-small" tabIndex={docked ? 0 : -1} aria-disabled={used === 0} onClick={() => { if (used) setSending(true); }}>{call ? "Save" : "Book a call"}</button>
      </div>

      <Bubble el={at?.el ?? null} note={note} onStay={stay} onLeave={away} onShut={shut} />
      {tapped && tapNext && <BottomSheet note={noteOf(plan, tapped, true)} act={(() => { const e = monthly(plan, tapNext.next), v = tapNext.does === "add" ? "Add it" : tapNext.does === "off" ? "Take it off" : "Go back to this"; return `${v}, ${e}`; })()} extra={(() => { const a = onceOf(plan), b = onceOf(tapNext.next); return a === b ? "" : b ? `Sending domains: ${money(b)} once${a ? `, instead of ${money(a)}` : ""}.` : tapNext.next.email ? "Sending domains become included." : "No sending domains to pay."; })()} onAct={() => pressBlock(tapped)} onClose={() => setTapped(null)} />}
      {how && <HowEmail onClose={() => setHow(false)} />}
      {sending && <SendPlan site={site} call={call} goal={goal} plan={plan} who={who} was={was} form={form} setForm={setForm} company={lead.company} slug={lead.slug} sent={sent} onSent={() => setSent(true)} onClose={() => setSending(false)} />}
    </div>
  );
}
