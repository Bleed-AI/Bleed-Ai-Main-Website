"use client";
/** Stop 3, the moment that decides it: who the assistants named, large, one after the other, and then the visitor's own company on the red sheet. */
import { useState, type CSSProperties } from "react";
import type { Assistant, NamedData, StepState } from "../types";
import Count from "../Count";

/** How high a row of the table is on a laptop: the names start as the list each assistant gave and drop into their row. */
const ROW = 51.5;
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const nice = (d?: string) => { const m = d?.match(/^(\d{4})-(\d\d)-(\d\d)/); return m ? `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]}` : ""; };
const list = (a: string[]) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);
const same = (a: string, b: string) => a.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "") === b.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

/** The count in one honest sentence. Only assistants that really answered are counted, and never a rank. */
export function verdict(d: NamedData, company: string) {
  const said = (d.assistants ?? []).filter((a) => !a.failed && Array.isArray(a.names)), n = said.length;
  const by = d.you?.by ?? said.filter((a) => a.you).length, any = said.some((a) => a.names!.length), date = nice(d.date);
  const today = !d.date || d.date.slice(0, 10) === new Date().toISOString().slice(0, 10) || d.date.slice(0, 10) === local();
  const when = today ? "today" : date ? `on ${date}` : "then", who = company || "Your company";
  if (!n) return { kind: "none" as const, line: "", big: "", today, date, said };
  const many = n === 1 ? "1 answer" : `${n} answers`, these = n === 1 ? "this one answer" : `these ${n} answers`;
  if (!any) return { kind: "nobody" as const, line: `No company was named ${when}, in ${many}.`, big: "That place is open.", today, date, said };
  if (d.you?.named || by > 0) return { kind: "in" as const, line: `${who} came up in ${by} of ${many} ${when}.`, big: `came up in ${by} of ${many} ${when}`, all: by === n && n > 1, today, date, said };
  const like = said.filter((a) => a.like);
  if (like.length) return { kind: "maybe" as const, line: `${list(like.map((a) => `${a.name} named ${a.like}`))}, which may or may not be ${who}.`, big: `may have come up ${when}`, today, date, said };
  return { kind: "out" as const, line: `${who} didn't come up ${when}, in ${many}.`, big: `didn't come up in ${these} ${when}`, today, date, said };
}
function local() { const t = new Date(); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`; }

/** Everybody else who was named, most answers first. Their own name and their web address are never in it. */
export const others = (d: NamedData, said: Assistant[], name: string, host: string) => (d.tally?.length ? d.tally : count(said)).filter((t) => !same(t.name, name) && !same(t.name, host.split(".")[0]));
const near = (a: string, b: string) => { const x = a.toLowerCase(), y = b.toLowerCase(); return x === y || x.startsWith(y) || y.startsWith(x); };

export default function Named({ step, open, show, name, host, question }: { step: { state: StepState; data: NamedData }; open: boolean; show: boolean; name: string; host: string; question?: string }) {
  const [read, setRead] = useState(""), [copied, setCopied] = useState(false);
  const d = step.data, all = d.assistants ?? [], v = verdict(d, name || host), q = d.question || question || "";
  if (!open) return <Waiting all={all} question={q} />;
  if (v.kind === "none") return (
    <div className="sc-sheet sc-none"><p className="sc-big">The assistants didn&rsquo;t answer in time.</p><p className="k-p">We ask them again by hand for your finished piece. You can go on, the rest doesn&rsquo;t need it.</p></div>
  );
  const tally = others(d, v.said, name, host), rows = tally.slice(0, 5);
  const cell = (a: Assistant, r: { name: string; who?: string[] }) => r.who ? r.who.includes(a.name) : a.names!.some((x) => same(x, r.name));
  // Named: their line stands where the count puts it. Not named: under the list.
  const mine = d.you?.by ?? v.said.filter((a) => a.you).length, place = v.kind === "in" ? rows.filter((r) => r.by >= mine).length : rows.length;
  /** Its place in the list that assistant gave; -1 when it stood too far down to show. */
  const at = (a: Assistant, who: string) => { const k = a.names!.findIndex((x) => near(x, who)); return k < 9 ? k : -1; };
  const line = (r: (typeof rows)[number], i: number) => (
    <tr key={r.name} style={{ "--i": i } as CSSProperties}>
      <th scope="row">{r.name}</th>
      {v.said.map((a) => <td key={a.name} data-by={a.name} className={cell(a, r) ? "is-yes" : ""}>{cell(a, r) ? <><i aria-hidden="true" />{at(a, r.name) > -1 && <em aria-hidden="true" style={{ "--dy": `${(place > i ? i : i + 2) * -ROW + at(a, r.name) * 27}px` } as CSSProperties}>{r.name}</em>}<span className="sr-only">named</span></> : <><u aria-hidden="true" /><span className="sr-only">not named</span></>}</td>)}
    </tr>
  );
  return (
    <div className="sc-sheet sc-names">
      <table className={show ? "is-in" : ""}>
        <caption className="sr-only">Who the assistants named, and which of them did</caption>
        <thead><tr><td />{v.said.map((a) => <th key={a.name} scope="col">{a.name}<span className="sc-rest" aria-hidden="true">{a.names!.slice(0, 9).map((x, k) => rows.some((r) => near(x, r.name) && cell(a, r)) ? null : <em key={x} style={{ "--k": k } as CSSProperties}>{x}</em>)}</span></th>)}</tr></thead>
        <tbody>{rows.slice(0, place).map(line)}</tbody>
        <tbody className={`sc-mine is-${v.kind}`}><tr style={{ "--i": rows.length } as CSSProperties}>
          <th scope="row" ><b>{v.kind === "nobody" ? "Nobody yet." : name || host}</b> <span>{v.big}</span></th>
          {v.said.map((a) => <td key={a.name} data-by={a.name} className={a.you ? "is-yes" : ""}>{a.you ? <><i aria-hidden="true" /><span className="sr-only">named</span></> : <><u aria-hidden="true" /><span className="sr-only">not named</span></>}</td>)}
        </tr></tbody>
        {place < rows.length && <tbody>{rows.slice(place).map((r, i) => line(r, i + place))}</tbody>}
      </table>
      <div className="sc-names-low">
        {v.said.filter((a) => a.like).map((a) => <p key={a.name}><b>{a.name} named {a.like}.</b> That may be you, or another company with a name like yours, so we don&rsquo;t count it.</p>)}
        <p>{list(v.said.map((a) => a.name))} got the same question{v.date && !v.today ? ` on ${v.date}` : " today"}. Answers change from day to day, so ask them yourself.</p>
        <p className="sc-acts">
          {q && <button type="button" className="k-link" onClick={() => { void navigator.clipboard?.writeText(q).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2500); }).catch(() => {}); }}>{copied ? "Copied" : "Copy the question"}</button>}
          {v.said.some((a) => a.answer) && <span>Read what they said:</span>}
          {v.said.filter((a) => a.answer).map((a) => <button key={a.name} type="button" className="k-link" aria-expanded={read === a.name} aria-label={`Read what ${a.name} said`} onClick={() => setRead(read === a.name ? "" : a.name)}>{a.name}</button>)}
        </p>
        {read && <blockquote key={read} className="sc-said k-swap" tabIndex={0} aria-label={`What ${read} said`}>{(() => { const a = all.find((x) => x.name === read); return a ? `${a.answer}${a.whole ? "" : " ..."}` : ""; })()}</blockquote>}
      </div>
    </div>
  );
}
function count(said: Assistant[]) {
  const m = new Map<string, { name: string; by: number }>();
  for (const a of said) for (const n of new Set(a.names)) { const k = [...m.keys()].find((x) => same(x, n)) ?? n; const e = m.get(k) ?? { name: n, by: 0 }; e.by++; m.set(k, e); }
  return [...m.values()].sort((a, b) => b.by - a.by);
}

/** While they answer: the visitor's own question on top, one large row per assistant that fills the moment it is ready. Beside it a finished count to read, smaller and named as what it is. */
function Waiting({ all, question }: { all: Assistant[]; question: string }) {
  const rows = ["ChatGPT", "Claude", "Perplexity", "Google AI"].map((n) => all.find((a) => a.name.toLowerCase().includes(n.toLowerCase())) ?? { name: n } as Assistant);
  for (const a of all) if (!rows.includes(a)) rows.push(a);
  const first = all.find((a) => a.names?.length); // the first real answer about them beats any example
  return (
    <div className="sc-sheet sc-wait">
      <div>
        {question && <p className="sc-wait-q">{question}</p>}
        <ul>
          {rows.slice(0, 4).map((a) => (
            <li key={a.name} className={a.names || a.failed ? "is-in" : ""}>
              <b>{a.name}</b>
              {a.failed ? <span>No answer this time.</span> : a.names ? <span className="sc-in">{a.names.length ? <><strong>{a.names.slice(0, 2).join(", ")}</strong>{a.names.length > 2 && <small> and {a.names.length - 2} more</small>}</> : "Named nobody."}</span> : <span>Reading the web</span>}
            </li>
          ))}
        </ul>
      </div>
      {first ? (
        <aside className="k-swap" key={first.name}>
          <p className="sc-cap">While the others read: what {first.name} just said</p>
          <ol className="sc-first-said">{first.names!.slice(0, 7).map((n, i) => <li key={n} className="sc-in" style={{ "--i": i } as CSSProperties}>{n}</li>)}</ol>
          {first.answer && <p className="sc-first-words">&ldquo;{first.answer.replace(/\s+/g, " ").slice(0, 190).replace(/\s\S*$/, "").replace(/[\s.,;:]+$/, "")} ...&rdquo;</p>}
        </aside>
      ) : <aside><p className="sc-cap">While you wait: one we finished, for another trade</p><Count rows={3} play bare /></aside>}
    </div>
  );
}
