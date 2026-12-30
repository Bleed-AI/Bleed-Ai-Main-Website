import { Scene } from "../kit/kit";
import { FREE_BUILD } from "@/lib/offer";
import "./C.css";

/** TWO DOORS. The page ends in two halves, each one whole link: get something made, or talk. */
const Arrow = () => <svg className="endC-arrow" width="72" height="72" viewBox="0 0 72 72" aria-hidden="true"><path d="M8 36h54M40 13l23 23-23 23" /></svg>;
export default function EndingC() {
  return (
    <Scene className="endC" label="Start here">
      <a className="endC-door is-red" href={FREE_BUILD.href} data-penn-cta="">
        <Arrow /><span className="endC-t">Get your first build free</span><span className="endC-p">{FREE_BUILD.sub}</span>
      </a>
      <a className="endC-door is-paper" href="/book-call/">
        <Arrow /><span className="endC-t">Talk to Taha for 15 minutes</span><span className="endC-p">The founder, not a salesperson. No pitch deck.</span>
      </a>
    </Scene>
  );
}
