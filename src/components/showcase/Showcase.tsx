"use client";
/**
 * The free build showcase (Taha S23: "a graphic, animated, Explee-like showcase that can be plugged into the real flow").
 * One long white table. The visitor types the address straight onto the first sheet; every finding is the next sheet and the camera moves to it.
 * Plan and reasons: docs/showcase/DESIGN-PLAN.md. The engine: engine.ts. The words: words.ts. The way out: send.ts.
 */
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { readFreeBuild, typedAsNote, type BuildId } from "@/lib/free-build";
import { reduced } from "@/components/lab/kit/kit";
import { isKind } from "./adapt";
import { Gone, Offline, Unread, forget, keep, kept, playsSamples, readAddress, readRun, sampleName, startRun, warm, type Kept } from "./engine";
import { dataOf, type CompanyData, type Kind, type NamedData, type QuestionData, type Run, type SkeletonData } from "./types";
import { HAND, KIND, NEXT, START, STOPS, AHEAD, type HandWhy } from "./words";
import Company from "./stops/Company";
import Question from "./stops/Question";
import Named, { others, verdict } from "./stops/Named";
import Build from "./stops/Build";
import Skeleton from "./stops/Skeleton";
import SendIt, { EMPTY } from "./stops/SendIt";
import Shelf from "./Shelf";
import Count from "./Count";
import Today from "./Today";
import ExitCard from "./ExitCard";
import "@/components/lab/kit/kit.css";
import "./showcase.css";

const SLOW = 25e3, STEP_LIMIT = 90e3, RUN_LIMIT = 170e3, READ_EVERY = 1200;
const CLOSED = ["unreadable", "not_served", "limit"] as const, STEPS = ["company", "question", "named", "build", "skeleton"] as const;
const why = (r: Run) => (r.limit === "hour" ? "hour" : r.state) as HandWhy;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const plain = (s?: string) => (s ?? "").trim().replace(/[.!?\s]+$/, "");

export default function Showcase({ page = "/free-build/" }: { page?: string }) {
  const [typed, setTyped] = useState(""), [bad, setBad] = useState("");
  const [run, setRun] = useState<Run | null>(null), [at, setAt] = useState(0), [far, setFar] = useState(0);
  const [hand, setHand] = useState<HandWhy | null>(null), [busy, setBusy] = useState(false), [offline, setOffline] = useState(false);
  const [mine, setMine] = useState<Kind | null>(null), [fixed, setFixed] = useState(""), [ownQ, setOwnQ] = useState(""), [carried, setCarried] = useState("");
  const [sent, setSent] = useState<"" | "sent" | "preview">(""), [back, setBack] = useState<Kept | null>(null), [ready, setReady] = useState(false);
  const [follow, setFollow] = useState(true), [slow, setSlow] = useState(false), [gaveUp, setGaveUp] = useState<string[]>([]);
  /** What they typed in the last sheet lives here, so that no change of state can lose it. */
  const [fields, setFields] = useState(EMPTY), [made, setMade] = useState<Kind | null>(null);
  const token = useRef(0), top = useRef<HTMLDivElement>(null), head = useRef<HTMLHeadingElement>(null), box = useRef<HTMLInputElement>(null), scrolled = useRef(0);

  const host = run?.host || "", started = !!run || !!hand;
  const company = dataOf<CompanyData>(run, "company"), question = dataOf<QuestionData>(run, "question"), named = dataOf<NamedData>(run, "named"), skeleton = dataOf<SkeletonData>(run, "skeleton");
  const picked: Kind | null = made ?? mine ?? (isKind(run?.pick?.build) ? run!.pick!.build as Kind : null);
  const ours = isKind(run?.pick?.build) ? run!.pick!.build as Kind : null;
  const name = run?.company || host;
  const over = run?.state === "done";
  /** Is there something to see at this stop, or has the engine (or the clock) closed it? */
  const open = useCallback((i: number) => {
    if (!run) return false;
    const key = STEPS[i];
    if (!key) return true;
    const s = dataOf(run, key).state;
    return s === "done" || s === "skipped" || over || gaveUp.includes(key);
  }, [run, over, gaveUp]);

  /* ------------------------------------------------ starting, reading, giving up */
  const begin = useCallback(async (site: string) => {
    const my = ++token.current;
    setBusy(true); setHand(null); setAt(0); setFar(0); setSent(""); setFixed(""); setOwnQ(""); setFollow(true); setGaveUp([]); setBack(null); setOffline(false); setMade(null); setSlow(false);
    setRun({ id: "", host: site, state: "running", steps: [] });
    setTimeout(() => head.current?.focus({ preventScroll: true }), 60);
    try {
      // One stumble of the connection is not a reason to give up on somebody.
      const t0 = Date.now(), r = await startRun(site).catch(async (e) => { if (!(e instanceof Offline) || navigator.onLine === false || Date.now() - t0 > 4000) throw e; await new Promise((ok) => setTimeout(ok, 1500)); return startRun(site); });
      if (my !== token.current) return;
      if ((CLOSED as readonly string[]).includes(r.state)) { forget(); setHand(why(r)); setRun({ ...r, host: r.host || site }); return; }
      setRun(r);
      keep({ id: r.id, host: r.host, at: Date.now(), stop: 0 });
      try { sessionStorage.setItem("showcase-now", r.id); } catch { /* private window */ }
    } catch (e) {
      if (my !== token.current) return;
      if (e instanceof Unread) setHand("unreadable");
      else if (navigator.onLine === false) { setRun(null); setBad("You're offline. Your address is still here, try again when you're back."); }
      else { setRun({ id: "", host: site, state: "limit", steps: [] }); setHand("stuck"); }
    } finally { if (my === token.current) setBusy(false); }
  }, []);

  const resume = useCallback(async (k: Pick<Kept, "id" | "host" | "stop" | "build" | "fixed" | "ownQ">) => {
    const my = ++token.current;
    setBack(null); setHand(null); setBusy(true); setFollow(false);
    try {
      const r = await readRun(k.id);
      if (my !== token.current) return;
      if ((CLOSED as readonly string[]).includes(r.state)) { forget(); setTyped(r.host || k.host); setRun({ ...r, host: r.host || k.host }); setHand(why(r)); return; }
      if (k.fixed) setFixed(k.fixed); if (k.ownQ) setOwnQ(k.ownQ);
      setRun({ ...r, host: r.host || k.host }); setAt(Math.min(5, k.stop)); setFar(Math.min(5, k.stop)); setTyped(r.host || k.host);
      if (isKind(k.build)) setMine(k.build);
    } catch (e) {
      if (my !== token.current) return;
      if (e instanceof Gone) forget();
      setTyped(k.host); setBad(e instanceof Gone ? "" : "We couldn't fetch it just now. Press start and we look again.");
    } finally { if (my === token.current) setBusy(false); }
  }, []);

  /** Something about their company is on the table already: then no late failure takes it away. */
  const heardUs = useRef(false); heardUs.current = dataOf(run, "company").state === "done";
  // Read the run until it is finished. An answer for a run that was replaced is dropped.
  const id = run?.id, going = run?.state === "running" && !!id && !hand;
  useEffect(() => {
    if (!going || !id) return;
    const my = token.current, since = Date.now(); let t: ReturnType<typeof setTimeout>, miss = 0, dead = false;
    const tick = async () => {
      if (Date.now() - since > 600e3) { setGaveUp([...STEPS].slice(1)); return; }
      let wait = READ_EVERY;
      try {
        const r = await readRun(id);
        if (dead || my !== token.current) return;
        miss = 0; setOffline(false);
        if ((CLOSED as readonly string[]).includes(r.state)) { forget(); setHand(why(r)); return; }
        setRun((old) => ({ ...r, id, host: r.host || old?.host || "" }));
        if (r.state === "done") return;
      } catch (e) {
        if (dead || my !== token.current) return;
        if (e instanceof Gone) { forget(); setGaveUp([...STEPS].slice(1)); if (!heardUs.current) setHand("stuck"); return; }
        if (e instanceof Offline && ++miss > 1) setOffline(true);
        wait = Math.min(8000, READ_EVERY * (miss + 1));
      }
      t = setTimeout(tick, wait);
    };
    t = setTimeout(tick, 400);
    return () => { dead = true; clearTimeout(t); };
  }, [going, id]);

  // The clock of the step that is working: a kind line after 25 seconds, and after the limit the table goes on without it.
  const working = going ? STEPS.find((k) => { const st = dataOf(run, k).state; return st !== "done" && st !== "skipped" && !gaveUp.includes(k); }) ?? "" : "";
  useEffect(() => {
    setSlow(false);
    if (busy && !run?.id) { const a = setTimeout(() => setSlow(true), 12e3); return () => clearTimeout(a); }
    if (!going || !working) return;
    const a = setTimeout(() => setSlow(true), SLOW), b = setTimeout(() => { if (working === "company") setHand("stuck"); else setGaveUp((g) => [...g, working]); }, STEP_LIMIT);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [going, working, busy, run?.id]);
  const began = run?.id;
  useEffect(() => { if (!going || !began) return; const t = setTimeout(() => setGaveUp([...STEPS].slice(1)), RUN_LIMIT); return () => clearTimeout(t); }, [going, began]);

  /* ------------------------------------------------ arriving: a chosen build, a typed question, a run from before */
  useEffect(() => {
    const v = readFreeBuild(window.location.search, window.location.hash, (window as { __fbTyped?: string }).__fbTyped);
    if (isKind(v.id)) setMine(v.id);
    if (v.typed) setCarried(typedAsNote(v.id, v.typed));
    let site = "";
    try { site = sessionStorage.getItem("fb-site") || ""; if (site) sessionStorage.removeItem("fb-site"); } catch { /* none */ }
    if (site) setTyped(site.slice(0, 200));
    const q = new URLSearchParams(window.location.search).get("run"), k = kept();
    let now = ""; try { now = sessionStorage.getItem("showcase-now") || ""; } catch { /* none */ }
    if (q && /^[\w-]{6,80}$/.test(q)) void resume({ id: q, host: "", stop: 0 });
    else if (k && !k.sent && k.id === now && !(site && readAddress(site).ok && (readAddress(site) as { host?: string }).host !== k.host)) void resume(k);
    else if (k && !k.sent && !sampleName()?.match(/unread|served|limit/)) setBack(k);
    warm();
    setReady(true);
    if (window.matchMedia("(hover:hover) and (pointer:fine)").matches && !k && window.scrollY < 40) box.current?.focus({ preventScroll: true });
  }, [resume]);
  useEffect(() => { if (run?.id && !hand) { const k = kept(); keep({ id: run.id, host: run.host, company: run.company, at: k?.id === run.id ? k.at : Date.now(), stop: at, build: mine ?? undefined, sent: !!sent, fixed, ownQ }); } }, [run?.id, run?.host, run?.company, at, mine, sent, hand, fixed, ownQ]);

  /* ------------------------------------------------ the camera */
  // The photo on the last sheet is fetched while they read the names, so that it is there when they arrive.
  useEffect(() => { if (at === 2) new Image().src = "/images/taha-headshot.jpg"; }, [at]);
  const live = useRef(""); live.current = hand ? "" : run?.id ?? "";
  const go = useCallback((to: number, how: "press" | "follow" | "back" = "press") => {
    setAt(to); setFar((f) => Math.max(f, to));
    const url = window.location.pathname + window.location.search;
    if (how === "press") { setFollow(false); window.history.pushState({ stop: to, run: live.current }, "", url); }
    else if (how === "follow") window.history.replaceState({ stop: to, run: live.current }, "", url);
    const el = top.current, y = el ? el.getBoundingClientRect().top : 0;
    if (el && (y < -8 || y > 220)) window.scrollTo({ top: window.scrollY + y - 84, behavior: reduced() ? "auto" : "smooth" });
    if (how !== "follow") setTimeout(() => head.current?.focus({ preventScroll: true }), 60);
  }, []);
  useEffect(() => {
    const onPop = (e: PopStateEvent) => { const s = e.state as { stop?: number; run?: string } | null, to = s?.run && s.run === live.current && typeof s.stop === "number" ? s.stop : 0; setFollow(false); setAt(to); setFar((f) => Math.max(f, to)); };
    const onScroll = () => { scrolled.current = Date.now(); };
    window.addEventListener("popstate", onPop); window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("popstate", onPop); window.removeEventListener("scroll", onScroll); };
  }, []);
  // It follows the work by itself up to the names, only after there was time to read, and never while somebody has scrolled down a sheet.
  const seen = open(at);
  const words = at === 0 ? 14 + (company.data.quotes ?? []).reduce((n, q) => n + q.text.split(" ").length, 0) : 16;
  useEffect(() => {
    if (!follow || !going && !over || hand || !run || at > 1 || !seen || reduced()) return;
    let t: ReturnType<typeof setTimeout>;
    const move = () => {
      const y = top.current?.getBoundingClientRect().top ?? 0;
      const on = document.activeElement; // a control on the sheet has the focus: they are using it
      if (document.hidden || Date.now() - scrolled.current < 2500 || y < -60 || on?.closest(".sc-spot")) { t = setTimeout(move, 1200); return; }
      go(at + 1, "follow");
    };
    t = setTimeout(move, Math.max(5200, words * 300));
    return () => clearTimeout(t);
  }, [follow, going, over, hand, run === null, at, seen, words, go]); // eslint-disable-line react-hooks/exhaustive-deps

  // On a phone the row of six is wider than the screen: keep the current one in sight.
  const row = useRef<HTMLElement>(null);
  useEffect(() => { const el = row.current, b = el?.querySelector<HTMLElement>("[aria-current]"); if (el && b) el.scrollTo({ left: b.offsetLeft - 20, behavior: reduced() ? "auto" : "smooth" }); }, [at]);

  /* ------------------------------------------------ the words above the table */
  const v = verdict(named.data, name);
  const nameOf = KIND[picked ?? "article"];
  const titles: ReactNode[] = [
    !open(0) ? <>Reading {host}.</> : fixed ? <>You sell {plain(fixed)}.</> : company.data.sells ? <>You sell {plain(company.data.sells)}{company.data.buyers ? <> to {plain(company.data.buyers)}</> : null}.</> : company.headline ? `${plain(company.headline)}.` : <>Here&rsquo;s what we read on {host}.</>,
    !open(1) ? "Working out what your buyer asks." : question.data.asker ? <>{cap(plain(question.data.asker))} might ask AI this.</> : <>Here&rsquo;s what your buyer might ask AI.</>,
    !open(2) ? "Asking them the same question." : v.kind === "none" ? "We didn't get an answer this time." : v.kind === "nobody" ? "Nobody came up." : v.kind === "in" && v.all && v.today ? `All ${["", "one", "two", "three", "four", "five"][v.said.length] ?? v.said.length} named you today.` : v.today ? "Here's who they named today." : <>Here&rsquo;s who they named on {v.date}.</>,
    !picked ? (open(3) ? "What should we make first?" : "Picking the first thing to make.") : <>{picked !== ours ? "Then we make this first:" : <>We&rsquo;d make this first:</>}<br />{picked === "ai" && v.kind === "out" ? <>an article on that question.</> : `${nameOf.a}.`}</>,
    open(4) && picked && !skeleton.data[picked] ? "This one starts with a person." : "Here's the start of yours.",
    sent ? "Got it. The team is on it." : "Where should we send it?",
  ];
  const heard = (named.data.assistants ?? []).length;
  const h = hand ? HAND[hand] : null;
  const title = !started ? START.title : h ? (sent ? titles[5] : h.title(host)) : titles[at];
  const status = offline ? "Your connection dropped. We carry on when it's back."
    : !run ? "" : slow && !open(at) ? (at === 0 ? "This site takes a little longer to read." : "This one takes a little longer. You can go on, it stays here.")
    : at === 0 ? (open(0) ? (company.data.pages_read ? `Read ${company.data.pages_read} ${company.data.pages_read === 1 ? "page" : "pages"} of ${host}` : "") : `Opening ${host}`)
    : at === 1 ? (open(1) ? "" : "Reading who you sell to")
    : at === 2 && !open(2) ? (heard ? `${heard} of ${Math.max(4, heard)} ${heard === 1 ? "has" : "have"} answered` : "Waiting for their answers") : "";

  const [rerun, setRerun] = useState(false);
  // The first line of their article: the companies that really came up in half the answers or more.
  const half = Math.max(2, v.said.length / 2), mineBy = v.kind === "in" ? named.data.you?.by ?? v.said.filter((a) => a.you).length : 0;
  const rest = open(2) && v.today && v.said.length > 1 ? others(named.data, v.said, name, host).filter((t) => t.by >= half) : [];
  // Named often themselves: they stand where the count puts them. Named, but in fewer answers: no such line, it would leave them out.
  const often = v.kind === "in" ? (mineBy >= half ? [...rest.slice(0, 3).filter((t) => t.by > mineBy).map((t) => t.name), name, ...rest.slice(0, 3).filter((t) => t.by <= mineBy).map((t) => t.name)] : []) : v.kind === "out" ? rest.slice(0, 4).map((t) => t.name) : [];
  const lead = often.length > 1 && !ownQ && !fixed ? `Ask ${v.said.map((a) => a.name).join(", ").replace(/, ([^,]*)$/, " and $1")}, and ${v.said.length === 2 ? "both" : "at least two of them"} name ${often.join(", ").replace(/, ([^,]*)$/, " and $1")}.` : "";
  /** Corrected, and the engine could not look again: the honest way on is the last sheet. The row on top still opens the others. */
  const skip = !!fixed && !rerun && at === 0;
  const note = useMemo(() => [
    run?.id ? `Showcase: ${run.id}` : "", host ? `Site read: ${host}` : "", picked ? `Build: ${KIND[picked].name}${ours && picked !== ours ? ` (we had picked ${KIND[ours].name})` : ""}` : "",
    fixed ? `They corrected what they sell: ${fixed}` : "", ownQ ? `The question in their words: ${ownQ}` : question.data.question ? `Question shown: ${question.data.question}` : "",
    v.line ? `Shown: ${v.line}` : "", carried, hand ? `No live look: ${hand}` : "",
  ], [run?.id, host, picked, ours, fixed, ownQ, question.data.question, v.line, carried, hand]);

  // For a screen reader: the finding itself, once, when it is there.
  const [say, setSay] = useState("");
  useEffect(() => { if (!started) { setSay(""); return; } const t = setTimeout(() => setSay(seen || h ? `${head.current?.innerText ?? ""} ${at === 2 && seen ? v.line : ""} ${!h && at < 5 ? `Next: ${NEXT[at]}.` : ""}` : ""), 400); return () => clearTimeout(t); }, [started, seen, at, hand, sent, v.line]); // eslint-disable-line react-hooks/exhaustive-deps

  const submit = (raw: string) => {
    const a = readAddress(raw);
    if (!a.ok) { setBad(START[a.why]); box.current?.focus(); return; }
    setBad(""); setTyped(a.host);
    top.current?.scrollIntoView({ block: "nearest" });
    void begin(a.host);
  };
  // They corrected what they sell: look again from their words, when the engine can. When it cannot, the sheets stay and say so.
  const again = async (says: string) => {
    const my = token.current; setRerun(false);
    const r = await startRun(host, says).catch(() => null);
    if (!r?.said || !r.id || my !== token.current) return;
    token.current++; setRerun(true); setOwnQ(""); setMine(null); setGaveUp([]); setFar(0); setRun(r);
  };
  const restart = () => { token.current++; const u = new URL(window.location.href); if (u.searchParams.has("run")) { u.searchParams.delete("run"); window.history.replaceState(null, "", u.pathname + u.search); } setMade(null); setFixed(""); setOwnQ(""); setCarried(""); setRerun(false); setGaveUp([]); setRun(null); setHand(null); setAt(0); setFar(0); setSent(""); setBad(""); setMine(null); forget(); setTimeout(() => box.current?.focus(), 80); };

  const form = <SendIt f={fields} setF={setFields} host={hand === "unreadable" && readAddress(typed).ok ? typed.trim() : host} name={name} hand={hand} build={(picked ?? "any") as BuildId} onBuild={(b) => setMine(b)} note={note} page={page} sent={sent}
    onSent={(s) => { setMade(picked); setSent(s); setTimeout(() => { window.scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" }); head.current?.focus({ preventScroll: true }); }, 60); }} table={{ today: open(2) && (v.kind === "in" || v.kind === "out") ? <Today data={named.data} name={name} host={host} rows={3} /> : null, line: v.line, piece: picked ? KIND[picked].name : "", title: skeletonTitle(skeleton.data, picked) }} again={restart} />;

  const pieces: ReactNode[] = [
    <Company key="c" typed={typed} onType={(t) => { setTyped(t); if (bad) setBad(""); }} onStart={submit} bad={bad} box={box} started={!!run} busy={busy} host={host} step={company} open={open(0)} fixed={fixed} onFix={(t) => { setFixed(t); void again(t); }} onSkip={() => go(5)} onAgain={rerun} onOther={submit} onNone={() => { setRun({ id: "", host: "", state: "limit", steps: [] }); setHand("none"); }} back={ready ? back : null} onBack={(k) => void resume(k)} onForget={() => { forget(); setBack(null); }} />,
    <Question key="q" step={question} open={open(1)} show={at >= 1} own={ownQ} onOwn={setOwnQ} />,
    <Named key="n" step={named} open={open(2)} show={at >= 2} name={name} host={host} question={question.data.question} />,
    <Build key="b" picked={picked} ours={ours} locked={!!sent} onPick={setMine} />,
    <Skeleton key="s" lead={lead} had={v.kind === "in" && !!v.all} today={open(2) ? <Today data={named.data} name={name} host={host} /> : null} kind={picked ?? "article"} data={skeleton.data} open={open(4)} name={name} host={host} />,
    form,
  ];

  return (
    <div className={`k sc ${started ? "is-on" : ""} ${over ? "is-over" : ""}`} data-stop={h ? "hand" : at} data-ready={ready ? "" : undefined}>
      <div className="sc-top" ref={top}>
        {run && !h && (
          <nav ref={row} className="sc-row" aria-label="What's on the table">
            <ol>{STOPS.map((s, i) => {
              const can = i <= far || open(i) && i < 5;
              return <li key={s}><button type="button" disabled={!can} aria-current={i === at ? "step" : undefined} onClick={() => go(i)}>{s}</button></li>;
            })}</ol>
          </nav>
        )}
        <h1 ref={head} tabIndex={-1} className={`sc-h ${at === 0 && !h && (company.data.sells ?? "").length + (company.data.buyers ?? "").length > 62 ? "is-long" : ""}`}><span key={started ? `${h ? hand : at}${seen}${sent}${picked ?? ""}` : "start"} className={started ? "k-swap" : ""}>{title}</span></h1>
        {(!started || h && !sent) && <p className="sc-line">{h ? h.line : START.line}</p>}
        {at === 3 && !h && <p className="sc-line is-wide k-swap" key={`${picked}`}>{picked && ours && picked !== ours ? KIND[picked].line : (v.kind === "none" && open(2) ? picked && KIND[picked].line : run?.pick?.reason) || (open(3) ? "You know your buyers best, so pick the one you'd use first." : "You can already look at what each one is.")}</p>}
      </div>

      {h ? <div className="sc-one"><div className="sc-red" aria-hidden="true" />{hand === "unreadable" && !sent ? <Company key="again" typed={typed} onType={setTyped} onStart={submit} bad={bad} box={box} started={false} busy={busy} host={host} step={company} open={false} fixed="" onFix={setFixed} onOther={submit} back={null} short /> : null}{form}{!sent && <p className="sc-again"><button type="button" className="k-link" onClick={restart}>{hand === "none" ? "I do have a website" : "Try another website"}</button></p>}</div>
        : <Table onUse={() => setFollow(false)} at={at} far={far} wide={started} spots={pieces} hide={at === 2 && open(2) && v.kind !== "in" && v.kind !== "none"} />}

      {run && !h && at < 5 && (
        <div className="sc-dock">
          <div className="sc-dock-in">
            <p className={status ? "" : "is-name"}>{status || name}{slow && at === 0 && !open(0) && <> <button type="button" className="k-link" onClick={() => setHand("stuck")}>Leave my email instead</button></>}</p>
            {follow && at < 2 && seen && <span className="sc-moving">Moving on by itself.</span>}{follow && at < 2 && seen && <button type="button" className="sc-stay" onClick={() => setFollow(false)}>Stay here</button>}
            <button type="button" className={`k-btn ${at === 2 && !open(2) ? "is-line" : ""}`} data-next="" disabled={at === 0 && !open(0)} onClick={() => { if (at === 3 && !picked && open(3)) setMine("article"); go(skip ? 5 : at + 1); }}>{skip ? "Finish it with my words" : NEXT[at]}</button>
          </div>
        </div>
      )}
      <p className="sr-only" role="status">{say}{offline ? " Your connection dropped." : ""}</p>
      {playsSamples() && <p className="sc-note">Preview: this plays a saved look at one company, whatever you type.</p>}
      {run && !h && at === 5 && !sent && <p className="sc-again"><button type="button" className="k-link" onClick={restart}>Look at another website</button></p>}
      {!started && <Shelf />}
      <ExitCard armed={!!run && !hand && !sent && far >= 2 && open(2)} host={host} note={note} build={(picked ?? "any") as BuildId} page={page} />
    </div>
  );
}

function skeletonTitle(d: SkeletonData, k: Kind | null) {
  if (!k) return "";
  return (k === "article" ? d.article?.title : k === "ai" ? d.ai?.title : k === "inbound" ? d.inbound?.title : k === "linkedin" ? d.linkedin?.lines?.[0] : d.outbound?.email?.subject ? `Email one: ${d.outbound.email.subject}` : "") || "";
}

/** The table. Every sheet lies on it from the start; only the one in front can be used. */
function Table({ at, far, spots, wide, hide, onUse }: { onUse: () => void; at: number; far: number; spots: ReactNode[]; wide: boolean; hide: boolean }) {
  const cur = useRef<HTMLDivElement>(null), [tall, setTall] = useState(0);
  useEffect(() => {
    const el = cur.current; if (!el) return;
    const ro = new ResizeObserver(() => setTall(el.offsetHeight)); ro.observe(el); setTall(el.offsetHeight);
    return () => ro.disconnect();
  }, [at]);
  return (
    <div className={`sc-table ${hide ? "no-red" : ""} ${wide ? "" : "is-start"}`} onClick={onUse} onInput={onUse} style={{ "--at": at, "--tall": tall ? `${tall}px` : undefined } as React.CSSProperties}>
      <div className="sc-red" aria-hidden="true" />
      <div className="sc-track">
        {spots.map((s, i) => (
          <div key={i} ref={i === at ? cur : undefined} className={`sc-spot ${i === at ? "is-at" : ""}`} inert={i !== at}>
            {i <= far && (wide || i === 0) ? s : i === 1 && !wide ? <Count rows={4} play /> : <div className="sc-blank" aria-hidden="true"><b>{AHEAD[i]}</b></div>}
          </div>
        ))}
      </div>
    </div>
  );
}
