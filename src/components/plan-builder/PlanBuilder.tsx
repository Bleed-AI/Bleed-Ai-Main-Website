"use client";

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { ALL_IN, AREAS, BASE, GOALS, amount, clean, decode, encode, fits, goalOf, marks, money, partsOf, points, readFlips, room, row, ticked, toolLine, tools, total, wishes, type Part, type Plan } from "./math";
import Always, { AlwaysStrip } from "./Always";
import Ic from "./icons";
import Tip from "./Tip";
import { LookBox, type Look } from "./LookBox";
import SendPlan, { type Form } from "./SendPlan";
import ExitAsk from "./ExitAsk";
import "./plan-builder.css";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The plan builder. The website's /pricing/ and the call page (services.bleedai.com) both render this one component.
 *  Pick a goal, get one ready plan, move the effort. Moving is free; past the mark on a bar the total goes up; never under the base. Each bar opens to show the services inside it: ticking one never changes the price. */
export default function PlanBuilder({ site = "", call: callProp = false }: { site?: string; call?: boolean }) {
  const [goal, setGoal] = useState(GOALS[0].id);
  const [plan, setPlan] = useState<Plan>(GOALS[0].plan);
  const [flips, setFlips] = useState<string[]>([]);   // ticks that differ from the usual ones; they never change the price
  const [extra, setExtra] = useState<string[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState<Form>({ name: "", email: "", site: "", note: "", hp: "" });
  const [look, setLook] = useState<Look | null>(null);
  const [held, setHeld] = useState<Look | null>(null);
  const [reading, setReading] = useState(false);
  const [call, setCall] = useState(callProp);
  const [who, setWho] = useState({ company: "", slug: "" });
  const [copied, setCopied] = useState("");
  const [said, setSaid] = useState("");
  const [last, setLast] = useState("");
  const [docked, setDocked] = useState(true);
  const ready = useRef(false), touched = useRef(false), busy = useRef(false), moved = useRef(""), kept = useRef<Record<string, { plan: Plan; extra: string[]; flips: string[] }>>({});
  const card = useRef<HTMLDivElement>(null), rec = useRef<HTMLDivElement>(null);
  const uid = useId();
  busy.current = sending;

  // open from a link: a shared plan, a goal, or a call
  useEffect(() => {
    const q = new URLSearchParams(location.search), g = q.get("goal"), p = decode(q.get("plan")), old = q.get("email");
    if (g && GOALS.some((x) => x.id === g)) { setGoal(g); setPlan(goalOf(g).plan); }
    if (p) { setPlan(p); setExtra(Object.keys(p)); }
    setFlips(old === "picked" || old === "own" ? ["broad", old] : readFlips(q.get("do")));
    if (q.get("call") === "1") setCall(true);
    setWho({ company: (q.get("company") || "").slice(0, 80), slug: (q.get("for") || "").slice(0, 80) });
    ready.current = true;
  }, []);
  useEffect(() => {
    if (!ready.current || !touched.current) return;   // a first visit keeps its clean address
    const q = new URLSearchParams(location.search);
    q.set("goal", goal); q.set("plan", encode(plan));
    q.delete("email"); if (flips.length) q.set("do", flips.join(".")); else q.delete("do");
    history.replaceState(null, "", `${location.pathname}?${q}${location.hash}`);
  }, [goal, plan, flips]);

  const g = goalOf(goal);
  const place = (id: string) => (g.show.indexOf(id) + 1 || 99);   // the goal's own bars first, in its own order
  const show = AREAS.filter((a) => g.show.includes(a.id) || extra.includes(a.id) || plan[a.id]).sort((a, b) => place(a.id) - place(b.id));
  const hidden = AREAS.filter((a) => !show.includes(a));
  const sum = total(plan), left = room(plan), at = marks(plan, look && look.goal === goal ? look.plan : g.plan, last), tool = tools(plan), topSum = tool.monthly, ideas = fits(plan, show.map((a) => a.id));
  const empty = points(plan) === 0;

  // the bottom bar on a phone steps aside while the receipt itself is on screen
  useEffect(() => {
    const el = rec.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const o = new IntersectionObserver(([e]) => setDocked(!e.isIntersecting && e.boundingClientRect.top > 0), { rootMargin: "0px 0px -90px 0px" });
    o.observe(el);
    return () => o.disconnect();
  }, []);

  // one short sentence per change for a screen reader, once the hand is still
  useEffect(() => {
    if (!touched.current) return;
    const t = setTimeout(() => {
      const a = AREAS.find((x) => x.id === moved.current); moved.current = "";
      setSaid(`${a ? `${a.name}: ${plan[a.id] ? amount(a, plan[a.id]).text : "not in the plan"}. ` : ""}${money(sum)} a month${topSum ? `, plus ${money(topSum)} in tools` : ""}.${left ? " There is room left at this price." : ""}`);
    }, 500);
    return () => clearTimeout(t);
  }, [plan, sum, topSum, left]);

  const change = () => { touched.current = true; setSent(false); };
  // what they built under one goal is there again when they come back to it
  const pick = (id: string) => { change(); kept.current[goal] = { plan, extra, flips }; const was = kept.current[id]; setGoal(id); setPlan(was?.plan ?? goalOf(id).plan); setExtra(was?.extra ?? []); setFlips(was?.flips ?? []); setOpen(null); setLook(null); };
  const flip = (id: string) => { change(); setFlips((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id])); };
  const set = (id: string, to: number | ((v: number) => number)) => { change(); moved.current = id; setLast(id); setPlan((p) => clean({ ...p, [id]: typeof to === "number" ? to : to(p[id] || 0) })); };
  const add = (id: string) => { setExtra((x) => [...x, id]); set(id, 1); requestAnimationFrame(() => document.getElementById(`${uid}-${id}`)?.focus()); };
  const apply = useCallback((r: Look) => {
    setHeld(null); setLook(r); setLast(""); setForm((x) => (x.site ? x : { ...x, site: r.host })); setGoal(r.goal); setPlan(clean(r.plan)); setExtra(Object.keys(r.plan)); setFlips([]); setSent(false); touched.current = true;
    requestAnimationFrame(() => { card.current?.focus({ preventScroll: true }); card.current?.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" }); });
  }, []);
  // an answer that lands after they started building never replaces their plan: it waits to be asked for
  const onLook = useCallback((r: Look) => { if (touched.current || busy.current) { setHeld(r); setSaid(`We've read ${r.host}. A plan is ready above the bars, or keep yours.`); } else apply(r); }, [apply]);
  const onBusy = useCallback((b: boolean) => { setReading(b); if (b) { touched.current = false; setHeld(null); } }, []);
  const copy = async () => {
    const u = new URL(location.href); u.searchParams.delete("call"); u.searchParams.delete("test"); u.searchParams.set("goal", goal); u.searchParams.set("plan", encode(plan));
    try { await navigator.clipboard.writeText(u.href); setCopied("Link copied"); } catch { setCopied("Copy it from the address bar"); }
    setTimeout(() => setCopied(""), 2500);
  };

  return (
    <div className={`pb${call ? " is-call" : ""}`}>
      <p className="pb-sr" role="status">{said}</p>
      <div className="pb-ask">
        <h2 id={`${uid}-q`}>{call ? (who.company ? `What does ${who.company} need most?` : "What do you need most?") : "What do you want most?"}</h2>
        <div className="pb-goals" role="radiogroup" aria-labelledby={`${uid}-q`}>
          {GOALS.map((x) => (
            <label key={x.id} className={goal === x.id ? "is-on" : ""}>
              <input type="radio" name={`${uid}-goal`} value={x.id} checked={goal === x.id} onChange={() => pick(x.id)} />
              <em>{x.tag}</em>
              <b>{x.name}</b>
              <span>{x.line}</span>
            </label>
          ))}
        </div>
        {!call && <LookBox onDone={onLook} onBusy={onBusy} />}
      </div>

      {held && <p className="pb-held">We&apos;ve read {held.host}. <button type="button" onClick={() => apply(held)}>Show the plan we&apos;d start with</button> or keep yours.</p>}
      {look && (
        <div ref={card} tabIndex={-1} className="pb-look" role="region" aria-labelledby={`${uid}-look`}>
          <span className="pp-tape is-left" aria-hidden="true" />
          <p id={`${uid}-look`} className="pb-look-h">We read {look.host}. We&apos;d start with this: <b>{goalOf(look.goal).name}</b></p>
          <p>{look.why}</p>
          {look.saw.length > 0 && <ul>{look.saw.map((s) => <li key={s}>{s}</li>)}</ul>}
          <p className="pp-small">A first read of your public site. We go deeper before we talk.</p>
        </div>
      )}

      <div className="pb-grid">
        <div className="pb-bars">
          <div className="pb-bars-h">
            <h3>Your month</h3>
            <p>Moving work between the bars is free. In the striped part <i className="pb-key" aria-hidden="true" /> the total goes up.</p>
          </div>
          {show.map((a) => {
            const v = plan[a.id] || 0, am = amount(a, v), isOpen = open === a.id, max = a.levels.length - 1, inc = at[a.id], did = `${uid}-${a.id}`, all = partsOf(a), on = all.filter((p) => ticked(p.id, flips));
            const tile = (p: Part) => (
              <li key={p.id} className={ticked(p.id, flips) ? "is-on" : ""}>
                <label>
                  <input type="checkbox" checked={ticked(p.id, flips)} onChange={() => flip(p.id)} />
                  <span className="pb-tile-i"><Ic id={p.id} /></span>
                  <span className="pb-tile-t"><b>{p.name}</b><span>{p.line}</span>{p.note && <em>{p.note}</em>}</span>
                  <i className="pb-box-i" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3 8.6 6.4 12 13 4.4" /></svg></i>
                </label>
              </li>
            );
            return (
              <div key={a.id} className={`pb-row${v ? "" : " is-off"}${isOpen ? " is-open" : ""}`} role="group" aria-labelledby={`${did}-l`}>
                <div className="pb-row-h">
                  <span className="pb-row-i"><Ic id={a.id} /></span>
                  <label id={`${did}-l`} htmlFor={did}>{a.name}</label>
                  <Tip about={a.name}><b>{v ? `${am.text}.` : `${a.name} is not in this plan.`}</b>{a.depth.map((d) => <span key={d}>{d}.</span>)}<a className="pp-link" href={`${site}${a.href}`} target={call ? "_blank" : undefined} rel="noopener">See an example</a></Tip>
                  <p className="pb-amt" aria-hidden="true">{v ? <>{am.upTo && <small>up to</small>}<b>{am.n}</b><small>{am.unit}</small></> : <small>not in this plan</small>}</p>
                </div>
                <div className="pb-slide">
                  <button type="button" aria-label={`Less ${a.name}`} aria-disabled={!v} onClick={() => { if (v) set(a.id, (n) => n - 1); }}>&minus;</button>
                  <div className={`pb-track${v > inc ? " is-over" : ""}`} style={{ "--f": v / max, "--i": inc / max } as CSSProperties}>
                    <input id={did} type="range" min={0} max={max} step={1} value={v} onChange={(e) => set(a.id, Number(e.target.value))} aria-valuetext={v ? `${am.text}${v > inc ? ". Adds to the total" : ""}` : "Not in the plan"} />
                    {inc < max && <i className="pb-tick" aria-hidden="true" />}
                  </div>
                  <button type="button" aria-label={`More ${a.name}`} aria-disabled={v === max} title={v < max && v + 1 > inc ? "Adds to the total" : undefined} onClick={() => { if (v < max) set(a.id, (n) => n + 1); }}>+</button>
                </div>
                <button type="button" className="pb-open" aria-expanded={isOpen} aria-controls={`${did}-d`} onClick={() => setOpen(isOpen ? null : a.id)}>
                  <span className="pb-open-i">{[...a.parts, ...(a.kinds ?? [])].sort((x, y) => Number(ticked(y.id, flips)) - Number(ticked(x.id, flips))).map((p) => <i key={p.id} className={ticked(p.id, flips) ? "is-on" : ""}><Ic id={p.id} />{p.short}</i>)}</span>
                  <span className="pb-open-b"><b>{isOpen ? "Close" : `See all ${all.length}`}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 6 8 10.5 12.5 6" /></svg></b>{!isOpen && <small>same price</small>}<span className="pb-sr"> in {a.name}</span></span>
                </button>
                <div id={`${did}-d`} className="pb-in" hidden={!isOpen}>
                  <p className="pb-in-h">{on.length ? "Tick what you want. The price stays the same." : "Nothing is ticked. Tick one, or move the bar to zero."}</p>
                  {a.kinds && <><h4 id={`${did}-k`}>Who we write to</h4><ul className="is-three" aria-labelledby={`${did}-k`}>{a.kinds.map(tile)}</ul><h4 id={`${did}-p`}>What we do</h4></>}
                  <ul aria-label={a.kinds ? undefined : `Inside ${a.name}`} aria-labelledby={a.kinds ? `${did}-p` : undefined} className={a.parts.length === 3 ? "is-three" : undefined}>{a.parts.map(tile)}</ul>
                </div>
              </div>
            );
          })}
          {hidden.length > 0 && (
            <div className="pb-more">
              <span>Add to your month</span>{hidden.map((a) => <button key={a.id} type="button" aria-label={`Add ${a.name}`} onClick={() => add(a.id)}><Ic id={a.id} />{a.name}</button>)}
            </div>
          )}
        </div>

        <aside className="pb-side" aria-label="Your plan">
          <div ref={rec} className="pb-rec">
            <div className="pb-total"><strong>{money(sum)}</strong><span>a month</span></div>
            <p className="pb-plus">{toolLine(tool)}{tool.items.length > 0 && <Tip about="the tools"><b>What outreach runs on</b>
              {tool.items.map((x) => <span key={x.name} className="pb-sum"><span>{x.name}</span>{!tool.all && <span>{money(x.monthly ?? x.once ?? 0)}{x.monthly ? " a month" : " once"}</span>}</span>)}
              {tool.all ? <span className="pb-sum is-yours"><span>All included in this plan</span></span> : <>
              <span className="pb-sum is-ours"><span>We pay</span><span>{money(tool.coverMonthly)} a month{tool.coverOnce > 0 && `, ${money(tool.coverOnce)} once`}</span></span>
              <span className="pb-sum is-yours"><span>You pay</span><span>{money(topSum)} a month{tool.once > 0 && `, ${money(tool.once)} once`}</span></span>
              <span>From {money(ALL_IN)} a month, all of it is included.</span></>}</Tip>}</p>
            <div className="pb-state">
              {empty ? <p>Every plan starts at {money(BASE)}. Move a bar to fill it.</p>
                : left > 0 ? <><p>Still {money(BASE)}, the starting price. {ideas.length ? "You have work left to place:" : "Move another bar up to use what is left."}</p>
                    {ideas.length > 0 && <div className="pb-ideas">{ideas.map((i, n) => <span key={i.id}>{n > 0 && <em>or</em>}<button type="button" onClick={() => { set(i.id, i.level); requestAnimationFrame(() => document.getElementById(`${uid}-${i.id}`)?.focus({ preventScroll: true })); }}>{i.label}</button></span>)}</div>}</>
                : sum > BASE ? <p>That&apos;s more work than {money(BASE)} covers. <button type="button" onClick={() => { change(); setPlan(g.plan); setExtra([]); requestAnimationFrame(() => document.getElementById(`${uid}-${g.show[0]}`)?.focus({ preventScroll: true })); }}>Back to {money(BASE)}</button></p>
                : <p className="is-ink">Month to month. Cancel any time.</p>}
            </div>

            <dl className="pb-lines">
              {show.filter((a) => plan[a.id]).map((a) => { const r = row(a.id, plan[a.id]), w = wishes(plan, flips, a.id); return <div key={a.id}><dt>{r.name}{w.length > 0 && <small>{w.join(", ")}</small>}</dt><dd>{r.n}</dd></div>; })}
            </dl>
            <button type="button" className="pp-btn pb-go" aria-disabled={empty} onClick={() => { if (!empty) setSending(true); }}>{call ? "Save this plan" : "Book a call with this plan"}</button>
            {!call && <p className="pb-who">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/home/taha-face.webp" alt="" width={34} height={34} />Nothing is charged. 15 minutes with Taha, our founder.</p>}
            <p className="pb-links"><button type="button" onClick={copy}>{copied || (call ? "Copy a link to this plan" : "Copy a link")}</button>{!call && <a href={`${site}/free-build/`}>Get one piece free first</a>}</p>
            <AlwaysStrip />
          </div>
          {!call && plan.email > 0 && <figure className="pb-said"><blockquote>&ldquo;Over 100 opportunities in December alone.&rdquo;</blockquote><figcaption>Martijn Versteeg, founder of Group Effort in the Netherlands, on our email outreach. <a className="pp-link" href={`${site}/#results-section`}>See the campaigns</a></figcaption></figure>}
        </aside>
      </div>

      <Always />

      <div className={`pb-dock${docked ? "" : " is-away"}`}><p aria-hidden="true"><b>{money(sum)}</b> a month{(topSum > 0 || tool.once > 0) && <small>plus {topSum > 0 && `${money(topSum)} a month`}{topSum > 0 && tool.once > 0 && ", "}{tool.once > 0 && `${money(tool.once)} once`}</small>}</p><button type="button" tabIndex={-1} aria-hidden="true" className="pp-btn is-small" onClick={() => { if (!empty) setSending(true); }}>{call ? "Save" : "Book a call"}</button></div>

      {sending && <SendPlan site={site} call={call} goal={goal} plan={plan} flips={flips} form={form} setForm={setForm} company={who.company || look?.company || ""} slug={who.slug} sent={sent} onSent={() => setSent(true)} onClose={() => setSending(false)} />}
      {!call && <ExitAsk off={sent || sending || reading || !!look || !!held} site={site} onDone={(r) => { setSending(false); onLook(r); }} />}
    </div>
  );
}
