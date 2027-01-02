"use client";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import Calendar from "@/components/book/Calendar";
import "@/components/book/book.css";
import { FREE_BUILD_PAGE as C, readFreeBuild, REPLY_LINE } from "@/lib/free-build";
import { Tick } from "../kit";
import Pic, { Tile, type Answers } from "./pics";
import { cleanHost, fromBuild, guessCompany, isSite, KIND_TAP, siteFromMail, startById, STARTS, wantOf, type Q, type StartId } from "./starts";

// The free start form (Taha 2 January 2027, S105 and S106): pick and website, two or three questions that fit the pick, then who they are.
// It sends to the same webhook with the same fields as before (route "free_build"); the answers travel as readable lines in `note`, and `company` is new.
// Only bleedai.com sends. On a preview or a local address nothing leaves the page. No email goes out by itself: the fixed confirmation
// (campaign-master sprint-2027-01/free-start-confirmation-email.txt) waits for Taha, so the done screen does not promise one.
const WEBHOOK = "https://bleedai.app.n8n.cloud/webhook/bleedai-trial";
const LIVE_HOSTS = ["bleedai.com", "www.bleedai.com"];
const CAL = "https://calendly.com/bleedai/bleedai-start-your-services-or-a-2-week-free-trial?embed_domain=bleedai.com&embed_type=Inline&text_color=0e0e10&primary_color=c4161c&hide_gdpr_banner=1&hide_event_type_details=1";
const STEPS = ["Pick", "Tell us", "Send it"];
type Me = { website: string; name: string; company: string; email: string; more: string; hp: string };
type Raw = Record<string, { taps: string[]; own: string }>;

const answer = (r?: { taps: string[]; own: string }) => [...(r?.taps ?? []), (r?.own ?? "").trim()].filter(Boolean).join(", ");

export default function FreeForm({ pick, onPick, onSent }: { /** a button further down the page: back to the form, with another start or (id null) with the one they have */ pick: { id: StartId | null; n: number } | null; /** tells the page what is chosen, so every room under the form speaks about that */ onPick: (id: StartId) => void; onSent: () => void }) {
  const [id, setId] = useState<StartId>("outbound"), [chosen, setChosen] = useState(false), [still, setStill] = useState(false), round = useRef(0);
  const [step, setStep] = useState(0), [q, setQ] = useState(0), [raw, setRaw] = useState<Raw>({});
  const [me, setMe] = useState<Me>({ website: "", name: "", company: "", email: "", more: "", hp: "" });
  const [touched, setTouched] = useState(false), [state, setState] = useState<"form" | "sending" | "done">("form"), [failed, setFailed] = useState<"" | "no" | "slow">(""), [preview, setPreview] = useState(false), [article, setArticle] = useState(false);
  const [wide, setWide] = useState(true), [ready, setReady] = useState(false), box = useRef<HTMLFormElement>(null), head = useRef<HTMLHeadingElement>(null), moved = useRef(false), jump = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => { setWide(window.innerWidth >= 900); setReady(true); }, []); // not ready = Next is off, or a fast Enter would reload the page and lose the choice from the link
  // Opened from another page: the choice, the kind, the typed question and the website come along.
  useEffect(() => {
    const r = readFreeBuild(window.location.search, window.location.hash, (window as { __fbTyped?: string }).__fbTyped);
    let site = ""; try { site = (sessionStorage.getItem("fb-site") || "").slice(0, 200); sessionStorage.removeItem("fb-site"); } catch {}
    if (site) setMe((p) => (p.website ? p : { ...p, website: site }));
    if (r.id) {
      const s = fromBuild(r.id); setId(s); setChosen(true); setArticle(r.id === "article");
      const seed: Raw = {};
      if (r.kind) seed.kind = { taps: [KIND_TAP[r.kind]], own: "" };
      if (r.typed) { const k = s === "ai" ? "question" : s === "linkedin" ? "wrong" : s === "inbound" ? "asked" : s === "film" ? "about" : s === "outbound" ? "who" : ""; if (k) seed[k] = { taps: [], own: r.typed.slice(0, 300) }; }
      setRaw(seed);
      if (isSite(site)) { setStep(1); setQ(r.kind ? 1 : 0); }
    }
    if (r.typed && (!r.id || r.id === "any")) setMe((p) => ({ ...p, more: r.typed }));
    if (r.typed) { const u = new URL(window.location.href); u.hash = ""; for (const k of ["q", "note"]) u.searchParams.delete(k); window.history.replaceState(window.history.state, "", u.pathname + u.search); }
  }, []);
  // Until somebody picks, the picture goes round the starts once and comes to rest. The button that holds the page still holds this too.
  useEffect(() => { const hear = () => setStill(document.documentElement.dataset.still === "1"); hear(); window.addEventListener("rb-still", hear); return () => window.removeEventListener("rb-still", hear); }, []);
  useEffect(() => {
    if (chosen || step || me.website || still || round.current >= STARTS.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const k = STARTS.findIndex((s) => s.id === id), t = setTimeout(() => { round.current += 1; setId(STARTS[(k + 1) % STARTS.length].id); }, 7600);
    return () => clearTimeout(t);
  }, [id, chosen, step, me.website, still]);
  useEffect(() => { if (!pick) return; moved.current = true; if (!pick.id) return; setId(pick.id); setChosen(true); setStep(0); setQ(0); setArticle(false); }, [pick]);
  useEffect(() => () => clearTimeout(jump.current), []);

  const s = startById(id), cur: Q | undefined = s.qs[q], host = cleanHost(me.website);
  const a: Answers = Object.fromEntries(s.qs.map((x) => [x.k, answer(raw[x.k])]));
  const want = wantOf(s, a.kind, article), emailOk = /^\S+@\S+\.\S+$/.test(me.email.trim()), siteOk = isSite(me.website), offer = siteFromMail(me.website);
  const shown = chosen || step > 0, title = !shown ? "Pick one. We make it free." : a.kind === "A landing page" && id === "inbound" ? "Your free landing page." : s.title;
  useEffect(() => { if (shown) onPick(id); }, [shown, id, onPick]);

  // After every move the new question is at the top and has the focus.
  const settle = useCallback(() => requestAnimationFrame(() => {
    const el = box.current ?? head.current?.closest<HTMLElement>(".fs-done"); if (!el) return; const y = el.getBoundingClientRect().top;
    if (y < 0 || y > window.innerHeight * 0.6) window.scrollTo({ top: y + window.scrollY - 76, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    head.current?.focus({ preventScroll: true });
  }), []);
  useEffect(() => { if (moved.current) settle(); }, [step, q, settle, pick, state]);
  const to = (st: number, n = 0) => { clearTimeout(jump.current); moved.current = true; setTouched(false); setStep(st); setQ(n); };
  const next = () => { if (q < s.qs.length - 1) to(1, q + 1); else { setMe((p) => (p.company ? p : { ...p, company: guessCompany(p.website) })); to(2); } };
  const back = () => (step === 2 ? to(1, s.qs.length - 1) : q > 0 ? to(1, q - 1) : to(0));
  const tap = (x: Q, t: string) => {
    const r = raw[x.k] ?? { taps: [], own: "" }, has = r.taps.includes(t);
    setRaw((p) => ({ ...p, [x.k]: { own: x.many ? r.own : "", taps: x.many ? (has ? r.taps.filter((y) => y !== t) : [...r.taps, t]) : [t] } }));
    setTouched(false);
    if (!x.many) { clearTimeout(jump.current); jump.current = setTimeout(next, 520); } // long enough to see it land on the card
  };
  const set = (k: keyof Me) => (e: { target: { value: string } }) => setMe((p) => ({ ...p, [k]: e.target.value }));
  const wrong = (name: string) => { setTouched(true); box.current?.querySelector<HTMLInputElement>(`[name="${name}"]`)?.focus(); };

  const submit = async (e: FormEvent) => {
    e.preventDefault(); if (state === "sending") return;
    if (step === 0) { if (!shown) return wrong("want"); if (!siteOk) return wrong("website"); return to(1, raw.kind?.taps.length && s.qs[0].k === "kind" && !moved.current ? 1 : 0); }
    if (step === 1) { if (!cur || !a[cur.k]) return setTouched(true); clearTimeout(jump.current); return next(); }
    if (!me.name.trim()) return wrong("name"); if (!me.company.trim()) return wrong("company"); if (!emailOk) return wrong("email");
    if (me.hp) { moved.current = true; setState("done"); onSent(); return; }
    setFailed("");
    if (typeof navigator !== "undefined" && navigator.onLine === false) return setFailed("no"); // never a fake "done"
    setState("sending");
    const note = [`Free start: ${s.name}`, `Company: ${me.company.trim()}`, ...s.qs.filter((x) => a[x.k]).map((x) => `${x.note}: ${a[x.k]}`), me.more.trim() && `Also: ${me.more.trim()}`].filter(Boolean).join("\n").slice(0, 2400);
    if (LIVE_HOSTS.includes(window.location.hostname)) {
      try {
        const r = await fetch(WEBHOOK, { method: "POST", signal: AbortSignal.timeout(15000), headers: { "Content-Type": "application/json" }, body: JSON.stringify({ route: "free_build", mode: "free_build", name: me.name.trim(), email: me.email.trim(), website: me.website.trim(), company: me.company.trim(), build_wanted: want, note, selectionLabel: `Free build: ${want}`, source: "bleedai.com/free-build/" }) });
        if (!r.ok) throw new Error(`webhook ${r.status}`);
      } catch (x) { setState("form"); setFailed((x as Error)?.name === "TimeoutError" ? "slow" : "no"); return; }
    } else setPreview(true);
    moved.current = true; setState("done"); onSent();
  };

  const rows: [string, string | undefined, boolean?][] = [["Start", s.id === "inbound" && a.kind && a.kind !== "You choose" ? a.kind : s.tag], ["Site", siteOk ? host : ""], ...s.qs.filter((x) => x.k !== "kind").map((x) => [x.card, a[x.k], !!x.own] as [string, string, boolean]), ["For", [me.name.trim(), step === 2 || state === "done" ? me.company.trim() : ""].filter(Boolean).join(", "), true], ["Reply to", emailOk ? me.email.trim() : "", true]];
  const list = <dl>{rows.filter((r) => r[1]).map(([k, v, w]) => <div key={k} className={w ? "is-wide" : ""}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;

  if (state === "done") return (
    <div className="fs-done pp-in" role="status">
      <div className="fs-d1">
        <h1 className="pp-h1" ref={head} tabIndex={-1}>Got it, {me.name.trim().split(" ")[0] || "thank you"}.</h1>
        <ol className="fs-then"><li><i>1</i><p><b>We read {siteOk ? host : "your site"}</b>and everything you just told us.</p></li><li><i>2</i><p><b>{REPLY_LINE}</b>If it doesn’t fit, we say so.</p></li><li><i>3</i><p><b>{s.then[0]}</b>{s.then[1]}</p></li></ol>
        {preview && <p className="fs-alert">Preview site: nothing was sent. On bleedai.com this goes to the team.</p>}
      </div>
      <div className="fs-call">
        <h2>15 minutes with you makes it better.</h2>
        <p>You know things about your buyers that your website doesn’t say. Tell Taha, and they go in. Optional, and worth it.</p>
        <Calendar src={`${CAL}&${new URLSearchParams({ name: me.name.trim(), email: me.email.trim(), a1: `Free start: ${want}` }).toString().replace(/\+/g, "%20")}`} />
        <p className="fs-tiny"><a className="pp-link" href="/book-call/" data-direct="">Open the calendar on its own page</a></p>
      </div>
      <div className="fs-d2">
        <details className="fs-slip" open={wide}><summary>What you asked for<span><Tick s={16} />{preview ? "Ready" : "Sent"}</span></summary>{list}</details>
        <p className="fs-tiny">{C.doneNo}</p>
      </div>
    </div>
  );

  return (
    <div className="pp-in fs-top">
      <div className="fs-h"><h1 className="pp-h1">{title}</h1><p className="pp-sub">For companies of 2 to 25 people where this never gets done. One finished piece, before you pay us anything.</p></div>
      <form ref={box} onSubmit={submit} noValidate className="fs-form" aria-label="Your free start" id="form">
        <div className="fs-left">
          <noscript><p className="fs-alert">This form needs JavaScript. Write to contact@bleedai.com instead, a person reads it.</p></noscript>
          <ol className="fs-steps">{STEPS.map((x, k) => <li key={x} className={k < step ? "done" : k === step ? "on" : ""} aria-current={k === step ? "step" : undefined}><button type="button" disabled={k >= step} onClick={() => to(k)}>{x}</button><i><u style={{ transform: `scaleX(${k < step ? 1 : k > step ? 0 : step === 1 ? (q + 0.4) / s.qs.length : 0.4})` }} /></i></li>)}</ol>

          {step === 0 && <div className="fs-step" key="0">
            <h2 ref={head} tabIndex={-1} id="fs-pick">What should we make?</h2>
            <div className="fs-picks" role="radiogroup" aria-labelledby="fs-pick">{STARTS.map((x) => <label key={x.id} className={`${x.id === id ? "is-seen" : ""} ${shown && x.id === id ? "is-on" : ""}`}><input type="radio" name="want" value={x.id} checked={shown && x.id === id} onChange={() => { setId(x.id); setChosen(true); setArticle(false); setTouched(false); }} /><Tile id={x.id} on={shown && x.id === id} /><b>{x.tag}</b>{shown && x.id === id && <i aria-hidden="true"><Tick s={14} /></i>}</label>)}</div>
            <p className="fs-line" aria-live="polite">{s.line}</p>
            <div className="fs-go"><label>Your website<input name="website" value={me.website} onChange={set("website")} placeholder="yourcompany.com" inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} maxLength={200} aria-invalid={touched && shown && !siteOk} aria-describedby={touched && !siteOk ? "fs-e0" : undefined} /></label><button type="submit" className="pp-btn is-first" disabled={!ready}>Next</button></div>
            <p className="fs-err" id="fs-e0" role="alert">{!touched ? "" : !shown ? "Pick one first, or let us choose." : siteOk ? "" : offer ? <>That’s an email address. Is your website <button type="button" onClick={() => { setMe((p) => ({ ...p, website: offer, email: p.email || me.website.trim() })); setTouched(false); }}>{offer}</button>?</> : me.website.includes("@") ? "That’s an email address. Your website, like yourcompany.com" : "Your website, like yourcompany.com"}</p>
          </div>}

          {step === 1 && cur && <div className="fs-step" key={cur.k}>
            <h2 ref={head} tabIndex={-1} id="fs-ask">{cur.ask}</h2>
            <p className="fs-hint">{cur.hint ?? "One press."}</p>
            <div className="fs-taps" role="group" aria-labelledby="fs-ask">{cur.taps.map((t) => <button key={t} type="button" aria-pressed={!!raw[cur.k]?.taps.includes(t)} onClick={() => tap(cur, t)}>{t}</button>)}</div>
            {cur.own && <label className="fs-own"><span className="sr-only">In your own words</span><input name="own" value={raw[cur.k]?.own ?? ""} onChange={(e) => { const v = e.target.value; clearTimeout(jump.current); setRaw((p) => ({ ...p, [cur.k]: { taps: cur.many ? p[cur.k]?.taps ?? [] : [], own: v } })); }} placeholder={cur.own} maxLength={300} aria-invalid={touched && !a[cur.k]} aria-describedby={touched && !a[cur.k] ? "fs-e1" : undefined} /></label>}
            <p className="fs-err" id="fs-e1" role="alert">{touched && !a[cur.k] ? (cur.own ? "Press one, or type a few words." : "Press one.") : ""}</p>
            <div className="fs-nav"><button type="button" className="fs-back-b" onClick={back}>Back</button><button type="submit" className="pp-btn">Next</button></div>
          </div>}

          {step === 2 && <div className="fs-step" key="2">
            <h2 ref={head} tabIndex={-1}>Who is it for?</h2>
            <div className="fs-two"><label>Your name<input name="name" value={me.name} onChange={set("name")} autoComplete="name" maxLength={120} aria-invalid={touched && !me.name.trim()} aria-describedby={touched && !me.name.trim() ? "fs-e2" : undefined} /></label><label>Company<input name="company" value={me.company} onChange={set("company")} autoComplete="organization" maxLength={160} aria-invalid={touched && !me.company.trim()} aria-describedby={touched && !me.company.trim() ? "fs-e2" : undefined} /></label></div>
            <label>Work email<input name="email" type="email" value={me.email} onChange={set("email")} autoComplete="email" maxLength={200} aria-invalid={touched && !emailOk} aria-describedby={touched && !emailOk ? "fs-e2" : undefined} /></label>
            <label>Anything else? <em>Optional</em><textarea name="more" value={me.more} onChange={set("more")} maxLength={900} rows={2} /></label>
            <input type="text" tabIndex={-1} autoComplete="off" value={me.hp} onChange={set("hp")} className="hidden" aria-hidden="true" />
            <p className="fs-err" id="fs-e2" role="alert">{touched ? [!me.name.trim() && "Your name, please.", !me.company.trim() && "Your company, please.", !emailOk && "An email we can reply to."].filter(Boolean).join(" ") : ""}</p>
            {failed && <p role="alert" className="fs-alert">{failed === "slow" ? "No answer after 15 seconds, so we can’t tell if it reached us. Press send again, twice does no harm, or" : "That didn’t reach us. Check your connection and press send again, or"}{" "}<a href="/book-call/">book 15 minutes with Taha</a>. Everything you typed is still here.</p>}
            <div className="fs-nav"><button type="button" className="fs-back-b" onClick={back}>Back</button><button type="submit" className="pp-btn" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Send my request"}</button></div>
            <p className="fs-tiny">No card. {C.privacy} <a className="pp-link" href="/privacy-policy/">Privacy policy</a></p>
          </div>}
        </div>
        <div className={`fs-right s${step}`}>
          <div className={`fs-stage is-${id}`}><div key={id} className="fs-stage-in"><Pic id={id} a={a} host={siteOk ? host : ""} /></div></div>
          {step === 0 && <p className="fs-usual" style={{ visibility: id === "outbound" ? "visible" : "hidden" }}>{STARTS[0].plus}</p>}
          {step > 0 && <div className="fs-slip" role="group" aria-label="Your request so far"><p className="fs-slip-h"><b>Your request</b><span>Nothing is sent yet</span></p>{list}</div>}
        </div>
      </form>
    </div>
  );
}
