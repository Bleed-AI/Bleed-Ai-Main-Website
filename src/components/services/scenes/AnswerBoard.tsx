import type { CSSProperties } from "react";
import c from "./AnswerBoard.module.css";

/** 20 buyer questions, 4 assistants, 80 answers: how many companies each answer recommended. Data: /blog/ai-search-citation-study-2026/. */
const Q: [question: string, chatgpt: number, claude: number, perplexity: number, google: number][] = [
  ["Cold email agency for a 12 person software firm", 2, 9, 9, 11],
  ["Someone to run LinkedIn, articles and outbound", 3, 0, 4, 10],
  ["How do I get recommended by ChatGPT", 0, 6, 0, 8],
  ["Who helps small B2B firms show up in AI answers", 6, 16, 13, 9],
  ["A ghostwriter for 8 LinkedIn posts a month", 3, 3, 8, 11],
  ["An alternative to hiring an SDR", 0, 0, 3, 21],
  ["Our cold emails land in spam at Microsoft", 3, 12, 2, 12],
  ["One agency that switches between channels", 0, 7, 3, 5],
  ["Outbound agency with a pilot before a contract", 4, 12, 5, 8],
  ["Who builds calculators and free tools", 0, 7, 11, 18],
  ["Find buyers showing signals, like hiring", 2, 14, 5, 15],
  ["SEO articles that AI assistants also quote", 5, 12, 9, 10],
  ["LinkedIn outreach from my own profile", 2, 9, 3, 6],
  ["Can AI replace a marketing team of ten", 0, 7, 3, 15],
  ["What should cold email cost a month", 3, 7, 5, 9],
  ["Agencies that run outbound with AI agents", 0, 0, 8, 0],
  ["Booked sales calls on a tiny budget", 3, 0, 4, 11],
  ["Who tracks if ChatGPT mentions my company", 3, 13, 0, 11],
  ["Wake up old leads and past customers", 5, 17, 9, 16],
  ["Videos for founders with no time to record", 5, 13, 3, 12],
];
const AI = [["ChatGPT", "chatgpt"], ["Claude", "claude"], ["Perplexity", "perplexity"], ["Google AI", "google"]] as const;

function Half({ rows, from }: { rows: typeof Q; from: number }) {
  return (
    <table className={c.table}>
      <caption className="sr-only">Companies recommended per answer, questions {from + 1} to {from + rows.length}</caption>
      <thead><tr><th scope="col"><span className="sr-only">Question</span></th>{AI.map(([name, file]) => (
        <th scope="col" key={file}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/images/brand/${file}.png`} alt={name} width={26} height={26} />
        </th>))}</tr></thead>
      <tbody>{rows.map(([q, ...n], r) => (
        <tr key={q}><th scope="row">{q}</th>{n.map((v, k) => <td key={k}><span className={v ? "" : c.none} style={{ "--w": `${((from + r) * 4 + k) * 12}ms` } as CSSProperties}>{v}</span></td>)}</tr>
      ))}</tbody>
    </table>
  );
}

export default function AnswerBoard() {
  return (
    <figure className={c.fig}>
      <div className={c.score}>
        <p className={c.big}>341</p>
        <p>companies got named when we asked 80 times. <b>Even the most common one was missing from 66 of the answers.</b></p>
      </div>
      <div className={`${c.sheet} rv`}>
        <Half rows={Q.slice(0, 10)} from={0} />
        <Half rows={Q.slice(10)} from={10} />
      </div>
      <figcaption className="sv-src">A real reading of our own market, 3 November 2026. Each square is one answer, the number is how many companies it recommended.</figcaption>
    </figure>
  );
}
