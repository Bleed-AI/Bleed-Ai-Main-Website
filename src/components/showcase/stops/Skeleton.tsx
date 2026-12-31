"use client";
/** Stop 5. The start of the visitor's own piece, in the clothes it will wear. Never grey bars: every part carries a sentence of what it will say. */
import type { CSSProperties, ReactNode } from "react";
import type { Kind, Part, SkeletonData } from "../types";
import { KIND } from "../words";

const i = (n: number) => ({ "--i": n }) as CSSProperties;
const Parts = ({ of }: { of?: Part[] }) => <ol className="sc-parts">{(of ?? []).slice(0, 6).map((p, n) => <li key={p.h} className="sc-in" style={i(n + 1)}><h3>{p.h}</h3>{p.says && <p>{p.says}</p>}</li>)}</ol>;
const Bar = ({ children }: { children: ReactNode }) => <div className="sc-bar" aria-hidden="true"><i /><i /><i /><span>{children}</span></div>;

export default function Skeleton({ today, lead, had, kind, data, open, name, host }: { today: ReactNode; /** what the assistants said today, as the first line of the article */ lead: string; /** every assistant named them already */ had: boolean; kind: Kind; data: SkeletonData; open: boolean; name: string; host: string }) {
  /** The page they would get, and beside it, on its own sheet, today's result as the reason for it. */
  const Beside = ({ children }: { children: ReactNode }) => today ? <div className="sc-two is-page">{children}<div className="k-sheet sc-why sc-in" style={i(4)}><h2>{had ? "You already come up here" : "Why this one"}</h2>{today}{had && <p>The article is for the buyers who ask it another way.</p>}</div></div> : <>{children}</>;
  const draft = <p className="sc-draft">{KIND[kind].yours}</p>;
  if (!open) return <div className="sc-sheet sc-none"><p className="sc-big">Laying out the first draft.</p><p className="k-p">Titles, parts and the first lines, for {name || host}.</p></div>;
  const d = data[kind];
  if (!d) return <div className="sc-sheet sc-none"><p className="sc-big">{KIND[kind].name} for {name || host} needs a closer look than a machine gives it.</p><p className="k-p">Tell us where to send it and a person makes it from the start. Or go back one and look at another kind.</p></div>;
  if (kind === "article") { const a = data.article!; return Beside({ children:
    <div className="k-win sc-page"><Bar>{host}/blog</Bar><article>{draft}<h2>{a.title}</h2>{(lead || a.opening) && <p className="sc-open">{lead && <b>{lead} </b>}{a.opening}</p>}<Parts of={a.sections} /></article></div>
  }); }
  if (kind === "ai") { const a = data.ai!; return Beside({ children:
    <div className="k-win sc-page"><Bar>{host}/blog</Bar><article>{draft}
      <h2>{a.title}</h2>{(lead || a.opening) && <p className="sc-open">{lead && <b>{lead} </b>}{a.opening}</p>}<Parts of={a.sections} />
      {(!!a.questions?.length || a.gap) && <div className="sc-qs">{a.gap && <p><b>The gap it fills.</b> {a.gap}</p>}{!!a.questions?.length && <><p><b>And the count behind it.</b> We will put these to every assistant, several times:</p><ul>{a.questions.slice(0, 3).map((q) => <li key={q}>{q}</li>)}</ul></>}</div>}
    </article></div>
  }); }
  if (kind === "outbound") { const o = data.outbound!; return (
    <div className="sc-two">
      <div className="k-sheet sc-kinds">{draft}<h2>Five kinds of buyer we&rsquo;d start with</h2><ol>{(o.buyers ?? []).slice(0, 5).map((b, n) => <li key={b.who} className="sc-in" style={i(n)}><b>{b.who}</b>{b.why && <span>{b.why}</span>}</li>)}</ol></div>
      {o.email && <div className="k-win sc-mail sc-in" style={i(5)}><p className="sc-mail-h"><b>{o.email.subject || "Email one"}</b><span>Email one, to the first kind{/\bSam\b/.test(o.email.body) ? ". Sam is a stand-in until we have the real name." : ""}</span></p>{o.email.body.split(/\n+/).filter(Boolean).map((p) => <p key={p}>{p}</p>)}</div>}
    </div>
  ); }
  if (kind === "linkedin") { const l = data.linkedin!; return (
    <div className="k-win sc-li">
      <div className="sc-li-h"><i aria-hidden="true">{(name || host).slice(0, 1).toUpperCase()}</i><p><b>The founder of {name || host}</b><span>First draft</span></p></div>
      {l.lines.slice(0, 6).map((t, n) => <p key={t} className="sc-in" style={i(n)}>{t}</p>)}
      {l.ask && <p className="sc-li-ask sc-in" style={i(l.lines.length)}><b>What we&rsquo;d ask you first.</b> {l.ask}</p>}
      {l.visual && <div className="sc-li-v sc-in" style={i(l.lines.length)}><span>The picture</span><b>{l.visual}</b></div>}
    </div>
  ); }
  const t = data.inbound!; return (
    <div className="k-win sc-page"><Bar>{host}/{t.kind === "landing-page" ? "start" : "calculator"}</Bar><article className="sc-tool">{draft}<h2>{t.title}</h2>
      <div className="sc-tool-in"><ul>{(t.asks ?? []).slice(0, 5).map((a, n) => <li key={a} className="sc-in" style={i(n)}><span>{a}</span><u aria-hidden="true" /></li>)}</ul>
        {t.gives && <div className="sc-in" style={i((t.asks ?? []).length + 1)}><span>What they get</span><b>{t.gives}</b><small>And you get their email.</small></div>}</div></article></div>
  );
}
