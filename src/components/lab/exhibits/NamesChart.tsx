import { PT_NAMES } from "./data";
import "./exhibits.css";
/** The bar chart inside the post of 24 Dec 2026, live. REAL counts. */
export default function NamesChart({ rows = PT_NAMES, of = 32, title = "Software for physical therapy clinics: who AI assistants name", sub = "Out of 32 answers: 4 buyer questions, asked on 17 Dec and again on 20 Dec.", source = "Source: BleedAI. ChatGPT, Claude, Perplexity and Google's AI, web search on. Counts how often a name comes up, not a ranking of quality." }: { rows?: [string, number][]; of?: number; title?: string; sub?: string; source?: string }) {
  return <div className="x xn"><b className="xn-t">{title}</b><p>{sub}</p><dl>{rows.map(([n, v]) => <div key={n}><dt>{n}</dt><dd><i style={{ width: `${(v / of) * 100}%` }} /><span className={v / of > 0.6 ? "is-in" : ""} style={{ left: `${(v / of) * 100}%` }}>{v} of {of}</span></dd></div>)}</dl><small>{source}</small></div>;
}
