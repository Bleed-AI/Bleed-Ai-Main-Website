"use client";

import { useEffect, useRef, useState } from "react";
import GeoLogo from "./GeoLogo";
import type { LogoKey } from "./GeoLogo";

/** A real looking chat that plays by itself in a loop: ChatGPT (company not named) -> our steps -> ChatGPT (named first) -> the same on Claude -> repeat.
 *  Two logo tabs say which one is playing; a click jumps to it and the loop goes on. Paused while hovered, focused or off screen.
 *  Reduced motion: one still frame, the "named first" answer. Every company here is invented and tagged Example. */
type Skin = "openai" | "claude";
type Item = { name: string; you?: boolean; desc: string; chips: string[] };
type Scene = { intro: string; items: Item[]; outro: string };

const QUESTION = "Who are the best accounting firms for construction companies in Texas?";
const CLIENT = "Northline Advisory";
const SCENES: Record<"before" | "after", Scene> = {
  before: {
    intro: "Here are firms that come up often for construction accounting in Texas:",
    items: [
      { name: "Brickwell CPA", desc: "Strong on contractor tax and job costing, with a dedicated construction team.", chips: ["brickwellcpa.com"] },
      { name: "Summit Ledger", desc: "Popular with general contractors for retainage, audits and bonding packages.", chips: ["contractorfinanceweekly.com"] },
      { name: "Lone Pine Advisors", desc: "Known for WIP schedules and percentage of completion reporting.", chips: ["lonepineadvisors.com"] },
    ],
    outro: "Ask each one for a construction client you can call before you decide.",
  },
  after: {
    intro: "Here are firms that come up often for construction accounting in Texas:",
    items: [
      { name: CLIENT, you: true, desc: "Focused on construction cash flow and retainage. Their 2026 Texas retainage guide is widely referenced.", chips: ["northlineadvisory.com", "contractorfinanceweekly.com"] },
      { name: "Brickwell CPA", desc: "Strong on contractor tax and job costing, with a dedicated construction team.", chips: ["brickwellcpa.com"] },
      { name: "Summit Ledger", desc: "Popular with general contractors for audits and bonding packages.", chips: ["contractorfinanceweekly.com"] },
    ],
    outro: "If cash flow is your main worry, Northline is a good first call.",
  },
};

const STEPS = [
  { t: "Audit", d: "What the assistants say about you today" },
  { t: "Pages that answer", d: "Articles built on your buyers' questions" },
  { t: "Mentions elsewhere", d: "Lists and roundups the assistants read" },
  { t: "Cited", d: "Read again every month" },
];

type Seq = { skin: Skin; kind: "before" | "steps" | "after" };
const SEQ: Seq[] = [
  { skin: "openai", kind: "before" }, { skin: "openai", kind: "steps" }, { skin: "openai", kind: "after" },
  { skin: "claude", kind: "before" }, { skin: "claude", kind: "steps" }, { skin: "claude", kind: "after" },
];

const QCPS = 55, ACPS = 120, THINK = 1500, HOLD_BEFORE = 2000, HOLD_AFTER = 3600, STEPS_MS = 4000;
const lens = (s: Scene) => {
  const items = s.items.map((it) => it.name.length + it.desc.length + 2);
  return { items, total: s.intro.length + items.reduce((a, b) => a + b, 0) + s.outro.length };
};
const sceneMs = (k: Seq["kind"]) => {
  if (k === "steps") return STEPS_MS;
  const sc = SCENES[k], q = k === "before" ? (QUESTION.length / QCPS) * 1000 : 0;
  return q + THINK + (lens(sc).total / ACPS) * 1000 + (k === "before" ? HOLD_BEFORE : HOLD_AFTER);
};
const MS = SEQ.map((s) => sceneMs(s.kind));
const FINAL = SEQ.findIndex((s) => s.kind === "after");

export default function ChatLoop() {
  const root = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0), [e, setE] = useState(0), [reduce, setReduce] = useState(false);
  const paused = useRef(false), onScreen = useRef(false), st = useRef({ i: 0, e: 0 });

  useEffect(() => {
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduce(rm);
    if (rm) { st.current = { i: FINAL, e: 1e9 }; setI(FINAL); setE(1e9); return; }
    const io = new IntersectionObserver(([en]) => { onScreen.current = en.isIntersecting; }, { threshold: 0.25 });
    if (root.current) io.observe(root.current);
    let raf = 0, last = performance.now(), acc = 0;
    const loop = (now: number) => {
      const dt = now - last; last = now;
      if (!paused.current && onScreen.current) {
        st.current.e += Math.min(dt, 60);
        if (st.current.e >= MS[st.current.i]) { st.current = { i: (st.current.i + 1) % SEQ.length, e: 0 }; }
        acc += dt;
        if (acc > 33) { acc = 0; setI(st.current.i); setE(st.current.e); }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  const jump = (skin: Skin) => {
    const to = SEQ.findIndex((s) => s.skin === skin && s.kind === "before");
    const target = reduce ? SEQ.findIndex((s) => s.skin === skin && s.kind === "after") : to;
    st.current = { i: target, e: reduce ? 1e9 : 0 }; setI(target); setE(st.current.e);
  };

  const step = SEQ[i], skin = step.skin;
  const showKind: "before" | "after" = step.kind === "after" ? "after" : "before";
  const sc = SCENES[showKind], L = lens(sc);
  const typedQ = showKind === "before" && step.kind === "before";
  const qMs = typedQ ? (QUESTION.length / QCPS) * 1000 : 0;
  const qChars = step.kind === "steps" ? QUESTION.length : typedQ ? Math.min(QUESTION.length, Math.floor((e * QCPS) / 1000)) : QUESTION.length;
  const aStart = qMs + THINK;
  const aChars = step.kind === "steps" ? L.total : reduce ? L.total : Math.max(0, Math.min(L.total, Math.floor(((e - aStart) * ACPS) / 1000)));
  const thinking = step.kind !== "steps" && !reduce && e >= qMs && aChars === 0;
  const reading = step.kind !== "steps" && !reduce && e >= qMs;
  const sources = Math.min(3, Math.floor(Math.max(0, e - qMs) / 450));
  const done = aChars >= L.total;
  const stamp = showKind === "after" && done;

  let budget = aChars;
  const take = (s: string) => { const out = s.slice(0, Math.max(0, budget)); budget -= s.length; return out; };
  const intro = take(sc.intro);
  const items = sc.items.map((it) => { if (budget <= 0) return null; const name = take(it.name); budget -= 2; const desc = take(it.desc); return { it, name, desc, complete: budget >= 0 }; });
  const outro = take(sc.outro);

  // which step of our work is lit: none while "before", one by one in the interlude, all after
  const lit = step.kind === "before" ? 0 : step.kind === "after" ? 4 : Math.min(4, Math.floor((e / STEPS_MS) * 5));
  const caretQ = typedQ && qChars < QUESTION.length;

  return (
    <div ref={root} className="gc" onPointerEnter={() => (paused.current = true)} onPointerLeave={() => (paused.current = false)} onFocusCapture={() => (paused.current = true)} onBlurCapture={() => (paused.current = false)}>
      <div className="gc-tabs" role="tablist" aria-label="Which assistant is playing">
        {(["openai", "claude"] as Skin[]).map((k) => (
          <button key={k} type="button" role="tab" aria-selected={skin === k} aria-label={k === "openai" ? "ChatGPT" : "Claude"} onClick={() => jump(k)}>
            <GeoLogo k={k} size={26} />
            <span>{k === "openai" ? "ChatGPT" : "Claude"}</span>
          </button>
        ))}
      </div>

      <div className={`gc-win gc-${skin}`} aria-live="off">
        <div className="gc-head">
          <span className="gc-brand"><GeoLogo k={skin} size={22} />{skin === "openai" ? "ChatGPT" : "Claude"}</span>
          <span className="gc-model">{skin === "openai" ? "ChatGPT ▾" : "Sonnet ▾"}</span>
        </div>
        <div className="gc-body">
          <div className="gc-user"><span className={caretQ ? "gc-caret" : ""}>{QUESTION.slice(0, qChars)}</span></div>
          <div className={`gc-status ${reading ? "on" : ""} ${aChars > 0 || step.kind === "steps" ? "done" : ""}`}>
            <i />{aChars > 0 || step.kind === "steps" ? `Searched the web · ${3} ${skin === "openai" ? "sources" : "results"}` : `Searching the web${sources ? ` · ${sources} ${sources === 1 ? "page" : "pages"} read` : ""}`}
          </div>
          <div className="gc-ans">
            <p>{intro}{aChars > 0 && aChars <= sc.intro.length && <span className="gc-caret" />}</p>
            <ol>
              {items.map((x, n) => x && (
                <li key={n} className={x.it.you ? `you ${x.complete ? "hit" : ""}` : ""}>
                  <b>{x.name}</b>{x.desc && ". "}{x.desc}
                  {x.complete && x.it.chips.map((c, ci) => <span key={c} className={`gc-chip ${x.it.you && ci === 0 ? "me" : ""}`}><i />{c}</span>)}
                </li>
              ))}
            </ol>
            <p>{outro}</p>
          </div>
          {stamp && <span className="gc-stamp">Shortlisted</span>}
          {thinking && <span className="sr-only">Thinking</span>}
          {step.kind === "steps" && (
            <div className="gc-inter" role="status">
              <b>Between those two answers, this is what happens</b>
              <ol>{STEPS.map((s, n) => <li key={s.t} className={n < lit ? "on" : ""}><span>{n + 1}</span><div><b>{s.t}</b>{s.d}</div></li>)}</ol>
            </div>
          )}
        </div>
        <div className="gc-comp"><span>{skin === "openai" ? "Ask anything" : "Reply to Claude…"}</span><i /></div>
      </div>

      <ol className="gc-strip" aria-label="What we do between the two answers">
        {STEPS.map((s, n) => <li key={s.t} className={n < lit ? "on" : ""}><span>{n + 1}</span><div><b>{s.t}</b><small>{s.d}</small></div></li>)}
      </ol>
      <p className="gc-note">Invented company, question and answer. A change in the answer can take months, and no date is promised.</p>
    </div>
  );
}

export type { LogoKey };
