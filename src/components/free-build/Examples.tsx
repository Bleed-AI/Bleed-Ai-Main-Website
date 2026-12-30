"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import board from "@/content/boards/managed-it-providers.json";
import { ARTICLE, BOARD, BUYERS, EMAILS, PAGE, POST, TOOL } from "./examples.data";
import { BUILDS, INBOUND_KINDS, type BuildId, type InboundKind } from "@/lib/free-build";

/* eslint-disable @next/next/no-img-element */
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Says plainly whether the piece is real or made up, with a way to open the real ones. */
function Label({ real, children, href, open }: { real: boolean; children: ReactNode; href?: string; open?: string }) {
  return (
    <p className="fb-label">
      <span className={`fb-kind ${real ? "is-real" : ""}`}>{real ? "Real" : "Example"}</span>
      <span>{children}</span>
      {href && <a className="pp-link" href={href} target="_blank" rel="noopener">{open}</a>}
    </p>
  );
}

function Outbound() {
  return (
    <>
      <Label real={false}>For a made up seller of shift planning software. Yours comes with company names, people and addresses.</Label>
      <div className="fb-out">
        <div className="fb-sheet fb-list" role="region" aria-label="The 25 buyers of the example" tabIndex={0}>
          <table>
            <thead><tr><th scope="col"><span className="sr-only">Number</span></th><th scope="col">Company</th><th scope="col">Why now</th><th scope="col">Write to</th></tr></thead>
            <tbody>
              {BUYERS.map(([co, why, who], i) => (
                <tr key={co} className="fb-in" style={d(Math.min(i, 9) * 45)}><td>{i + 1}</td><td>{co}</td><td><span className={i < 3 ? "pp-mark" : undefined}>{why}</span></td><td>{who}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="fb-mails">
          {EMAILS.map((m, i) => (
            <div key={m.subject} className="fb-sheet fb-mail fb-in" style={d(420 + i * 140)}>
              <p className="fb-mail-h"><b>{m.subject}</b><span>{m.to}</span></p>
              {m.body.split("\n\n").map((p) => <p key={p}>{p}</p>)}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

const PIECE: Record<InboundKind | "article", { href: string; img: string; w: number; h: number; bar: string; alt: string; label: string; open: string; under: string }> = { calculator: TOOL, "landing-page": PAGE, article: ARTICLE };
function Article() {
  return (
    <>
      <Label real href={ARTICLE.href} open={ARTICLE.open}>{ARTICLE.label}</Label>
      <a href={ARTICLE.href} target="_blank" rel="noopener" className="fb-win fb-in" style={d(40)}>
        <span className="fb-bar" aria-hidden="true"><i /><i /><i /><b>{ARTICLE.bar}</b></span>
        <img src={ARTICLE.img} alt={ARTICLE.alt} width={ARTICLE.w} height={ARTICLE.h} />
      </a>
      <p className="fb-under">{ARTICLE.under}</p>
    </>
  );
}
function Inbound({ kind, onKind }: { kind: InboundKind | null; onKind: (k: InboundKind) => void }) {
  const at = kind ?? "calculator", p = PIECE[at];
  return (
    <>
      <div className="fb-kinds" role="group" aria-label="Which one?">
        {INBOUND_KINDS.map((k) => <button key={k.id} type="button" aria-pressed={kind === k.id} data-showing={at === k.id ? "" : undefined} onClick={() => onKind(k.id)}>{k.name}</button>)}
      </div>
      <Label real href={p.href} open={p.open}>{p.label}</Label>
      <a key={at} href={p.href} target="_blank" rel="noopener" className="fb-win fb-in" style={d(40)}>
        <span className="fb-bar" aria-hidden="true"><i /><i /><i /><b>{p.bar}</b></span>
        <img src={p.img} alt={p.alt} width={p.w} height={p.h} />
      </a>
      <p className="fb-under">{p.under}</p>
    </>
  );
}

function LinkedIn({ typed }: { typed: string }) {
  return (
    <>
      {typed && <p className="fb-sheet fb-line fb-in"><b>Your line.</b> &ldquo;{typed}&rdquo; We&apos;ll build the post around it. This is a finished one:</p>}
      <Label real href={POST.href} open="See it on LinkedIn">Taha&apos;s post of 23 December 2026.</Label>
      <div className="fb-sheet fb-post fb-in" style={d(60)}>
        <div className="fb-post-h">
          <img src="/images/taha-headshot.jpg" alt="" width={46} height={46} />
          <span><b>Taha Anwar</b><small>Founder, BleedAI</small></span>
          <img src="/images/brand/linkedin.png" alt="LinkedIn" width={22} height={22} />
        </div>
        {POST.lines.map((l) => <p key={l}>{l}</p>)}
        <p className="fb-more">...more</p>
        <img className="fb-post-img" src={POST.img} alt="Bar chart: which physical therapy software four AI assistants name in 32 answers. WebPT 32, Prompt Health 30, Jane 28." width={1080} height={1350} />
      </div>
    </>
  );
}

function Ai({ typed: question }: { typed: string }) {
  const top = board.providers.slice(0, 5);
  return (
    <>
      <Label real href={BOARD.href} open="Open the count">Who four AI assistants name for managed IT, counted by us in December 2026.</Label>
      <div className="fb-ai">
        <div className="fb-sheet fb-in" style={d(40)}>
          <p className="fb-ask">{question || BOARD.ask}</p>
          {question ? (
            <p className="fb-yours"><b>That&apos;s your question.</b> We&apos;ll put it to ChatGPT, Claude, Perplexity and Google AI and count who gets named. This is what the count looked like for managed IT:</p>
          ) : null}
          <ol className="fb-bars">
            {top.map((p, i) => (
              <li key={p.name}>
                <span>{p.name}</span><b>{p.total} of {board.answers}</b>
                <i aria-hidden="true"><u style={{ width: `${(p.total / board.answers) * 100}%`, ...d(200 + i * 110) }} className={i < 2 ? "is-top" : undefined} /></i>
              </li>
            ))}
          </ol>
          <p className="fb-under" style={{ marginTop: 14 }}>{board.namesTotal} different companies came up. Only {board.providers.length} of them made it into a quarter of the answers.</p>
        </div>
        <a href={BOARD.article.href} target="_blank" rel="noopener" className="fb-sheet fb-art fb-in" style={d(380)}>
          <img src={BOARD.article.img} alt="" width={1200} height={675} />
          <span><small>And an article for the biggest gap. One of ours:</small><b>{BOARD.article.title}</b></span>
        </a>
      </div>
    </>
  );
}

/** Not chosen yet: the finished pieces, one large at a time, each on top of the last. Goes round once, then waits. */
const DECK: { id: BuildId; img?: string; real: string }[] = [
  { id: "ai", img: BOARD.article.img, real: "From an article of ours, December 2026" },
  { id: "outbound", real: "An example, for a made up company" },
  { id: "linkedin", img: POST.img, real: "From Taha's post of 23 December 2026" },
  { id: "inbound", img: TOOL.img, real: "A calculator on this site" },
  { id: "article", img: ARTICLE.img, real: "An article on this site" },
];
function Deck({ onPick, hold }: { onPick: (id: BuildId) => void; hold: boolean }) {
  const [at, setAt] = useState(0);
  const [free, setFree] = useState(true);
  useEffect(() => {
    if (!free || hold || at >= DECK.length - 1 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setAt((n) => n + 1), 3200);
    return () => clearTimeout(t);
  }, [at, free, hold]);
  const c = DECK[at], b = BUILDS.find((x) => x.id === c.id)!;
  return (
    <div className="fb-deck">
      <div className="fb-pile">
        {DECK.slice(0, at + 1).map((x, i) => (
          <div key={x.id} className="fb-card" aria-hidden={i !== at} style={{ "--r": `${[-1.2, 0.9, -0.6, 1.1, -0.4][i]}deg` } as CSSProperties}>
            {x.img ? <img src={x.img} alt="" /> : (
              <span className="fb-mini"><b>25 companies, and why now</b>{BUYERS.slice(0, 9).map(([co, why], k) => <span key={co}><em>{k + 1}</em>{co.split(",")[0]}<u>{why}</u></span>)}</span>
            )}
          </div>
        ))}
      </div>
      <p className="fb-deck-t"><b>{b.name}</b> <span>{c.real}</span></p>
      <div className="fb-deck-n">
        {DECK.map((x, i) => <button key={x.id} type="button" aria-label={`Show ${BUILDS.find((y) => y.id === x.id)!.name}`} aria-current={i === at} onClick={() => { setFree(false); setAt(i); }} />)}
        <button type="button" className="is-pick" onClick={() => onPick(c.id)}>Make me this one</button>
      </div>
    </div>
  );
}

export default function Example({ id, typed, kind, hold, onKind, onPick }: { id: BuildId; typed: string; hold: boolean; kind: InboundKind | null; onKind: (k: InboundKind) => void; onPick: (id: BuildId) => void }) {
  if (id === "outbound") return <Outbound />;
  if (id === "inbound") return <Inbound kind={kind} onKind={onKind} />;
  if (id === "linkedin") return <LinkedIn typed={typed} />;
  if (id === "ai") return <Ai typed={typed} />;
  if (id === "article") return <Article />;
  return <Deck onPick={onPick} hold={hold} />;
}
