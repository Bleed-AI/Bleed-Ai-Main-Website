"use client";
/* eslint-disable @next/next/no-img-element */
import data from "@/components/sprint/ai/askAgain.json";
import { CALL, START } from "../offers";
import { App, at, Go, Quiet, Say, useLoop, type AppName } from "../kit";

/* Real answers: 4 questions, 12 readings each, 20 and 22 December 2026. The same file feeds /before/get-recommended-by-ai/ and the count on /who-ai-names/managed-it-providers/. */
type Ask = { q: number; e: string; day: string; names: number[]; src: number; list: number };
const ASKS = data.asks as Ask[], QS = data.questions as { text: string; names: { n: string; c: number }[] }[];
const ENG: { e: string; app: AppName; n: string }[] = [{ e: "chatgpt", app: "chatgpt", n: "ChatGPT" }, { e: "claude", app: "claude", n: "Claude" }, { e: "perplexity", app: "perplexity", n: "Perplexity" }, { e: "google", app: "google", n: "Google" }];
const Acts = () => <><Go href={START.ai.href}>{START.ai.label}</Go><Quiet href={CALL.href}>{CALL.label}</Quiet></>;
const cls = (...a: (string | false | undefined)[]) => a.filter(Boolean).join(" ");
/** the first reading of question q by assistant e, its best known names first */
const reading = (q: number, e: string) => { const a = ASKS.find((x) => x.q === q && x.e === e)!; const all = a.names.map((i) => QS[q].names[i]).sort((x, y) => y.c - x.c); return { top: all.slice(0, 3).map((x) => x.n), more: all.length - 3 }; };
const R = QS.map((_, q) => ENG.map((e) => reading(q, e.e)));

/* ---------------------------------------------------------------- 1. one question in the middle, four assistants answer it */
export function HeroAsk() {
  const { ref, i, go, calm } = useLoop(16, [1700, 1400, 1400, 3200, 1700, 1400, 1400, 3200, 1700, 1400, 1400, 3200, 1700, 1400, 1400, 3200], { rest: 3 });
  const q = Math.floor(i / 4), k = i % 4;
  const Card = ({ n }: { n: number }) => (
    <button type="button" className={cls("ah-c", `c${n}`, !calm && n === k && "is-on")} onClick={() => go(q * 4 + n)}>
      <span className="ah-h"><App n={ENG[n].app} s={26} /><b>{ENG[n].n}</b></span>
      <span className="ah-n" key={q}>{R[q][n].top.map((x) => <span key={x} className={calm || n <= k ? "in" : ""}>{x}</span>)}</span>
      <small>{R[q][n].more > 0 ? `and ${R[q][n].more} more` : "and nobody else"}</small>
      <span className="ah-you">You?</span>
    </button>);
  return (
    <div className="ah" ref={ref}>
      <div className="ah-say">
        <Say center title={<>Buyers ask AI.<br />Be in the answer.</>} sub="You’re good at this, and ChatGPT has no idea. We count who it names, then write, fix and ask until there’s a reason to name you." note={START.ai.note}><Acts /></Say>
        <p className="ah-q" key={q}><span className={calm ? "" : "k-up"}>{QS[q].text}</span></p>
        <p className="ah-src">Real answers, 20 December 2026. None of these companies paid us.</p>
      </div>
      <div className="ah-l"><Card n={0} /><Card n={1} /></div><div className="ah-r"><Card n={2} /><Card n={3} /></div>
    </div>
  );
}

/* ---------------------------------------------------------------- 2. the count: the same question twelve times */
const Q0 = ASKS.filter((a) => a.q === 0), ROWS = QS[0].names.map((x, i) => ({ ...x, i })).sort((a, b) => b.c - a.c).slice(0, 5), ONCE = QS[0].names.filter((x) => x.c === 1).length;
export function HeroCount() {
  const { ref, i, calm } = useLoop(14, [900, ...Array(12).fill(430), 5200], { rest: 13, loop: false });
  const seen = calm ? 12 : Math.min(12, i + 1);
  return (
    <div className="pp-in ac" ref={ref}>
      <Say title="AI names the same few. Get in there." sub="Word of mouth got you this far. Now buyers ask ChatGPT too. We do the work that gets a small name in, then count again." note={START.ai.note}><Acts /></Say>
      <div className="ac-b">
        <p className="ac-q">{QS[0].text}</p>
        <div className="ac-g">
          <p className="ac-h"><span>Asked 12 times</span>{Q0.map((a, k) => <i key={k} className={at(k, seen - 1, calm || seen === 12)}><App n={a.e as AppName} s={17} /></i>)}<b /></p>
          {ROWS.map((r) => <p key={r.n}><span>{r.n}</span>{Q0.map((a, k) => <i key={k} className={cls("c", k < seen && a.names.includes(r.i) && "on")} />)}<b>{Q0.slice(0, seen).filter((a) => a.names.includes(r.i)).length}</b></p>)}
          <p className="ac-you"><span>You</span>{Q0.map((_, k) => <i key={k} className="c" />)}<b>?</b></p>
        </div>
        <p className="ah-src">{ONCE} other names came up once. Real answers, 20 and 22 December 2026. None of these companies paid us, and none is a client.</p>
      </div>
    </div>
  );
}
