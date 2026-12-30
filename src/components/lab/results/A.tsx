import { Scene } from "../kit/kit";
import "./A.css";

/** 952 REPLIES. One mark for every person who wrote back; they arrive mixed up and settle into interested (paper) and not (dark).
 *  Source: PROOF-AND-CREDIBILITY.md 1a row 1: 11,436 people, 8.32% replied = 952, 529 interested, "SaaS Signup Trial Offer". */
const ALL = 952, YES = 529;
export default function ResultsA() {
  return (
    <Scene room="ink" className="resA" at={0.35} label="952 replies from one campaign">
      <div className="k-in">
        <h2 className="k-h1"><span className="resA-dim">952 people wrote back.</span> 529 were interested.</h2>
        <p className="k-p">One campaign, 11,436 people, a software trial offer. Each envelope is one person who answered. The white ones were interested.</p>
      </div>
      <div className="resA-field" role="img" aria-label="952 small envelopes, one for each person who wrote back. 529 of them, in white, were interested.">
        {Array.from({ length: ALL }, (_, i) => <i key={i} className={i < YES ? "is-yes" : undefined} />)}
      </div>
    </Scene>
  );
}
