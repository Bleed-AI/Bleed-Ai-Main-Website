"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { slotById, slotHref } from "@/lib/slots";

/** "How AI picks who to recommend", one step at a time. On a wide screen the picture stays put and changes as the steps scroll past
 *  (no scroll hijacking: the page scrolls normally). Below 940px each step carries its own picture. Reduced motion: all steps shown. */
const Q = "Who are the best accounting firms for construction companies in Texas?";
const Out = ({ href, children }: { href: string; children: ReactNode }) => <a href={href} target="_blank" rel="noopener noreferrer" className="pp-link">{children}</a>;

const STEPS: { n: string; t: string; why: ReactNode; we: ReactNode; id: string }[] = [
  { n: "A buyer asks", t: "The question is specific", why: "Their city, their trade, their problem. They ask an assistant before they ask a colleague.", we: "We write down the 20 questions your buyers really ask, with you.", id: "ai-search" },
  { n: "It searches and reads", t: "It repeats what it reads", why: "It looks up a handful of pages and sums them up. If none of the pages it opens mention you, the answer won't either.", we: "We ask your 20 buyer questions every month and save every page it read.", id: "ai-search" },
  { n: "It picks the pages it trusts", t: "Numbers, sources and other sites", why: <>A <Out href="https://arxiv.org/abs/2311.09735">2024 study of AI answers</Out> found that pages with statistics, quotes and named sources get used more, and stuffing in keywords did not help. <Out href="https://www.airops.com/research/the-influence-of-offsite-signals-in-ai-search">AirOps looked at 21,311 brand mentions</Out> in AI answers: 85% came from other people&apos;s sites.</>, we: "Every article answers one buyer question with real numbers and their sources, and we write to the people behind the lists and roundups it already quotes.", id: "articles" },
  { n: "It answers, then they look you up", t: "Your name, then your page", why: <>In the <Out href="https://www.semrush.com/blog/how-ai-shapes-b2b-buying/">Semrush survey</Out>, 71% visit a vendor&apos;s website after an AI names it, and 63% search for the company on Google.</>, we: "They find you posting something useful every week, in your own voice.", id: "linkedin-posts" },
];

function Panel({ i }: { i: number }) {
  if (i === 0) return (<><div className="gh-cap">1 · The question</div><div className="gh-q">{Q}</div><p className="gh-small">Typed into ChatGPT, Claude, Perplexity, Gemini or Google.</p></>);
  if (i === 1) return (<><div className="gh-cap">2 · It searches, then reads</div>
    {["construction accountants Texas", "best CPA for contractors Texas", "retainage accounting firms"].map((s) => <div key={s} className="gh-row"><span>Search</span>{s}<em>✓</em></div>)}
    <div className="gh-pg"><b>Best construction accountants in Texas</b><small>contractorfinanceweekly.com</small></div></>);
  if (i === 2) return (<><div className="gh-cap">3 · It trusts some pages more</div>
    <div className="gh-pg is-hit"><b>Best construction accountants in Texas</b><small>contractorfinanceweekly.com · a roundup with named sources</small><mark>Brickwell CPA</mark> <mark>Summit Ledger</mark></div>
    <div className="gh-pg is-hit"><b>Contractor tax and job costing</b><small>brickwellcpa.com · numbers and a table</small></div>
    <div className="gh-pg is-miss"><s>northlineadvisory.com</s><small>Not read. Nothing on it answers this question yet.</small></div></>);
  return (<><div className="gh-cap">4 · It answers</div>
    {["Brickwell CPA", "Summit Ledger", "Lone Pine Advisors"].map((n, k) => <div key={n} className="gh-ans"><span>{k + 1}</span>{n}</div>)}
    <div className="gh-ans is-gap"><span>?</span>Northline Advisory: not named</div></>);
}

export default function HowPicks() {
  const [on, setOn] = useState(0), [wide, setWide] = useState(false), [rm, setRm] = useState(false);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const m = matchMedia("(min-width: 940px)"), r = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => { setWide(m.matches); setRm(r.matches); };
    sync(); m.addEventListener("change", sync); r.addEventListener("change", sync);
    return () => { m.removeEventListener("change", sync); r.removeEventListener("change", sync); };
  }, []);
  useEffect(() => {
    if (!wide || rm) return;
    let raf = 0;
    const calc = () => {
      raf = 0;
      const mid = innerHeight * 0.5; let best = 0, bd = 1e9;
      refs.current.forEach((el, i) => { if (!el) return; const r = el.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - mid); if (d < bd) { bd = d; best = i; } });
      setOn(best);
    };
    const f = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc(); addEventListener("scroll", f, { passive: true }); addEventListener("resize", f);
    return () => { removeEventListener("scroll", f); removeEventListener("resize", f); if (raf) cancelAnimationFrame(raf); };
  }, [wide, rm]);

  return (
    <div className="gh">
      <ol className="gh-steps">
        {STEPS.map((s, i) => (
          <li key={s.n} ref={(el) => { refs.current[i] = el; }} className={`gh-step ${!wide || rm || on === i ? "on" : ""}`}>
            <span className="gh-n">Step {i + 1} · {s.n}</span>
            <h3>{s.t}</h3>
            <p>{s.why}</p>
            <p className="gh-we"><b>What we do.</b> {s.we} <a href={slotHref(s.id)} className="pp-link">{slotById(s.id).name}</a></p>
            <div className="gh-mini"><div className="gh-stage"><Panel i={i} /></div></div>
          </li>
        ))}
      </ol>
      <div className="gh-side" aria-hidden="true">
        <div className="gh-stage is-big">
          {STEPS.map((_, i) => <div key={i} className={`gh-pnl ${(rm ? i === 3 : on === i) ? "on" : ""}`}><Panel i={i} /></div>)}
        </div>
      </div>
    </div>
  );
}
