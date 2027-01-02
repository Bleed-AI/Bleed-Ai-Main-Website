"use client";
/* eslint-disable @next/next/no-img-element */
import { useState, type FormEvent } from "react";
import { AiAnswer } from "@/components/lab/exhibits";
import { PT_NAMES } from "@/components/lab/exhibits/data";
import data from "@/components/sprint/ai/askAgain.json";
import { freeBuildHref } from "@/lib/free-build";
import { START } from "../offers";
import { App, at, Cross, Duo, Ex, Go, Head, Quiet, Room, Tabs, Tick, useLoop, Win, type AppName } from "../kit";

const FOUR: [AppName, string][] = [["chatgpt", "ChatGPT"], ["claude", "Claude"], ["perplexity", "Perplexity"], ["google", "Google"]];

/* ================================================================== 1. a real answer, and how often the same names come back */
export function Names() {
  const { ref, i, calm } = useLoop(4, [1400, 1500, 1500, 5000], { loop: false });
  return (
    <Room id="names">
      <Head title="This is what your buyer reads." sub="A few names, and a reason for each. If you’re not one of them, they never hear about you." />
      <div className="an" ref={ref}>
        <div className="an-w"><AiAnswer short ask={false} /></div>
        <div className="an-c"><p>Four questions, four assistants, 32 answers.</p>{PT_NAMES.slice(0, 3).map(([n, c], k) => <div key={n} className={at(k, i, calm || i === 3)}><b>{c}</b><span><strong>{n}</strong>of 32 answers</span><i><u style={{ transform: `scaleX(${calm || i >= k ? c / 32 : 0})` }} /></i></div>)}<div className="is-you"><b>?</b><span><strong>You</strong>we count this first, free</span></div></div>
      </div>
      <p className="k-ex">A real ChatGPT answer, 20 December 2026, shortened. The count is from 17 and 20 December. None of these companies paid us, and none is a client. <a className="pp-link" href="/who-ai-names/managed-it-providers/">See another whole count</a></p>
    </Room>
  );
}

/* ================================================================== 2. where the answer comes from: 42 real answers, 36 with somebody else's list behind them */
const SRC = data.asks.filter((a) => a.src > 0);
export function Lists() {
  const { ref, i, calm } = useLoop(3, [1300, 2600, 6000], { loop: false });
  const lit = calm || i > 0;
  return (
    <Room id="lists" tone="ink">
      <Head title="It reads other people’s lists." sub="So that’s where we go. If you’re not on the page it reads, it has less reason to name you." />
      <div className="al" ref={ref}>
        <div><div className={`al-f ${lit ? "is-lit" : ""}`} role="img" aria-label="36 of 42 answers had a list behind them">{SRC.map((a, k) => <i key={k} className={a.list ? "on" : ""} style={{ transitionDelay: `${k * 22}ms` }}><App n={a.e as AppName} s={24} /></i>)}</div><p className="al-n"><b>36 of 42</b>answers had a “best of” list or a directory behind them</p></div>
        <ol className={lit ? "in" : ""}>{data.pages.slice(0, 4).map((p, k) => { const [h, ...r] = p.u.split("/"); return <li key={p.u} style={{ transitionDelay: `${k * 110}ms` }}><b>{p.c}</b><span><strong>{h}</strong>/{r.join("/")}</span></li>; })}<li className="is-note">The four pages that came up most, and in how many answers</li></ol>
      </div>
      <details className="al-d"><summary>How we counted</summary><p>48 answers about hiring an IT company, 42 showed their sources. For ChatGPT we see what its search brought back, not what it used. Without ChatGPT it’s {data.noChatgpt[1]} of {data.noChatgpt[0]}. The first page belongs to a company that AI also named.</p></details>
    </Room>
  );
}

/* ================================================================== 3. how we decide: the narrow question (our live article, 23 December 2026) */
const T = [
  { chip: "Any company", say: "20 person B2B company", of: 40, hit: 0, top: "HubSpot and Pipedrive, every time" },
  { chip: "Freight", say: "20 person freight brokerage", of: 20, hit: 20, top: "Salesdash, 20 times out of 20" },
  { chip: "Roofing", say: "commercial roofing company", of: 10, hit: 10, top: "Dataforma, 7 times out of 10" },
  { chip: "Solar", say: "solar installation company", of: 10, hit: 10, top: "OpenSolar, 8 times out of 10" },
  { chip: "Architects", say: "architecture firm", of: 10, hit: 4, top: "HubSpot, 9 times out of 10" },
];
export function Narrow() {
  const { ref, i, go } = useLoop(T.length, [3600, 4200, 3200, 3200, 3600], { rest: 1 }); const t = T[i];
  return (
    <Room id="start" tone="paper">
      <Head title="We start where a small company can win." sub="On the big question the giants win. Name your trade, and a specialist usually comes first. So we pick your narrow question." />
      <div className="aw" ref={ref}>
        <Tabs label="Change the kind of company" items={T.map((x) => x.chip)} i={i} go={go} />
        <div className="aw-g" key={i}>
          <p className="aw-q"><span>“Which CRM should we get? We’re {/^[aeiou]/.test(t.say) ? "an" : "a"} <mark>{t.say}</mark>”</span></p>
          <div className={`aw-a ${t.hit ? "" : "is-big"}`}><p>A specialist came first</p><b>{t.hit} of {t.of}</b><div aria-hidden="true">{Array.from({ length: t.of }, (_, k) => <i key={k} className={k < t.hit ? "on" : ""} style={{ animationDelay: `${k * 20}ms` }} />)}</div><p>Named most: {t.top}</p></div>
        </div>
      </div>
      <p className="aw-m"><Quiet href="/blog/how-small-companies-get-recommended-by-chatgpt/">Read the whole test</Quiet><span>100 questions to ChatGPT, 23 December 2026</span></p>
      <p className="aw-get"><Go href={START.ai.href}>{START.ai.label}</Go></p>
    </Room>
  );
}

/* ================================================================== 4. the month: four jobs, then the count again */
const STEPS = ["Count", "Write", "Fix", "Ask", "Count again"];
const QROW: [string, number[], number[]][] = [["Who should run our IT?", [0, 0, 0, 0], [0, 0, 1, 0]], ["Best IT firm for lawyers in Copenhagen?", [0, 0, 1, 0], [0, 1, 1, 1]], ["What should IT cost us?", [0, 1, 1, 0], [0, 1, 0, 0]], ["Who can take over from our IT guy?", [0, 0, 0, 0], [0, 0, 0, 0]]];
const Sheet = ({ n }: { n: 1 | 2 }) => <div className="aj-s"><p className="h"><span>{n === 1 ? "Were you named?" : "A month later"}</span>{FOUR.map(([a, x]) => <App key={x} n={a} s={24} />)}</p>{QROW.map((r) => <p key={r[0]}><span>{r[0]}</span>{r[n].map((v, k) => { const was = r[1][k]; return <i key={k} className={`${v ? "y" : ""} ${n === 2 && v !== was ? "new" : ""}`}>{v ? <Tick s={17} /> : n === 2 && was ? <Cross s={17} /> : null}</i>; })}</p>)}<p className="f">{n === 1 ? "and 16 more questions your buyers ask" : "More names, one lost. You see both."}</p></div>;
const SIDE: [string, string][] = [
  ["First we look", "20 questions your buyers really ask. Four assistants, asked more than once, because the answer changes."],
  ["Then we write", "One article for each question you’re missing from. The answer first, with a number nobody else has. You say yes before it goes live."],
  ["We fix your page", "Plain words, so a machine can tell what you do and for whom. And we check that your website lets AI in. Some don’t, and nobody noticed."],
  ["We ask to be added", "Lists, review sites, podcasts. We write to the person behind each one, and chase. If they want money, you decide."],
  ["And we count again", "Same questions. A tracking tool does this part too. It just doesn’t do the three in the middle."],
];
export function Month() {
  return (
    <Room id="month">
      <Head title="Four jobs a month. Then we count again." sub="A tracking tool tells you you’re missing. This is the work that comes after." />
      <Duo label="A month of work" steps={STEPS} ms={[3800, 3800, 4200, 4200, 5200]}
        stage={(i, calm) => <div className={`aj ${calm ? "" : "k-up"}`} key={i}>
          {i === 0 && <Sheet n={1} />}
          {i === 1 && <div className="aj-a"><p className="aj-m">You’re missing here: <b>Best IT firm for lawyers in Copenhagen?</b></p><div><p className="h">What a Copenhagen law firm should ask an IT company</p><p className="by">Your name, on your own website</p><p><b>Short answer:</b> ask how fast they pick up when court starts at nine. We called 22 IT firms in Copenhagen at 8:40. Six picked up.</p><table><tbody><tr><td>Picked up in a minute</td><td>6</td></tr><tr><td>Called back that day</td><td>9</td></tr><tr><td>Never called back</td><td>7</td></tr></tbody></table></div></div>}
          {i === 2 && <div className="aj-f"><p className="l">Your page on a review site</p><p className="old">IT solutions for businesses of all sizes. Contact us today.</p><p className="new">We run IT for <mark>law firms of 20 to 150 people</mark> in <mark>Copenhagen</mark>. We pick up <mark>before court starts</mark>.</p></div>}
          {i === 3 && <div className="aj-k"><Win app="gmail" title="Your Copenhagen IT list" right="Tue 9:10"><p>Hi Karen,</p><p>Your list of IT firms in Copenhagen is good, and has nobody who only works with law firms. We do. The facts are below, ready to paste.</p><p>Would you add us?</p></Win><ul><li><Tick />A list for Copenhagen<span>Chased twice, added</span></li><li><i />A legal podcast<span>Asked on Tuesday</span></li><li><Cross />A buyer’s guide<span>Wants money. You said no</span></li></ul></div>}
          {i === 4 && <Sheet n={2} />}
        </div>}
        side={(i) => <div className="aj-side k-up" key={i}><b>{SIDE[i][0]}</b><p>{SIDE[i][1]}</p></div>} />
      <Ex>Example. The IT company, its numbers and its results are made up.</Ex>
    </Room>
  );
}

/* ================================================================== 5. what moved: one client, every answer a dot (proof sheet 1a, saved answers counted 30 December 2026) */
type Cell = [hit: number, of: number, used?: boolean] | null;
const MOVED: { tab: string; cols: [string, string][]; rows: [AppName, string, Cell[]][]; say: string; h: string }[] = [
  { tab: "First article", cols: [["Before", "asked once"], ["Day 3", "3 times"], ["Day 11", "other words"], ["Day 12", "3 times"]], h: "It moved. Then it moved back.", say: "On day 12 Perplexity still read the article, and left the name out.",
    rows: [["perplexity", "Perplexity", [[0, 1], [3, 3], [3, 3], [0, 3, true]]], ["google", "Google", [[0, 1], [1, 3], [2, 3], [0, 3]]], ["chatgpt", "ChatGPT", [[0, 1], [0, 3], [0, 3], [0, 3]]], ["claude", "Claude", [[0, 1], [0, 3], [0, 3], null]]] },
  { tab: "Second article", cols: [["Before", "3 times"], ["Next day", "3 times"]], h: "It moved in a day.", say: "One Google answer failed, so there are two. ChatGPT didn’t move at all.",
    rows: [["perplexity", "Perplexity", [[0, 3], [3, 3]]], ["google", "Google", [[0, 3], [1, 2]]], ["chatgpt", "ChatGPT", [[0, 3], [0, 3]]]] },
];
export function Moved() {
  const { ref, i, go, calm } = useLoop(6, [1300, 1500, 1500, 4600, 1300, 5200], { rest: 3, loop: false });
  const s = i > 3 ? 1 : 0, k = s ? i - 4 : i, m = MOVED[s];
  return (
    <Room id="client" tone="ink" className="am-room">
      <Head title="Then we counted again." sub="A health software company near Dallas. Two articles, two questions, and every answer we got." />
      <div className="am" ref={ref}>
        <Tabs label="Which article" items={MOVED.map((x) => x.tab)} i={s} go={(x) => go(x ? 5 : 3)} />
        <div className="am-g">
          <table key={s} className={s ? "is-2" : ""}>
            <thead><tr><td />{m.cols.map(([a, b], c) => <th key={a} scope="col" className={calm || c <= k ? "in" : ""}>{a}<small>{b}</small></th>)}</tr></thead>
            <tbody>{m.rows.map(([a, n, cells]) => <tr key={n}><th scope="row"><App n={a} s={28} /><span>{n}</span></th>{cells.map((c, j) => <td key={j} className={calm || j <= k ? "in" : ""}>{c ? <span role="img" aria-label={`named in ${c[0]} of ${c[1]}`}>{Array.from({ length: c[1] }, (_, x) => <i key={x} className={x < c[0] ? "on" : c[2] ? "used" : ""} />)}</span> : <em>not asked</em>}</td>)}</tr>)}</tbody>
          </table>
          <div className="am-s"><h3>{m.h}</h3><p>{m.say}</p><p className="am-k"><i className="on" />named <i />not named</p></div>
        </div>
      </div>
      <p className="am-f"><b>And everything else we asked?</b> No real change: named in 4 of 76 answers before, 7 of 240 after. One article moves one question.</p>
      <Ex>A real client, December 2026, unnamed. Days count from the first article going live.</Ex>
    </Room>
  );
}

/* ================================================================== 6. the promise */
export function Promise() {
  return (
    <Room id="promise" tone="paper">
      <Head title="What we promise. What nobody can." />
      <div className="ap"><div className="is-yes"><h3>We promise</h3><ul>{["The work, done every month", "The count, also when it’s bad", "Every site we asked, and what it said"].map((x) => <li key={x}><Tick s={26} />{x}</li>)}</ul></div><div className="is-no"><h3>Nobody can</h3><ul>{["That ChatGPT will name you", "A date it happens by", "That it stays once it does"].map((x) => <li key={x}><Cross s={26} />{x}</li>)}</ul></div></div>
    </Room>
  );
}

/* ================================================================== 7. the end: their own question. Opens the free page with AI picked and the question filled in. No AI is called here. */
export function AskEnd() {
  const [v, setV] = useState(""), [bad, setBad] = useState("");
  const send = (e: FormEvent) => {
    e.preventDefault(); const q = v.replace(/\s+/g, " ").trim();
    if (q.length < 8) { setBad("Type a question first, the way a buyer would ask it."); document.getElementById("buyer-question")?.focus(); return; }
    if (navigator.onLine === false) { setBad("You’re offline. Your question is still here, press again when you’re back."); return; }
    window.location.assign(freeBuildHref("ai", q));
  };
  return (
    <section className="k-room is-red k-end" id="ask">
      <div className="pp-in k-endgrid">
        <div>
          <h2 className="pp-h2">Now ask yours.</h2><p className="pp-sub">Made for companies of 2 to 25 people. We ask it for real, show you who gets named, and write an article for the biggest gap. Free.</p>
          <form className="ae" action="/free-build/" method="get" onSubmit={send} noValidate>
            <input type="hidden" name="build" value="ai" />
            <label htmlFor="buyer-question">A question your buyers ask</label>
            <textarea id="buyer-question" name="q" rows={2} maxLength={160} autoComplete="off" value={v} placeholder="Who should run IT for a 60 person law firm?" onChange={(e) => { setV(e.target.value); setBad(""); }} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }} aria-invalid={!!bad} aria-describedby="buyer-question-n" />
            <button type="submit" className="pp-btn is-ink">Ask it for me</button>
            <p id="buyer-question-n" className="k-note" role={bad ? "alert" : undefined}>{bad || "Next, your name and your site. No card."}</p>
          </form>
        </div>
        <div className="ae-art" aria-hidden="true"><p className="q">{v.trim() || "Who should run IT for a 60 person law firm?"}</p><p className="a"><span>{FOUR.map(([a]) => <App key={a} n={a} s={24} />)}</span></p><ol><li>Somebody you know</li><li>Somebody you don’t</li><li className="you">You?</li></ol></div>
      </div>
    </section>
  );
}
