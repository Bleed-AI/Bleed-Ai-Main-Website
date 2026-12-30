"use client";
import { css, FreeButton, Scene } from "../kit/kit";
import { Icon, LengthChart } from "../exhibits";
import Rate from "./Rate";
import "./hero.css";
import "./D.css";

/** D. The poster: the whole screen is the red sheet. Our line as large as it goes, and one piece of real work under it: our article on
 *  email length, live since 31 October 2026, with the chart from our own test. */
export default function HeroD() {
  return (
    <Scene room="redroom" className="hx heroD" label="First screen" at={0}>
      <div className="k-in heroD-top">
        <h1 className="k-h1 heroD-h">The last marketing team you&rsquo;ll ever hire.</h1>
        <div className="heroD-do"><FreeButton kind="is-white" /><Rate /></div>
      </div>
      <div className="heroD-one k-lay" style={css({ "--i": 1 })}>
        <div className="x xa k-win" role="group" aria-label="Our article: How long should a cold email be? With the chart of our own test">
          <div className="xa-bar" aria-hidden="true"><i /><i /><i /><span><Icon n="lock" s={14} />bleedai.com/blog/cold-email-length-microsoft-spam</span></div>
          <div className="heroD-page">
            <div>
              <p className="heroD-t">How Long Should a Cold Email Be? We Found a Cliff at Microsoft</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <p className="xa-by"><img src="/images/taha-headshot.jpg" alt="" width={36} height={36} /><b>Taha Anwar</b><span>Updated 23 December 2026</span></p>
            </div>
            <LengthChart />
          </div>
        </div>
      </div>
    </Scene>
  );
}
