import { css, Scene } from "../kit/kit";
import { ArticlePage } from "../exhibits";
import { FREE_BUILD } from "@/lib/offer";
import "./C.css";

/** TWO DOORS. The page ends in two halves, each one whole link: get something made, or talk. */
const Arrow = () => <svg className="endC-arrow" width="72" height="72" viewBox="0 0 72 72" aria-hidden="true"><path d="M8 36h54M40 13l23 23-23 23" /></svg>;
export default function EndingC() {
  return (
    <Scene className="endC" label="Start here">
      <a className="endC-door is-red" href={FREE_BUILD.href} data-penn-cta="">
        <span className="endC-pic is-work k-lay" style={css({ "--i": 0 })} aria-hidden="true"><ArticlePage chrome={false} /></span><span className="endC-t">Get your first build free <Arrow /></span><span className="endC-p">{FREE_BUILD.sub}</span>
      </a>
      <a className="endC-door is-paper" href="/book-call/">
        <span className="endC-pic is-taha k-lay" style={css({ "--i": 1 })}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/lab-media/people/taha-close.webp" alt="" width={1280} height={1708} /></span><span className="endC-t">Talk to Taha for 15 minutes <Arrow /></span><span className="endC-p">The founder, not a salesperson. No pitch deck.</span>
      </a>
    </Scene>
  );
}
