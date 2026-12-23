import type { CSSProperties } from "react";
import c from "./CutStrip.module.css";

/** One long paper strip of links, cut shorter until 18 are left. */
const PRINT = "techradar.com  arxiv.org  axios.com  webfx.com  upwork.com  firstpagesage.com  builtin.com  reply.io  blog.hubspot.com  apify.com  semrush.com  coldiq.com  builtforb2b.com  salesforge.ai  martech.zone  lemlist.com  ".repeat(3);
const ROWS: { n: string; keep: number; what: string }[] = [
  { n: "1,501", keep: 100, what: "pages four AI assistants found when we asked our buyers' questions" },
  { n: "103", keep: 66, what: "were lists we could be added to" },
  { n: "54", keep: 47, what: "were independent and about our kind of work" },
  { n: "28", keep: 35, what: "authors we could look up by name" },
  { n: "20", keep: 27, what: "had an email address that checked out" },
  { n: "18", keep: 21, what: "got an email from us" },
];

export default function CutStrip() {
  return (
    <figure className={c.fig}>
      <ol className={c.rows}>
        {ROWS.map((r, i) => {
          const prev = i ? ROWS[i - 1].keep : 100, last = i === ROWS.length - 1;
          return (
            <li key={r.n} className={`${c.row} rv`} style={{ "--keep": `${r.keep}%`, "--off": `${prev - r.keep}%`, "--tilt": `${[0, 3.2, -2.4, 4, -3, 2.6][i]}deg`, "--d": `${i * 60}ms` } as CSSProperties}>
              <p className={c.label}><b>{r.n}</b> <span>{r.what}</span></p>
              <div className={c.lane} aria-hidden="true">
                <span className={`${c.kept} ${last ? c.red : ""}`}>{i < 4 && <i>{i === 3 ? "axios.com" : PRINT}</i>}</span>
                {i > 0 && <span className={c.off}>{i === 1 && <i>{PRINT.slice(PRINT.indexOf("reply.io"))}</i>}</span>}
              </div>
            </li>
          );
        })}
      </ol>
      <figcaption className="sv-src">Our own run, November 2026. The strips are not to scale.</figcaption>
    </figure>
  );
}
