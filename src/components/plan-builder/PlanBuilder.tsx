"use client";

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { ALL_BLOCKS, AREAS, BARS, BASE, GOALS, KINDS, TIERS, adds, areaOf, clean, decode, encode, fillTo, goalOf, money, orderOf, points, priceOf, put, readWho, readyFor, room, tierOf, total, type Bar, type Goal, type Plan, type Spot, type Tier } from "./math";
import Always from "./Always";
import BarRow, { effect, keyOf, noteOf, press } from "./BarRow";
import { BottomSheet, Bubble, type Pointed } from "./Explain";
import HowEmail from "./HowEmail";
import Ic from "./icons";
import PlanCard from "./PlanCard";
import Roll from "./Roll";
import SendPlan, { type Form } from "./SendPlan";
import "./plan-builder.css";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const same = (a: Plan, b: Plan) => encode(a) === encode(b);
const and = (x: string[]) => (x.length > 1 ? `${x.slice(0, -1).join(", ")} and ${x[x.length - 1]}` : x[0] ?? "");

/** The plan builder. The website's /pricing/ and the call page (services.bleedai.com) both render this one component.
 *  Pick a start, get a full plan, then build: every goal is a block, plus drops in the next one and says what the plan becomes first. */
export default function PlanBuilder({ site = "", call: callProp = false }: { site?: string; call?: boolean }) {
  const [goal, setGoal] = useState(GOALS[0].id);
  const [plan, setPlan] = useState<Plan>(clean(GOALS[0].plan));
  const [skip, setSkip] = useState<string[]>([]);          // taken off by hand: plus offers these last
  const [who, setWho] = useState(KINDS[0].id);
  const [undo, setUndo] = useState<{ goal: string; plan: Plan } | null>(null);
  const [fresh, setFresh] = useState<Record<string, number>>({});   // blocks that just landed, in the order they land
  const [peek, setPeek] = useState("");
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
  const [docked, setDocked] = useState(false);
  const ready = useRef(false), touched = useRef(false), wait = useRef<ReturnType<typeof setTimeout> | null>(null), landed = useRef<ReturnType<typeof setTimeout> | null>(null);
  const card = useRef<HTMLDivElement>(null), bars = useRef<HTMLDivElement>(null);
  const uid = useId();

  // open from a link: a shared plan, a start, or a call
  useEffect(() => {
    const q = new URLSearchParams(location.search), g = q.get("goal"), p = decode(q.get("plan"));
    if (g && GOALS.some((x) => x.id === g)) { setGoal(g); setPlan(clean(goalOf(g).plan)); }
    if (p) { setPlan(p.plan); setOld(p.old); setWas(p.old && p.was !== total(p.plan) ? p.was : 0); }
    setWho(readWho(q));
    if (q.get("call") === "1") setCall(true);
    setLead({ company: (q.get("company") || "").slice(0, 80), slug: (q.get("for") || "").slice(0, 80) });
    ready.current = true;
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
  // one short sentence per change for a screen reader, once the hand is still
  useEffect(() => {
    if (!touched.current) return;
    const t = setTimeout(() => setSaid(`${tier.name}: ${money(sum)} a month.${left ? " There is room for more at this price." : ""}`), 500);
    return () => clearTimeout(t);
  }, [plan, sum, tier.name, left]);
  useEffect(() => () => { if (wait.current) clearTimeout(wait.current); if (landed.current) clearTimeout(landed.current); }, []);

  const move = (next: Plan) => {
    touched.current = true; setSent(false); setOld(false); setWas(0);
    const drops: Record<string, number> = {}; let n = 0;
    for (const b of BARS) for (const s of orderOf(b)) if ((next[s.area] || 0) >= s.level && (plan[s.area] || 0) < s.level) drops[keyOf(s)] = n++;
    if (landed.current) clearTimeout(landed.current);
    setFresh(drops); landed.current = setTimeout(() => setFresh({}), 700 + n * 70);
    setPlan(clean(next));
  };
  const hand = (next: Plan) => { setUndo(null); move(next); };
  const pressBlock = (s: Spot) => {
    const { next } = press(plan, s);
    setSkip((x) => (next[s.area] ? x.filter((a) => a !== s.area) : [...x.filter((a) => a !== s.area), s.area]));
    hand(next); setAt(null);
  };
  const setBar = (next: Plan, _bar: Bar) => { setSkip((x) => x.filter((a) => !next[a])); hand(next); };
  const pickGoal = (g: Goal) => { if (g.id === goal && !custom) return; setUndo(custom ? { goal, plan } : null); setSkip([]); setGoal(g.id); move(readyFor(g.id, tier.id)); };
  const pickTier = (t: Tier) => { const next = fillTo(goal, t.id, plan); if (same(next, plan)) return; setUndo(custom ? { goal, plan } : null); setSkip([]); move(next); };
  const back = () => { if (!undo) return; setGoal(undo.goal); move(undo.plan); setUndo(null); };

  const point = useCallback((p: Pointed, quick = false) => { if (wait.current) clearTimeout(wait.current); if (quick) setAt(p); else wait.current = setTimeout(() => setAt(p), 140); }, []);
  const away = useCallback(() => { if (wait.current) clearTimeout(wait.current); wait.current = setTimeout(() => setAt(null), 120); }, []);
  const stay = useCallback(() => { if (wait.current) clearTimeout(wait.current); }, []);
  useEffect(() => { if (!at) return; const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setAt(null); }; document.addEventListener("keydown", esc); return () => document.removeEventListener("keydown", esc); }, [at]);

  const mails = plan.email ? areaOf("email").levels[plan.email].n : 0, reach = !!(plan.email || plan.linkedin);
  const more = nextTier ? adds(plan, fillTo(goal, nextTier.id, plan)) : [];
  const tapNext = tapped ? press(plan, tapped) : null;
  const peeked = peek ? AREAS.flatMap((a) => a.levels.slice(1).map((_, i) => ({ area: a.id, level: i + 1 }))).find((s) => keyOf(s) === peek) : undefined;
  const ghost = peeked && (plan[peeked.area] || 0) < peeked.level ? points(put(plan, peeked.area, peeked.level)) : used;

  return (
    <div className={`pb${call ? " is-call" : ""}`}>
      <p className="pb-sr" role="status">{said}</p>
      <div className="st">
        <h2 id={`${uid}-q`}>{call && lead.company ? `What does ${lead.company} want most?` : "What do you want most?"}</h2>
        <div className="st-r" role="radiogroup" aria-labelledby={`${uid}-q`}>
          {GOALS.map((x) => (
            <label key={x.id} className={goal === x.id ? "is-on" : ""}>
              <input type="radio" name={`${uid}-goal`} value={x.id} checked={goal === x.id} onChange={() => pickGoal(x)} />
              <span className="st-i"><Ic id={x.id} /></span><b>{x.name}</b>
            </label>
          ))}
        </div>
      </div>

      <div className="pb-grid">
          <div className="mt">
            <div className="mt-c" aria-hidden="true">{Array.from({ length: ALL_BLOCKS }, (_, i) => <i key={i} className={i < used ? "is-on" : i < ghost ? "is-peek" : ""} style={{ "--i": i } as CSSProperties} />)}</div>
            <div className="mt-s" role="group" aria-label="How much work">
              {TIERS.map((t) => (
                <button key={t.id} type="button" className={`is-${t.id}${tier.id === t.id ? " is-now" : ""}`} aria-pressed={tier.id === t.id} onClick={() => pickTier(t)}>
                  <b>{t.name}</b><span>{money(priceOf(t.blocks))}</span>{t.badge && <em>{t.badge}</em>}
                </button>
              ))}
            </div>
            <p className="mt-m">
              {used === 0 ? <>Press a block to start. Every plan holds at least {money(BASE)} of work.</>
                : left > 0 ? <><b>You have room left.</b> Add more and the price stays {money(BASE)}.</>
                : nextTier ? <><b>{nextTier.name} adds</b> {and([...more, `a ${nextTier.calls === 2 ? "second" : "third"} call`])}.{!custom && <b className="mt-v"> Over twice the work, for less than twice the price.</b>}</>
                : <><b>Every bar is full.</b> This is the most we do for one company.</>}
              {undo && <> <button type="button" className="tx" onClick={back}>Put back what I had</button></>}
            </p>
            {old && <p className="mt-old">This link is from our older price list, so we matched it to the nearest plan of today.</p>}
          </div>

        <PlanCard box={card} plan={plan} site={site} call={call} goal={goal} who={who} onBook={() => setSending(true)} />

        <div ref={bars} className="pb-bars">
          {BARS.map((b) => (
            <BarRow key={b.id} bar={b} plan={plan} skip={skip} fresh={fresh} peek={peek} setPeek={setPeek} onSet={setBar} onPress={pressBlock} onPoint={point} onAway={away} onTap={setTapped} noteKey={at?.note.key ?? ""}
              top={b.id === "outbound" ? (
                <p className={`ob${mails ? "" : " is-none"}`}>
                  <span className="pb-sr">{mails ? `Up to ${mails.toLocaleString("en-US")} emails to about ${(mails / 2).toLocaleString("en-US")} people a month` : "No emails in this plan"}</span>
                  <span aria-hidden="true">{mails ? <><small>up to</small> <strong><Roll value={mails} /></strong> emails <span className="ob-p">to about <b><Roll value={mails / 2} /></b> people</span></> : "No emails in this plan yet"}</span>
                </p>
              ) : undefined}>
              {b.id === "outbound" && (
                <div className="wh" hidden={!reach}>
                  <span id={`${uid}-w`}>Who we write to</span>
                  <div role="radiogroup" aria-labelledby={`${uid}-w`}>
                    {KINDS.map((k) => <label key={k.id} className={who === k.id ? "is-on" : ""} onPointerEnter={(e) => { if (e.pointerType === "mouse") point({ note: { key: k.id, title: k.name, lines: [["", `${k.line}. The price stays the same.`]] }, el: e.currentTarget }); }} onPointerLeave={away}><input aria-label={`${k.name}. ${k.line}`} type="radio" name={`${uid}-who`} checked={who === k.id} onChange={() => { touched.current = true; setSent(false); setWho(k.id); }} />{k.short}</label>)}
                  </div>
                  <button type="button" className="tx" onClick={() => setHow(true)}>How we find them and stay out of spam</button>
                </div>
              )}
            </BarRow>
          ))}
        </div>
      </div>

      <Always tier={tier} onPoint={point} onAway={away} noteKey={at?.note.key ?? ""} />

      <div className={`pb-dock${docked ? "" : " is-away"}`} aria-hidden={!docked}>
        <button type="button" tabIndex={-1} onClick={() => card.current?.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" })}><span><b>{money(sum)}</b> a month<small>{tier.name}</small></span><em>See the plan</em></button>
      </div>

      <Bubble at={at} onStay={stay} onLeave={away} />
      {tapped && tapNext && <BottomSheet note={noteOf(plan, tapped, true)} act={(() => { const e = effect(plan, tapNext.next), v = tapNext.does === "add" ? "Add it" : tapNext.does === "off" ? "Take it off" : "Go back to this"; return `${v}, ${e}`; })()} onAct={() => pressBlock(tapped)} onClose={() => setTapped(null)} />}
      {how && <HowEmail onClose={() => setHow(false)} />}
      {sending && <SendPlan site={site} call={call} goal={goal} plan={plan} who={who} was={was} form={form} setForm={setForm} company={lead.company} slug={lead.slug} sent={sent} onSent={() => setSent(true)} onClose={() => setSending(false)} />}
    </div>
  );
}
