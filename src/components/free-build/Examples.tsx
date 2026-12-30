import type { CSSProperties, ReactNode } from "react";
import board from "@/content/boards/managed-it-providers.json";
import { BOARD, BUYERS, EMAILS, POST, TOOL } from "./examples.data";
import { BUILDS, type BuildId } from "@/lib/free-build";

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

function Inbound() {
  return (
    <>
      <Label real href={TOOL.href} open="Try it">A calculator we built, live on this site.</Label>
      <a href={TOOL.href} target="_blank" rel="noopener" className="fb-win fb-in" style={d(60)}>
        <span className="fb-bar" aria-hidden="true"><i /><i /><i /><b>bleedai.com/free-tools</b></span>
        <img src={TOOL.img} alt="Our cold email calculator: sliders for leads, reply rate and deal size, and the revenue they lead to" width={1050} height={958} />
      </a>
      <p className="fb-under">Your buyers put in their numbers and see what it&apos;s worth to them. Rather have a page? Same work: one offer, one form, one thing to do.</p>
    </>
  );
}

function LinkedIn() {
  return (
    <>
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

function Ai({ question }: { question: string }) {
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

const THUMB: Record<string, string> = { inbound: TOOL.img, linkedin: POST.img, ai: BOARD.article.img };
/** Not sure: the four finished pieces laid out like cards. Picking one is the same as picking its choice. */
function Fan({ onPick }: { onPick: (id: BuildId) => void }) {
  return (
    <>
      <p className="fb-label"><span>We read your website, pick the one that helps you most, and tell you why before we start. It&apos;ll be one of these.</span></p>
      <div className="fb-fan">
        {BUILDS.filter((b) => b.id !== "any").map((b, i) => (
          <button key={b.id} type="button" className="fb-card fb-in" style={{ ...d(i * 90), "--r": `${[-1.4, 0.9, -0.7, 1.3][i]}deg` } as CSSProperties} onClick={() => onPick(b.id)} aria-label={`See a finished example: ${b.name}`}>
            <span className="fb-card-pic" aria-hidden="true">
              {THUMB[b.id] ? <img src={THUMB[b.id]} alt="" loading="lazy" /> : (
                <span className="fb-mini">{BUYERS.slice(0, 7).map(([co, why], k) => <span key={co}><em>{k + 1}</em>{co.split(",")[0]}<u>{why}</u></span>)}</span>
              )}
            </span>
            <span className="fb-card-t"><b>{b.name}</b>{b.line}</span>
          </button>
        ))}
      </div>
    </>
  );
}

export default function Example({ id, question, onPick }: { id: BuildId; question: string; onPick: (id: BuildId) => void }) {
  if (id === "outbound") return <Outbound />;
  if (id === "inbound") return <Inbound />;
  if (id === "linkedin") return <LinkedIn />;
  if (id === "ai") return <Ai question={question} />;
  return <Fan onPick={onPick} />;
}
