"use client";

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { ALWAYS, AREAS, BASE, GOALS, amount, clean, decode, domains, encode, fits, goalOf, inboxes, marks, money, onTop, points, room, row, total, type Plan } from "./math";
import { LookBox, type Look } from "./LookBox";
import SendPlan, { type Form } from "./SendPlan";
import ExitAsk from "./ExitAsk";
import "./plan-builder.css";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The plan builder. The website's /pricing/ and the call page (services.bleedai.com) both render this one component.
 *  Pick a goal, get one ready plan, move the effort. Moving is free; past the mark on a bar the total goes up; never under the base. */
export default function PlanBuilder({ site = "", call: callProp = false }: { site?: string; call?: boolean }) {
  const [goal, setGoal] = useState(GOALS[0].id);
  const [plan, setPlan] = useState<Plan>(GOALS[0].plan);
  const [kind, setKind] = useState("broad");
  const [extra, setExtra] = useState<string[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const [more, setMore] = useState(false);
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
  const ready = useRef(false), touched = useRef(false), busy = useRef(false), moved = useRef("");
  const card = useRef<HTMLDivElement>(null), rec = useRef<HTMLDivElement>(null);
  const uid = useId();
  busy.current = sending;

  // open from a link: a shared plan, a goal, or a call
  useEffect(() => {
    const q = new URLSearchParams(location.search), g = q.get("goal"), p = decode(q.get("plan")), k = q.get("email");
    if (g && GOALS.some((x) => x.id === g)) { setGoal(g); setPlan(goalOf(g).plan); }
    if (p) { setPlan(p); setExtra(Object.keys(p)); }
    if (k === "picked" || k === "own") setKind(k);
    if (q.get("call") === "1") setCall(true);
    setWho({ company: (q.get("company") || "").slice(0, 80), slug: (q.get("for") || "").slice(0, 80) });
    ready.current = true;
  }, []);
  useEffect(() => {
    if (!ready.current || !touched.current) return;   // a first visit keeps its clean address
    const q = new URLSearchParams(location.search);
    q.set("goal", goal); q.set("plan", encode(plan));
    if (kind === "broad") q.delete("email"); else q.set("email", kind);
    history.replaceState(null, "", `${location.pathname}?${q}${location.hash}`);
  }, [goal, plan, kind]);

  const g = goalOf(goal);
  const show = AREAS.filter((a) => g.show.includes(a.id) || extra.includes(a.id) || plan[a.id]);
  const hidden = AREAS.filter((a) => !show.includes(a));
  const sum = total(plan), left = room(plan), at = marks(plan, look && look.goal === goal ? look.plan : g.plan, last), k = inboxes(plan, kind), dom = domains(k), tops = onTop(plan, kind), topSum = tops.reduce((s, x) => s + x.monthly, 0), ideas = fits(plan, show.map((a) => a.id), kind);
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
      setSaid(`${a ? `${a.name}: ${plan[a.id] ? amount(a, plan[a.id], kind).text : "not in the plan"}. ` : ""}${money(sum)} a month${topSum ? `, plus ${money(topSum)} in tools` : ""}.${left ? " There is room left at this price." : ""}`);
    }, 500);
    return () => clearTimeout(t);
  }, [plan, kind, sum, topSum, left]);

  const change = () => { touched.current = true; setSent(false); };
  const pick = (id: string) => { change(); setGoal(id); setPlan(goalOf(id).plan); setExtra([]); setKind("broad"); setOpen(null); setLook(null); };
  const set = (id: string, to: number | ((v: number) => number)) => { change(); moved.current = id; setLast(id); setPlan((p) => clean({ ...p, [id]: typeof to === "number" ? to : to(p[id] || 0) })); };
  const add = (id: string) => { setExtra((x) => [...x, id]); set(id, 1); requestAnimationFrame(() => document.getElementById(`${uid}-${id}`)?.focus()); };
  const apply = useCallback((r: Look) => {
    setHeld(null); setLook(r); setLast(""); setForm((x) => (x.site ? x : { ...x, site: r.host })); setGoal(r.goal); setPlan(clean(r.plan)); setExtra(Object.keys(r.plan)); setKind("broad"); setSent(false); touched.current = true;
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
            const v = plan[a.id] || 0, am = amount(a, v, kind), isOpen = open === a.id, max = a.levels.length - 1, inc = at[a.id], did = `${uid}-${a.id}`;
            return (
              <div key={a.id} className={`pb-row${v ? "" : " is-off"}`} role="group" aria-labelledby={`${did}-l`}>
                <div className="pb-row-h">
                  <label id={`${did}-l`} htmlFor={did}>{a.name}</label>
                  <button type="button" className="pb-why" aria-expanded={isOpen} aria-controls={`${did}-d`} onClick={() => setOpen(isOpen ? null : a.id)}>{isOpen ? "Close" : "What goes into it"}<span className="pb-sr">, {a.name}</span></button>
                </div>
                <div className="pb-slide">
                  <button type="button" aria-label={`Less ${a.name}`} aria-disabled={!v} onClick={() => { if (v) set(a.id, (n) => n - 1); }}>&minus;</button>
                  <div className={`pb-track${v > inc ? " is-over" : ""}`} style={{ "--f": v / max, "--i": inc / max } as CSSProperties}>
                    <input id={did} type="range" min={0} max={max} step={1} value={v} onChange={(e) => set(a.id, Number(e.target.value))} aria-valuetext={v ? `${am.text}${v > inc ? ". Adds to the total" : ""}` : "Not in the plan"} />
                    {inc < max && <i className="pb-tick" aria-hidden="true" />}
                  </div>
                  <button type="button" aria-label={`More ${a.name}`} aria-disabled={v === max} title={v < max && v + 1 > inc ? "Adds to the total" : undefined} onClick={() => { if (v < max) set(a.id, (n) => n + 1); }}>+</button>
                </div>
                <p className="pb-say">{v ? am.text : "Not in this plan"}</p>
                {a.kinds && v > 0 && (
                  <div className="pb-kinds" role="radiogroup" aria-label="Who gets the emails">
                    <span aria-hidden="true">Who gets them</span>
                    {a.kinds.map((k) => <label key={k.id} className={kind === k.id ? "is-on" : ""}><input type="radio" name={`${uid}-kind`} checked={kind === k.id} onChange={() => { change(); moved.current = a.id; setKind(k.id); }} />{k.name}</label>)}
                  </div>
                )}
                <div id={`${did}-d`} className="pb-depth" hidden={!isOpen}>
                  <ul>{a.depth.map((d) => <li key={d}>{d}</li>)}</ul>
                  <a className="pp-link" href={`${site}${a.href}`} target={call ? "_blank" : undefined} rel="noopener">See it in full<span className="pb-sr">: {a.name}</span></a>
                </div>
              </div>
            );
          })}
          {hidden.length > 0 && (
            <div className="pb-more">
              {more || call ? <><span>Add</span>{hidden.map((a) => <button key={a.id} type="button" aria-label={`Add ${a.name}`} onClick={() => add(a.id)}>{a.name}</button>)}</>
                : <button type="button" onClick={(e) => { const box = e.currentTarget.parentElement; setMore(true); requestAnimationFrame(() => box?.querySelector("button")?.focus()); }}>Add something else</button>}
            </div>
          )}
        </div>

        <aside className="pb-side" aria-label="Your plan">
          <div ref={rec} className="pb-rec">
            <div className="pb-total"><strong>{money(sum)}</strong><span>a month</span></div>
            {topSum > 0 && <p className="pb-plus">plus {money(topSum)} a month for tools, listed below</p>}
            <div className="pb-state">
              {empty ? <p>Every plan starts at {money(BASE)}. Move a bar to fill it.</p>
                : left > 0 ? <><p>{money(BASE)} is the least we take on, so the price holds. {ideas.length ? "Use the room for:" : "Move another bar up to use the room."}</p>
                    {ideas.length > 0 && <div className="pb-ideas">{ideas.map((i, n) => <span key={i.id}>{n > 0 && <em>or</em>}<button type="button" onClick={() => { set(i.id, i.level); requestAnimationFrame(() => document.getElementById(`${uid}-${i.id}`)?.focus({ preventScroll: true })); }}>{i.label}</button></span>)}</div>}</>
                : sum > BASE ? <p>That&apos;s more work than {money(BASE)} covers. <button type="button" onClick={() => { change(); setPlan(g.plan); setKind("broad"); setExtra([]); requestAnimationFrame(() => document.getElementById(`${uid}-${g.show[0]}`)?.focus({ preventScroll: true })); }}>Back to {money(BASE)}</button></p>
                : <p className="is-ink">Month to month. Cancel any time.</p>}
            </div>

            <dl className="pb-lines">
              {show.filter((a) => plan[a.id]).map((a) => { const r = row(a.id, plan[a.id], kind); return <div key={a.id}><dt>{r.name}</dt><dd>{r.n}</dd></div>; })}
            </dl>
            <button type="button" className="pp-btn pb-go" aria-disabled={empty} onClick={() => { if (!empty) setSending(true); }}>{call ? "Save this plan" : "Book a call with this plan"}</button>
            {!call && <p className="pb-who">Nothing is charged. 15 minutes on video with Taha, our founder.</p>}
            <p className="pb-links"><button type="button" onClick={copy}>{copied || "Copy a link to this plan"}</button>{!call && <a href={`${site}/free-build/`}>Or get one piece made free first</a>}</p>
            <p className="pb-every">Always included</p>
            <ul className="pb-always">{ALWAYS.map((x) => <li key={x.id}>{x.name}</li>)}</ul>
            {tops.length > 0 && <div className="pb-top"><p id={`${uid}-top`}>Tools, on top of the plan</p><dl aria-labelledby={`${uid}-top`}>
              {tops.map((x) => <div key={x.name}><dt>{x.name}</dt><dd>{money(x.monthly)} a month</dd></div>)}
              {k > 0 && <div><dt>{dom.n} new sending domains</dt><dd>{money(dom.once)} once</dd></div>}
            </dl></div>}
          </div>
          {!call && plan.email > 0 && <figure className="pb-said"><blockquote>&ldquo;Over 100 opportunities in December alone.&rdquo;</blockquote><figcaption>Martijn Versteeg, Group Effort, on our email outreach. <a className="pp-link" href={`${site}/#results-section`}>See the campaigns</a></figcaption></figure>}
        </aside>
      </div>

      <div className={`pb-dock${docked ? "" : " is-away"}`}><p aria-hidden="true"><b>{money(sum)}</b> a month{topSum > 0 && <small>plus {money(topSum)} for tools</small>}</p><button type="button" tabIndex={-1} aria-hidden="true" className="pp-btn is-small" onClick={() => { if (!empty) setSending(true); }}>{call ? "Save" : "Book a call"}</button></div>

      {sending && <SendPlan site={site} call={call} goal={goal} plan={plan} kind={kind} form={form} setForm={setForm} company={who.company || look?.company || ""} slug={who.slug} sent={sent} onSent={() => setSent(true)} onClose={() => setSending(false)} />}
      {!call && <ExitAsk off={sent || sending || reading || !!look || !!held} site={site} onDone={apply} />}
    </div>
  );
}
