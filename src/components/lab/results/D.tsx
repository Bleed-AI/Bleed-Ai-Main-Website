import { css, Scene } from "../kit/kit";
import "./D.css";

/** THE COUNT. Four real numbers set as posters, each with the whole sentence that makes it true.
 *  Sources: PROOF-AND-CREDIBILITY.md 1a: 529 / 11,436; 102 / 17,181 (said as "a company that runs a conference", never next to Martijn's name); 48 / 423; the article. */
const ROWS = [
  { n: "529", of: "of 11,436", what: "people were interested in a software trial offer." },
  { n: "102", of: "of 17,181", what: "were interested in one month, for a company that runs a conference." },
  { n: "48", of: "of 423", what: "founders wrote back, for a studio that makes explainer videos." },
  { n: "1", of: "article", what: "sent to a client who had stalled. Two days later they paid for month one." },
];
export default function ResultsD() {
  return (
    <Scene room="paperroom" className="resD" label="Results">
      <div className="k-in">
        <h2 className="k-h2">What came back. <span className="k-soft">And how many we had to ask.</span></h2>
        <ul>{ROWS.map((r, i) => <li key={r.n} className="k-lay" style={css({ "--i": i })}><b>{r.n}</b><p><span className="k-soft">{r.of}</span> {r.what}</p></li>)}</ul>
      </div>
    </Scene>
  );
}
