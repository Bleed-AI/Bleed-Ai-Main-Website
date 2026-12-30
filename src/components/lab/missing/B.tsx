import { Scene } from "../kit/kit";
import { FREE_BUILD } from "@/lib/offer";
import "./B.css";

/** The one that didn't work. 1,457 dots, one per person, none of them red. Source: PROOF-COMMENT-FACTS just-raised-zero (mid 2026, one offer; "our guess" stays). */
const N = 1457;
/** One tile of the pattern is one person, so the picture is the number. 47 x 31 = 1,457. */
function Dots({ cols, rows, id }: { cols: number; rows: number; id: string }) {
  const s = 20;
  return <svg className={`misB-dots is-${id}`} viewBox={`0 0 ${cols * s} ${rows * s}`} aria-hidden="true"><defs><pattern id={`misB-${id}`} width={s} height={s} patternUnits="userSpaceOnUse"><circle cx={s / 2} cy={s / 2} r="5.4" fill="#4A4A52" /></pattern></defs><rect width={cols * s} height={rows * s} fill={`url(#misB-${id})`} /></svg>;
}
export default function MissingB() {
  return (
    <Scene room="ink" label="The campaign that did not work" className="misB">
      <div className="k-in">
        <div className="misB-top"><h2 className="k-h2">We wrote to {N.toLocaleString("en-US")} people. <span className="k-soft">Not one was interested.</span></h2>
          <p className="k-p">One dot is one person. A yes would be red. They ran software companies that had just raised money, and our guess is everybody else wrote to them that week too.</p></div>
        <div className="misB-field" role="img" aria-label="1,457 grey dots, one for each person we wrote to. None is red, because nobody said yes."><Dots cols={47} rows={31} id="wide" /><Dots cols={31} rows={47} id="tall" /></div>
        <div className="misB-then">
          <h3 className="k-h2">It can happen to you. <span className="k-soft">Then this happens.</span></h3>
          <ol>
            <li><b>You see it.</b><span>Your monthly report shows what didn&apos;t work as plainly as what did.</span></li>
            <li><b>We move the work.</b><span>Next month it goes into something else, at the same price.</span></li>
            <li><b>Or you stop.</b><span>No contract. The posts, the pages, the lists and the emails are yours to keep.</span></li>
          </ol>
        </div>
        <a className="k-btn" href={FREE_BUILD.href} data-penn-cta="">{FREE_BUILD.label}</a>
      </div>
    </Scene>
  );
}
