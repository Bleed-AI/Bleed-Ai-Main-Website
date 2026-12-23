import type { CSSProperties } from "react";
import c from "./Shelves.module.css";

/** What each assistant reads: the largest kinds of page it cited, as strips. Data: /blog/ai-search-citation-study-2026/. */
const SHELVES: { ai: string; file: string; total: string; parts: [string, number][] }[] = [
  { ai: "ChatGPT", file: "chatgpt", total: "908 links", parts: [["Reddit", 28], ["Companies' own pages", 27], ["How-to guides", 7], ["Wikipedia", 6]] },
  { ai: "Claude", file: "claude", total: "206 links", parts: [["\u201cBest of\u201d lists by companies", 38], ["Lists by publishers", 22], ["How-to guides", 18], ["Companies' own pages", 17]] },
  { ai: "Perplexity", file: "perplexity", total: "383 links", parts: [["Companies' own pages", 29], ["\u201cBest of\u201d lists by companies", 25], ["Lists by publishers", 16], ["How-to guides", 9]] },
  { ai: "Google AI", file: "google", total: "161 links", parts: [["\u201cBest of\u201d lists by companies", 34], ["Companies' own pages", 30], ["Lists by publishers", 12], ["How-to guides", 11]] },
];

export default function Shelves() {
  return (
    <div className={c.grid}>
      {SHELVES.map((s) => (
        <section key={s.ai} className={`${c.shelf} rv`}>
          <h3>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/images/brand/${s.file}.png`} alt="" width={34} height={34} loading="lazy" />{s.ai} <span>{s.total}</span>
          </h3>
          <ol>{s.parts.map(([k, v], i) => <li key={k} style={{ "--v": `${(v / 38) * 100}%`, "--d2": `${i * 80}ms` } as CSSProperties}><i className={i ? "" : c.top} aria-hidden="true" /><span>{k}</span><b>{v}%</b></li>)}</ol>
        </section>
      ))}
    </div>
  );
}
