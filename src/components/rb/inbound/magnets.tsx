"use client";
import { useMemo, useRef, useState } from "react";
import { START } from "../offers";
import { App, at, Cross, Ex, Face, Head, Quiet, Room, Tabs, Tick, useLoop } from "../kit";

/* ================================================================== the one that works: a homepage check, all of it in the browser */
const EMPTY = ["innovative", "innovation", "solutions", "solution", "leading", "leader", "world-class", "world class", "best-in-class", "cutting-edge", "cutting edge", "state-of-the-art", "next-generation", "next-level", "end-to-end", "full-service", "one-stop", "turnkey", "seamless", "seamlessly", "robust", "scalable", "comprehensive", "holistic", "synergy", "excellence", "passionate", "committed", "dedicated", "trusted", "tailored", "bespoke", "customized", "empower", "empowering", "transform", "transforming", "leverage", "unlock", "elevate", "streamline", "optimize", "strategic", "dynamic", "premier", "top-notch", "high-quality", "quality", "unique", "unparalleled", "revolutionary", "revolutionize", "game-changing", "game changer", "value-added", "results-driven", "client-focused", "customer-centric", "welcome to", "provider of", "partner", "wide range", "of all sizes", "every size", "every industry", "your needs", "customer satisfaction"];
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const RE_EMPTY = new RegExp(`(?<![\\w-])(?:${[...EMPTY].sort((a, b) => b.length - a.length).map(esc).join("|")})(?![\\w-])`, "gi");
const RE_EXACT = /(?<![\w<])(?:[$€£]\s?)?\d[\d,.]*\s?(?:%|am\b|pm\b|k\b|hours?\b|minutes?\b|days?\b|weeks?\b|miles?\b|people\b|years?\b)?(?![\w>])|\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|today|tomorrow|tonight|overnight)\b/gi;
const RE_FOR = /\bfor (?!(?:business(?:es)? of (?:all|every)|companies of (?:all|every)|every|all|any|everyone|your|you|our|over|more|the\b|a free|free|\d))(?:[\w’'-]+ ?){1,5}/gi;
const RE_HELP = /\bhelp(?:ing|s)? (?!you\b|your\b|our\b|all\b|any)(?:[\w’'-]+ ){1,4}?(?:teams|companies|firms|agencies|founders|owners|shops|clinics|builders|makers|schools|hospitals|restaurants|warehouses|stores)\b/gi;
const RE_ASK = /\b(?:book|get|see|try|call|start|send|ask|check|download|pick|talk to|tell us|find out|show me)\b/i;
type Span = { a: number; b: number; k: "bad" | "good" };
export function readPage(text: string) {
  const t = text.trim(), words = t ? t.split(/\s+/).length : 0;
  const spans: Span[] = [];
  const add = (re: RegExp, k: Span["k"]) => { let n = 0; for (const m of text.matchAll(re)) { const a = m.index!, b = a + m[0].trimEnd().length; if (b > a && !spans.some((s) => a < s.b && b > s.a)) { spans.push({ a, b, k }); n++; } } return n; };
  const empty = add(RE_EMPTY, "bad"), who = add(RE_FOR, "good") + add(RE_HELP, "good"), exact = add(RE_EXACT, "good");
  const you = (t.match(/\b(?:you|your|yours|you’re|you're)\b/gi) || []).length, we = (t.match(/\b(?:we|our|us|we’re|we're)\b/gi) || []).length;
  const first = (t.split(/[.!?\n]/)[0] || "").trim().split(/\s+/).filter(Boolean).length;
  const ask = RE_ASK.test(t);
  const checks: { ok: boolean; t: string; w: number }[] = [
    { ok: words > 0 && empty === 0, w: 30, t: empty ? `${empty} empty ${empty === 1 ? "word" : "words"}. A rival could say the same.` : "No empty words" },
    { ok: who > 0, w: 20, t: who ? "You say who it’s for" : "Who is it for? It doesn’t say." },
    { ok: exact > 0, w: 20, t: exact ? "Something exact to hold on to" : "No number, place or day. Add one." },
    { ok: first > 0 && first <= 12, w: 15, t: first > 12 ? `First sentence: ${first} words. Try 12 or fewer.` : "A short first sentence" },
    { ok: ask && (we === 0 || you >= we || we <= 1), w: 15, t: !ask ? "Nothing to do next. Ask for one thing." : we > 1 && we > you ? `“We” ${we} times, “you” ${you}. Turn it around.` : "It asks for one thing" },
  ];
  const score = words < 3 ? 0 : Math.max(4, checks.reduce((n, c) => n + (c.ok ? c.w : 0), 0) + (empty && empty < 3 ? 12 - empty * 4 : 0));
  return { score: Math.min(100, score), checks, spans: spans.sort((a, b) => a.a - b.a), words };
}
const BAD = "Welcome to Larkfield. We are a leading provider of innovative, end-to-end refrigeration solutions for businesses of all sizes.";
const GOOD = "Cold room down? Call us and an engineer picks up, at 3 AM too. For food companies within 60 miles of Columbus.";

export function Clarity() {
  const { ref, i, calm } = useLoop(2, [4000, 6400], { rest: 0, loop: false });
  const [mine, setMine] = useState<string | null>(null); const area = useRef<HTMLTextAreaElement>(null);
  const text = mine ?? (i === 0 || calm ? BAD : GOOD);
  const r = useMemo(() => readPage(text), [text]);
  const out: React.ReactNode[] = []; let p = 0;
  r.spans.forEach((s) => { out.push(text.slice(p, s.a), <mark key={s.a} className={s.k}>{text.slice(s.a, s.b)}</mark>); p = s.b; }); out.push(text.slice(p), "\n");
  const say = r.words < 3 ? "Type the first lines of your homepage." : r.score < 40 ? "A stranger would shrug." : r.score < 75 ? "Close. They’d still have to guess." : "They’d get it in five seconds.";
  const own = () => { setMine(""); area.current?.focus(); };
  return (
    <div className="rm-app" ref={ref}>
      <div className="rm-l">
        <label htmlFor="rm-t">What does your homepage say first?</label>
        <div className="rm-area"><div aria-hidden="true">{out}</div><textarea id="rm-t" ref={area} value={text} maxLength={360} spellCheck={false} autoComplete="off" placeholder="Paste your headline and the line under it" onFocus={() => setMine((m) => m ?? text)} onChange={(e) => setMine(e.target.value)} /></div>
        <div className="rm-btn"><button type="button" className="is-main" onClick={own}>Try yours</button><button type="button" aria-pressed={text === BAD} onClick={() => setMine(BAD)}>A bad one</button><button type="button" aria-pressed={text === GOOD} onClick={() => setMine(GOOD)}>A better one</button></div>
        <p className="rm-safe">It works right here. Nothing you type leaves this page.</p>
      </div>
      <div className="rm-r">
        <div className="rm-score" role="img" aria-label={`Score ${r.score} of 100`}><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" /><circle cx="60" cy="60" r="52" className={r.score >= 75 ? "ok" : ""} pathLength={100} strokeDasharray={`${r.score} 100`} /></svg><b>{r.score}</b></div>
        <p className="rm-say" aria-live="polite">{say}</p>
        <ul>{r.checks.map((c, k) => <li key={k} className={c.ok ? "ok" : ""}>{r.words < 3 ? <i /> : c.ok ? <Tick /> : <Cross />}{r.words < 3 ? ["Empty words", "Who it’s for", "Something exact", "The first sentence", "What to do next"][k] : c.t}</li>)}</ul>
      </div>
    </div>
  );
}

/* ================================================================== three more, one large at a time. Nothing moves on by itself. */
const MORE: { tab: string; h: string; p: string; rows: string[]; key: string }[] = [
  { tab: "Reads a photo", h: "They snap the label. It tells them what it means.", p: "For a repair company. AI reads the picture.", rows: ["Model CR-420, from 2011", "That gas is getting hard to buy"], key: "Plan a new one by spring" },
  { tab: "Reads 41 pages", h: "They drop in a contract. It finds the lines that hurt.", p: "For a law firm. AI reads the file.", rows: ["41 pages read", "Page 29: late costs $900 a day"], key: "Page 36: paid after 90 days" },
  { tab: "Looks up live prices", h: "Two places go in. Today’s price comes out.", p: "For a freight company. It asks another service for the numbers.", rows: ["Columbus to Toledo, 12 pallets", "Fuel and tolls, as of today"], key: "$410, truck free on Thursday" },
];
function More() {
  const [k, setK] = useState(0); const m = MORE[k];
  return (
    <div className="rm-more">
      <div className="rm-mh"><h3>Three more we’d build</h3><Tabs label="Example apps" items={MORE.map((x) => x.tab)} i={k} go={setK} /></div>
      <div className="rm-one" key={k}>
        {k === 0 && <div className="rm-plate" aria-hidden="true"><div><b>COMPRESSOR</b><span>MODEL CR-420</span><span>SERIAL 0098 112</span><span>CHARGE 3.2 KG</span></div><i /></div>}
        {k === 1 && <div className="rm-doc" aria-hidden="true"><div><b>Tender, 41 pages</b><span>1.1 Scope of works</span><span>1.2 Site access</span><span className="hot">7.4 Penalties, $900 a day</span><span className="hot">9.2 Payment after 90 days</span></div></div>}
        {k === 2 && <div className="rm-map" aria-hidden="true"><i className="a"><b>Columbus</b></i><i className="b"><b>Toledo</b></i><svg viewBox="0 0 200 110" preserveAspectRatio="none"><path d="M36 84C70 30 120 96 164 32" pathLength={1} vectorEffect="non-scaling-stroke" /></svg></div>}
        <div className="rm-ans"><h4>{m.h}</h4><ul>{m.rows.map((x) => <li key={x}><Tick />{x}</li>)}<li className="is-key">{m.key}</li></ul><p>{m.p}</p></div>
      </div>
    </div>
  );
}
export function Magnets() {
  return (
    <Room id="try" tone="red">
      <Head title="Free apps your buyers really use." sub="A PDF gets saved and forgotten. An app answers something today. Go on, try this one." />
      <Clarity />
      <More />
      <Ex>The homepage check is real, and we built it. The three below it are examples with made-up answers.</Ex>
    </Room>
  );
}

/* ================================================================== what happens after: post, app, newsletter, offer */
const LEGS = ["Your post gives it away", "They use it", "They get your newsletter", "It offers what you sell"], SHORT = ["Post", "App", "Letter", "Offer"];
export function Chain() {
  const { ref, i, go, calm } = useLoop(4, [2200, 3200, 3000, 5000], { loop: false });
  const c = (k: number) => `rc-s ${at(k, i, calm)}`;
  return (
    <Room id="post" className="rc">
      <Head title="It gets the name, then keeps going." sub="Your free app sends you the name, puts them on your newsletter and shows them what you sell." />
      <div ref={ref} className="rc-in">
        <div className="rc-rail" role="group" aria-label="What the app does">
          {LEGS.map((x, k) => <button type="button" key={x} className={at(k, i, calm)} aria-pressed={k === i} onClick={() => go(k)}><i>{calm || k < i ? <Tick s={14} /> : k + 1}</i><span>{x}</span><em>{SHORT[k]}</em></button>)}
          <span className="rc-who" style={{ "--k": i } as React.CSSProperties} aria-hidden="true"><Face name="Priya Raman" tone={3} s={46} /></span>
        </div>
        <p className="rc-now" aria-hidden="true" key={i}>{LEGS[i]}</p>
        <div className="rc-row">
          <div className={c(0)}><p className="rc-h"><App n="linkedin" s={19} /><b>Joy Ferris</b></p><p>A customer lost a full freezer in July.</p><p>So I made a check. Six questions, and you know if yours will make it to August.</p><p><b>Comment COLD and I’ll send it.</b></p><p className="rc-c"><Face name="Priya Raman" tone={3} s={28} />COLD</p></div>
          <div className={c(1)}><p className="rc-h"><b>Will yours make it to August?</b></p><div className="rc-q">{["It’s over 10 years old", "It got louder this year", "Ice on the back wall", "The door needs a push", "It was serviced last spring", "The fan stops at night"].map((x, k) => <span key={x} className={[0, 1, 2].includes(k) ? "on" : ""}>{x}</span>)}</div><p className="rc-big">3 of 6 signs</p><p className="rc-in2">priya@norrland.example</p></div>
          <div className={c(2)}><p className="rc-h"><App n="gmail" s={19} /><b>The Cold Room Letter</b></p><p>Hi Priya,</p><p>Ice on the back wall looks harmless. It’s usually the first sign.</p><p>Here’s how to tell in two minutes, with a torch.</p><p className="rc-s2">Every second Tuesday</p></div>
          <div className={c(3)}><p className="rc-h"><b>For rooms with 3 signs or more</b></p><p className="rc-off">The spring check</p><p>40 minutes, both rooms, before the heat.</p><p className="rc-btn">Pick a morning</p><p className="rc-ok"><Tick s={17} />Thursday, 8:30</p></div>
        </div>
        <div className={`rc-slack ${calm || i > 0 ? "in" : ""}`}><div className="rc-mail"><p><App n="gmail" s={20} /><b>Priya Raman, Norrland Foods</b><span>to you, just now</span></p><p>Used the August check, 3 of 6 signs. She’s on your newsletter{calm || i > 2 ? ", and she picked Thursday 8:30." : "."}</p></div><p>By email, or in Slack if you use it.</p></div>
      </div>
      <p className="rc-get"><Quiet href={START.inbound.href}>{START.inbound.label}</Quiet></p>
      <Ex>Example. You say yes to the post, the app and every letter before they go out.</Ex>
    </Room>
  );
}
