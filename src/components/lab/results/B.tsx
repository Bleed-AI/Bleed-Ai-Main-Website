import { css, Scene } from "../kit/kit";
import "./B.css";

/** ONE ARTICLE. Three sheets, three days, one verb each. The client stays unnamed, so the article itself lies there with its lines covered.
 *  Source: PROOF-AND-CREDIBILITY.md 1a, "A free article turned a stalled plan into a paid month". Never the trade, never the dates, never "because". */
const COVER = [92, 64, 0, 100, 96, 99, 88, 97, 72, 0, 98, 94, 100, 91, 58, 0, 96, 100, 89, 98, 95, 40];
export default function ResultsB() {
  return (
    <Scene className="resB" label="What one article did">
      <div className="k-in">
        <h2 className="k-h2">They had picked a plan and stalled. <span className="k-soft">We sent one finished article.</span></h2>
        <ol className="resB-table">
          <li className="k-lay" style={css({ "--i": 0 })}>
            <div className="k-sheet resB-s"><p className="resB-day">Day one</p><p className="resB-verb">We sent it.</p>
              <div className="resB-doc" aria-hidden="true">{COVER.map((w, i) => w ? <i key={i} style={{ width: `${w}%` }} /> : <br key={i} />)}</div>
              <p className="k-cap">The article. Covered, because they&apos;re a client.</p></div>
          </li>
          <li className="k-lay" style={css({ "--i": 3 })}>
            <div className="k-win resB-web"><div className="resB-bar" aria-hidden="true"><i /><i /><i /><span>their own blog</span></div><div className="resB-in"><p className="resB-day">The next day</p><p className="resB-verb">They published it.</p>
              <div className="resB-doc" aria-hidden="true">{COVER.slice(0, 12).map((w, i) => w ? <i key={i} style={{ width: `${w}%` }} /> : <br key={i} />)}</div></div></div>
          </li>
          <li>
            <span className="k-red k-slide" aria-hidden="true" />
            <div className="k-lay" style={css({ "--i": 6 })}><div className="k-sheet resB-s"><p className="resB-day">The day after that</p><p className="resB-verb is-big">They paid.</p><p className="resB-bill"><span>First month</span><b>Paid</b></p><p className="k-cap">Two days after we sent the article.</p></div></div>
          </li>
        </ol>
      </div>
    </Scene>
  );
}
